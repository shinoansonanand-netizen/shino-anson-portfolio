import type {
  ContactFieldErrors,
  ContactFormPayload,
  ContactRequestPayload,
} from "./contactValidation";

export type { ContactFormPayload, ContactRequestPayload };

export type ContactSubmissionResult =
  | {
      readonly status: "success";
      readonly confirmationSent: boolean;
      readonly message: string;
    }
  | {
      readonly status: "not_configured";
      readonly message: string;
    }
  | {
      readonly status: "error";
      readonly message: string;
      readonly fieldErrors?: ContactFieldErrors;
    };

/**
 * Client-side submission boundary calling the server-side `/api/contact`
 * Route Handler (which delivers inquiries via Resend using server-only env vars).
 *
 * No API keys or secrets exist in client-side code. Never reports success unless
 * the server returns HTTP 200 with `{ status: "success" }` after Resend confirms delivery.
 */
export async function submitContactInquiry(
  payload: ContactRequestPayload,
): Promise<ContactSubmissionResult> {
  const endpoint =
    process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim() || "/api/contact";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => null)) as {
      status?: unknown;
      confirmationSent?: unknown;
      message?: unknown;
      fieldErrors?: ContactFieldErrors;
    } | null;

    const serverMessage =
      typeof data?.message === "string" && data.message.trim().length > 0
        ? data.message
        : null;

    if (response.ok && data?.status === "success") {
      const confirmationSent = data.confirmationSent === true;
      return {
        status: "success",
        confirmationSent,
        message:
          serverMessage ??
          (confirmationSent
            ? "Your inquiry has been received, and a confirmation email has been sent to your inbox. Thank you for reaching out!"
            : "Your inquiry has been received by Shino, but the automatic confirmation email could not be sent to your inbox right now."),
      };
    }

    if (response.status === 503 || data?.status === "not_configured") {
      return {
        status: "not_configured",
        message:
          serverMessage ??
          "Automated email delivery is not configured on the server yet. Your message was validated locally and was not sent automatically—please use Email, Phone, or LinkedIn directly, or open your prefilled draft below.",
      };
    }

    return {
      status: "error",
      message:
        serverMessage ??
        "The submission service could not deliver your message right now. Please try again or reach out directly via email or phone.",
      ...(data?.fieldErrors ? { fieldErrors: data.fieldErrors } : {}),
    };
  } catch {
    return {
      status: "error",
      message:
        "Unable to reach the submission service due to a network error. Your draft is still preserved—you can open it directly in your email app below.",
    };
  }
}

export function buildMailtoDraftHref(
  recipientEmail: string,
  payload: ContactFormPayload,
): string {
  const subject = encodeURIComponent(payload.subject.trim());
  const body = encodeURIComponent(
    `Hi Shino,\n\n${payload.message.trim()}\n\n— ${payload.fullName.trim()} (${payload.email.trim()})`,
  );
  return `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
}
