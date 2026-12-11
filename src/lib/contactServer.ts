import {
  type ContactFieldErrors,
  type ContactFormPayload,
  EMAIL_PATTERN,
  HEADER_INJECTION_PATTERN,
  sanitizeSingleLineHeader,
  validateContactPayload,
} from "./contactValidation";

export const MAX_CONTACT_BODY_BYTES = 16 * 1024;
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
export const RATE_LIMIT_MAX_REQUESTS = 5;
const MAX_RATE_LIMIT_TRACKED_CLIENTS = 2000;
const RESEND_API_URL = "https://api.resend.com/emails";
const RESEND_TIMEOUT_MS = 10_000;
const DEFAULT_PORTFOLIO_PUBLIC_URL =
  "https://shino-anson-portfolio.onrender.com";

export interface ResendContactConfig {
  readonly apiKey: string;
  readonly fromEmail: string;
  readonly toEmail: string;
}

export interface ContactApiResponseBody {
  readonly status: "success" | "not_configured" | "error";
  readonly message: string;
  readonly confirmationSent?: boolean;
  readonly code?:
    | "invalid_content_type"
    | "payload_too_large"
    | "malformed_json"
    | "cross_site_blocked"
    | "rate_limited"
    | "spam_detected"
    | "validation_error"
    | "not_configured"
    | "provider_error";
  readonly fieldErrors?: ContactFieldErrors;
  readonly retryAfterSeconds?: number;
}

export interface ContactHandlerResult {
  readonly httpStatus: number;
  readonly body: ContactApiResponseBody;
  readonly headers?: Record<string, string>;
}

const rateLimitStore = new Map<string, number[]>();

export function resetContactRateLimiterForTests(): void {
  rateLimitStore.clear();
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isPlaceholderValue(value: string): boolean {
  const normalized = value.toLowerCase();
  return (
    normalized.includes("your_") ||
    normalized.includes("your-") ||
    normalized.includes("placeholder") ||
    normalized.includes("example.com") ||
    normalized.includes("your-domain.example") ||
    normalized === "re_xxxxxxxxx" ||
    normalized === "changeme"
  );
}

/**
 * Validates either a plain email (`contact@domain.tld`) or display-name address
 * (`Shino Anson Portfolio <contact@domain.tld>`), blocking CRLF/null injection.
 */
export function isValidSenderAddress(address: string): boolean {
  if (!address || HEADER_INJECTION_PATTERN.test(address)) return false;
  const trimmed = address.trim();
  if (EMAIL_PATTERN.test(trimmed)) return true;

  const angleMatch = /^([^<>]{1,100})<([^<>]+)>$/.exec(trimmed);
  if (!angleMatch) return false;
  const displayName = angleMatch[1].trim();
  const emailPart = angleMatch[2].trim();
  return displayName.length > 0 && EMAIL_PATTERN.test(emailPart);
}

export function isValidRecipientAddress(address: string): boolean {
  if (!address || HEADER_INJECTION_PATTERN.test(address)) return false;
  return EMAIL_PATTERN.test(address.trim());
}

/**
 * Reads server-side Resend credentials from environment variables.
 * Returns null if any required setting is missing, malformed, or a placeholder.
 */
export function resolveResendConfig(
  env: NodeJS.ProcessEnv = process.env,
): ResendContactConfig | null {
  const apiKey = env.RESEND_API_KEY?.trim() ?? "";
  const fromEmail = env.CONTACT_FROM_EMAIL?.trim() ?? "";
  const toEmail = env.CONTACT_TO_EMAIL?.trim() ?? "";

  if (!apiKey || !fromEmail || !toEmail) {
    return null;
  }

  if (
    isPlaceholderValue(apiKey) ||
    isPlaceholderValue(fromEmail) ||
    isPlaceholderValue(toEmail)
  ) {
    return null;
  }

  if (!isValidSenderAddress(fromEmail) || !isValidRecipientAddress(toEmail)) {
    return null;
  }

  return {
    apiKey,
    fromEmail,
    toEmail,
  };
}

export function extractClientIdentifier(headers: Headers): string {
  const forwardedFor = headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstHop = forwardedFor.split(",")[0]?.trim();
    if (firstHop) return firstHop;
  }

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  return "unknown";
}

