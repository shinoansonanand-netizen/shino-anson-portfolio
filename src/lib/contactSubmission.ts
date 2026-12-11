export interface ContactFormPayload {
  readonly fullName: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export type ContactSubmissionResult =
  | {
      readonly status: "success";
      readonly message: string;
    }
  | {
      readonly status: "not_configured";
      readonly message: string;
    }
  | {
      readonly status: "error";
      readonly message: string;
    };

/**
 * Clean submission boundary ready for a future secure server endpoint
 * (for example, a Next.js Route Handler backed by an email provider).
 *
 * No API keys or secrets are stored or read in client-side code.
 * When no backend endpoint is configured, this returns `not_configured`
 * honestly rather than simulating a successful send.
 */
export async function submitContactInquiry(
  payload: ContactFormPayload,
): Promise<ContactSubmissionResult> {
  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim();

  if (!endpoint) {
    return {
      status: "not_configured",
      message:
        "Online form delivery is not connected to an email backend yet. Your message was validated locally and was not sent automatically—please use Email, Phone, or LinkedIn directly, or open your prefilled draft in your email client below.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        status: "error",
        message:
          "The submission service could not accept your message right now. Please try again or reach out directly via email or phone.",
      };
    }

    return {
      status: "success",
      message: "Your inquiry has been delivered. Thank you for reaching out.",
    };
  } catch {
    return {
      status: "error",
      message:
        "Unable to reach the submission service due to a network error. You can still send your draft directly using your email client below.",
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