export function checkContactRateLimit(
  clientKey: string,
  nowMs: number = Date.now(),
): { readonly allowed: boolean; readonly retryAfterSeconds: number } {
  const windowStart = nowMs - RATE_LIMIT_WINDOW_MS;

  // Periodically prune stale entries so memory stays bounded
  if (rateLimitStore.size > MAX_RATE_LIMIT_TRACKED_CLIENTS) {
    for (const [key, timestamps] of rateLimitStore.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) {
        rateLimitStore.delete(key);
      } else {
        rateLimitStore.set(key, active);
      }
    }
  }

  const existing = rateLimitStore.get(clientKey) ?? [];
  const recent = existing.filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0] ?? nowMs;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - nowMs) / 1000),
    );
    rateLimitStore.set(clientKey, recent);
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(nowMs);
  rateLimitStore.set(clientKey, recent);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function buildContactEmailTemplates(payload: ContactFormPayload): {
  readonly subject: string;
  readonly html: string;
  readonly text: string;
} {
  const cleanName = sanitizeSingleLineHeader(payload.fullName);
  const cleanEmail = sanitizeSingleLineHeader(payload.email);
  const cleanSubject = sanitizeSingleLineHeader(payload.subject);
  const cleanMessage = payload.message.trim();

  const escapedName = escapeHtml(cleanName);
  const escapedEmail = escapeHtml(cleanEmail);
  const escapedSubject = escapeHtml(cleanSubject);
  const escapedMessageHtml = escapeHtml(cleanMessage).replace(
    /\r\n|\r|\n/g,
    "<br />",
  );

  const subject = `[Portfolio Inquiry] ${cleanSubject}`;

  const text = [
    "New inquiry from Shino Anson's portfolio",
    "----------------------------------------",
    `Name: ${cleanName}`,
    `Reply-To: ${cleanEmail}`,
    `Subject: ${cleanSubject}`,
    "",
    "Message:",
    cleanMessage,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#09090d;color:#f5f3fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#17151f;border:1px solid #2b273a;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #2b273a;background-color:#111117;">
          <p style="margin:0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#38bdf8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">Portfolio Inquiry</p>
          <h1 style="margin:8px 0 0;font-size:20px;line-height:1.3;color:#f5f3fa;">${escapedSubject}</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:24px 28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-collapse:collapse;">
            <tr>
              <td style="padding:6px 0;width:96px;font-size:12px;color:#a6a2b3;vertical-align:top;">Sender</td>
              <td style="padding:6px 0;font-size:14px;font-weight:600;color:#f5f3fa;">${escapedName}</td>
            </tr>
            <tr>
              <td style="padding:6px 0;width:96px;font-size:12px;color:#a6a2b3;vertical-align:top;">Reply-To</td>
              <td style="padding:6px 0;font-size:14px;color:#9b72ff;">${escapedEmail}</td>
            </tr>
          </table>
          <div style="padding:18px 20px;background-color:#111117;border:1px solid #2b273a;border-radius:12px;font-size:14px;line-height:1.65;color:#f5f3fa;">
            ${escapedMessageHtml}
          </div>
          <p style="margin:20px 0 0;font-size:12px;line-height:1.5;color:#8b869b;">
            Reply directly to this email to respond to ${escapedName} (${escapedEmail}).
          </p>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

export function resolvePortfolioPublicUrl(
  env: NodeJS.ProcessEnv = process.env,
): string {
  const candidates = [
    env.NEXT_PUBLIC_SITE_URL?.trim(),
    env.RENDER_EXTERNAL_URL?.trim(),
  ];

  for (const candidate of candidates) {
    if (!candidate) continue;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol === "https:") {
        return parsed.origin;
      }
    } catch {
      // Skip malformed URL candidates
    }
  }

  return DEFAULT_PORTFOLIO_PUBLIC_URL;
}

export function buildVisitorConfirmationTemplates(
  payload: ContactFormPayload,
  portfolioUrl: string,
): {
  readonly subject: string;
  readonly html: string;
  readonly text: string;
} {
  const cleanName = sanitizeSingleLineHeader(payload.fullName);
  const cleanSubject = sanitizeSingleLineHeader(payload.subject);
  const cleanMessage = payload.message.trim();
  const cleanUrl = sanitizeSingleLineHeader(portfolioUrl);

  const escapedName = escapeHtml(cleanName);
  const escapedSubject = escapeHtml(cleanSubject);
  const escapedMessageHtml = escapeHtml(cleanMessage).replace(
    /\r\n|\r|\n/g,
    "<br />",
  );
  const escapedUrl = escapeHtml(cleanUrl);

  const subject = "Thank you for contacting Shino Anson";

  const text = [
    `Hello ${cleanName},`,
    "",
    "Thank you for reaching out through my portfolio!",
    "",
    "I've successfully received your inquiry and appreciate you taking the time to contact me.",
    "I'll review your message and get back to you as soon as possible.",
    "",
    "Your inquiry details:",
    `- Subject: ${cleanSubject}`,
    "- Message:",
    cleanMessage,
    "",
    "Best regards,",
    "Shino Anson",
    `Portfolio: ${cleanUrl}`,
  ].join("\n");

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Thank you for contacting Shino Anson</title>
  </head>
  <body style="margin:0;padding:24px 12px;background-color:#09090d;color:#f5f3fa;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#17151f;border:1px solid #2c2740;border-radius:16px;overflow:hidden;">
      <tr>
        <td style="height:4px;background-color:#8757ff;font-size:0;line-height:0;">&nbsp;</td>
      </tr>
      <tr>
        <td style="padding:26px 28px 22px;border-bottom:1px solid #2b273a;background-color:#111117;">
          <p style="margin:0;font-size:16px;font-weight:700;letter-spacing:0.06em;color:#f5f3fa;">SHINO<span style="color:#8757ff;">.</span></p>
          <p style="margin:10px 0 0;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#38bdf8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">Inquiry Received</p>
          <h1 style="margin:6px 0 0;font-size:21px;line-height:1.3;font-weight:700;color:#f5f3fa;">Thank you for reaching out</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:26px 28px;font-size:15px;line-height:1.65;color:#e6e2f2;">
          <p style="margin:0 0 14px;color:#f5f3fa;">Hello ${escapedName},</p>
          <p style="margin:0 0 14px;color:#d7d2e5;">Thank you for reaching out through my portfolio!</p>
          <p style="margin:0 0 14px;color:#d7d2e5;">I&apos;ve successfully received your inquiry and appreciate you taking the time to contact me. I&apos;ll review your message and get back to you as soon as possible.</p>

          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:22px 0;background-color:#111117;border:1px solid #2b273a;border-radius:12px;">
            <tr>
              <td style="padding:18px 20px;">
                <p style="margin:0 0 12px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#38bdf8;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;">Your Inquiry Details</p>
                <p style="margin:0 0 10px;font-size:14px;line-height:1.5;color:#f5f3fa;">
                  <strong style="color:#a6a2b3;font-weight:600;">Subject:</strong> ${escapedSubject}
                </p>
                <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#a6a2b3;">Message:</p>
                <div style="margin:0;font-size:14px;line-height:1.65;color:#f5f3fa;">${escapedMessageHtml}</div>
              </td>
            </tr>
          </table>

          <p style="margin:22px 0 4px;color:#f5f3fa;">Best regards,</p>
          <p style="margin:0;font-weight:700;color:#f5f3fa;">Shino Anson</p>
          <p style="margin:8px 0 0;font-size:13px;color:#a6a2b3;">
            Portfolio: <a href="${escapedUrl}" style="color:#38bdf8;text-decoration:underline;">${escapedUrl}</a>
          </p>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #2b273a;background-color:#111117;font-size:12px;line-height:1.5;color:#8b869b;">
          This is an automatic confirmation that your message was received via Shino Anson&apos;s portfolio contact form. You can reply directly to this email if you would like to add anything.
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return { subject, html, text };
}

interface ResendSendPayload {
  readonly from: string;
  readonly to: readonly string[];
  readonly reply_to: readonly string[];
  readonly subject: string;
  readonly html: string;
  readonly text: string;
}

type ResendSendOutcome =
  | { readonly ok: true; readonly id: string }
  | {
      readonly ok: false;
      readonly status?: number;
      readonly errorName?: string;
    };

async function sendViaResend(
  apiKey: string,
  email: ResendSendPayload,
  fetchImpl: typeof fetch,
): Promise<ResendSendOutcome> {
  try {
    const providerResponse = await fetchImpl(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(email),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    const providerBody = (await providerResponse.json().catch(() => null)) as {
      id?: unknown;
    } | null;

    if (
      !providerResponse.ok ||
      typeof providerBody?.id !== "string" ||
      providerBody.id.trim().length === 0
    ) {
      return { ok: false, status: providerResponse.status };
    }

    return { ok: true, id: providerBody.id.trim() };
  } catch (error) {
    return {
      ok: false,
      errorName: error instanceof Error ? error.name : "UnknownError",
    };
  }
}

export async function processContactRequest(
  request: Request,
  options?: {
    readonly env?: NodeJS.ProcessEnv;
    readonly fetchImpl?: typeof fetch;
    readonly nowMs?: number;
  },
): Promise<ContactHandlerResult> {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const env = options?.env ?? process.env;
  const nowMs = options?.nowMs ?? Date.now();

  // 1. Block cross-site browser requests via Fetch Metadata
  const secFetchSite = request.headers.get("sec-fetch-site");
  if (secFetchSite && secFetchSite.toLowerCase() === "cross-site") {
    return {
      httpStatus: 403,
      body: {
        status: "error",
        code: "cross_site_blocked",
        message: "Cross-site form submissions are not allowed.",
      },
    };
  }

  // 2. Require JSON request content type
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return {
      httpStatus: 415,
      body: {
        status: "error",
        code: "invalid_content_type",
        message: "Requests must use Content-Type: application/json.",
      },
    };
  }

  // 3. Enforce bounded body size before parsing
  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return {
      httpStatus: 400,
      body: {
        status: "error",
        code: "malformed_json",
        message: "Unable to read the request payload.",
      },
    };
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_CONTACT_BODY_BYTES) {
    return {
      httpStatus: 413,
      body: {
        status: "error",
        code: "payload_too_large",
        message: "Request payload exceeds the maximum allowed size.",
      },
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      httpStatus: 400,
      body: {
        status: "error",
        code: "malformed_json",
        message: "Invalid JSON payload.",
      },
    };
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {
      httpStatus: 400,
      body: {
        status: "error",
        code: "malformed_json",
        message: "Request body must be a JSON object.",
      },
    };
  }

  // 4. Rate limiting per client IP (sliding window)
  const clientKey = extractClientIdentifier(request.headers);
  const rateLimit = checkContactRateLimit(clientKey, nowMs);
  if (!rateLimit.allowed) {
    return {
      httpStatus: 429,
      headers: {
        "Retry-After": String(rateLimit.retryAfterSeconds),
      },
      body: {
        status: "error",
        code: "rate_limited",
        retryAfterSeconds: rateLimit.retryAfterSeconds,
        message:
          "Too many inquiries submitted from this connection. Please wait a few minutes before trying again, or reach out directly via email or phone.",
      },
    };
  }

  const record = parsed as Record<string, unknown>;

  // 5. Honeypot spam protection — reject quietly without invoking Resend or faking success
  const honeypot =
    typeof record.website === "string" ? record.website.trim() : "";
  if (honeypot.length > 0) {
    return {
      httpStatus: 400,
      body: {
        status: "error",
        code: "spam_detected",
        message: "Unable to process this submission.",
      },
    };
  }

  // 6. Strict field type & content validation (including header-injection checks)
  const payload: ContactFormPayload = {
    fullName: typeof record.fullName === "string" ? record.fullName : "",
    email: typeof record.email === "string" ? record.email : "",
    subject: typeof record.subject === "string" ? record.subject : "",
    message: typeof record.message === "string" ? record.message : "",
  };

  const fieldErrors = validateContactPayload(payload);
  if (Object.keys(fieldErrors).length > 0) {
    return {
      httpStatus: 400,
      body: {
        status: "error",
        code: "validation_error",
        fieldErrors,
        message: "Please review the highlighted fields and try again.",
      },
    };
  }

  // 7. Verify server-side Resend configuration before attempting delivery
  const resendConfig = resolveResendConfig(env);
  if (!resendConfig) {
    return {
      httpStatus: 503,
      body: {
        status: "not_configured",
        code: "not_configured",
        message:
          "Automated email delivery is not configured on the server yet. Your inquiry was validated and was not sent automatically—please use Email, Phone, or LinkedIn directly, or open your prefilled draft in your email app below.",
      },
    };
  }

  // 8. Send Email A (owner notification) first; only attempt Email B if Email A succeeds
  const ownerTemplates = buildContactEmailTemplates(payload);
  const visitorEmail = sanitizeSingleLineHeader(payload.email);

  const ownerOutcome = await sendViaResend(
    resendConfig.apiKey,
    {
      from: resendConfig.fromEmail,
      to: [resendConfig.toEmail],
      reply_to: [visitorEmail],
      subject: ownerTemplates.subject,
      html: ownerTemplates.html,
      text: ownerTemplates.text,
    },
    fetchImpl,
  );

  if (!ownerOutcome.ok) {
    console.error("[contact-api] Owner notification delivery failed", {
      ...(ownerOutcome.status !== undefined
        ? { status: ownerOutcome.status }
        : {}),
      ...(ownerOutcome.errorName ? { name: ownerOutcome.errorName } : {}),
    });

    return {
      httpStatus: 502,
      body: {
        status: "error",
        code: "provider_error",
        message:
          ownerOutcome.status !== undefined
            ? "The email service could not deliver your message right now. Your draft is still preserved below—you can try again or open it in your email app."
            : "Unable to reach the email delivery service right now. Your draft is preserved below—please try again or open it in your email app.",
      },
    };
  }

  // 9. Send Email B (visitor acknowledgement) after owner notification is confirmed
  const portfolioUrl = resolvePortfolioPublicUrl(env);
  const confirmationTemplates = buildVisitorConfirmationTemplates(
    payload,
    portfolioUrl,
  );

  const confirmationOutcome = await sendViaResend(
    resendConfig.apiKey,
    {
      from: resendConfig.fromEmail,
      to: [visitorEmail],
      reply_to: [resendConfig.fromEmail],
      subject: confirmationTemplates.subject,
      html: confirmationTemplates.html,
      text: confirmationTemplates.text,
    },
    fetchImpl,
  );

  if (!confirmationOutcome.ok) {
    console.error("[contact-api] Visitor acknowledgement delivery failed", {
      ...(confirmationOutcome.status !== undefined
        ? { status: confirmationOutcome.status }
        : {}),
      ...(confirmationOutcome.errorName
        ? { name: confirmationOutcome.errorName }
        : {}),
    });

    return {
      httpStatus: 200,
      body: {
        status: "success",
        confirmationSent: false,
        message:
          "Your inquiry has been received by Shino, but the automatic confirmation email could not be sent to your inbox right now.",
      },
    };
  }

  return {
    httpStatus: 200,
    body: {
      status: "success",
      confirmationSent: true,
      message:
        "Your inquiry has been received, and a confirmation email has been sent to your inbox. Thank you for reaching out!",
    },
  };
}
