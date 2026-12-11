export const CONTACT_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 160,
  subjectMin: 3,
  subjectMax: 140,
  messageMin: 10,
  messageMax: 1200,
} as const;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const HEADER_INJECTION_PATTERN = /[\r\n\0]/;

export interface ContactFormPayload {
  readonly fullName: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}

export interface ContactRequestPayload extends ContactFormPayload {
  /** Visually hidden honeypot field — must remain empty for legitimate users */
  readonly website?: string;
}

export type ContactFieldName = keyof ContactFormPayload;
export type ContactFieldErrors = Partial<Record<ContactFieldName, string>>;

export function sanitizeSingleLineHeader(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

export function validateContactField(
  name: ContactFieldName,
  rawValue: string,
): string | undefined {
  const value = rawValue.trim();

  switch (name) {
    case "fullName":
      if (!value) return "Please enter your full name.";
      if (HEADER_INJECTION_PATTERN.test(rawValue))
        return "Full name must be a single line without control characters.";
      if (value.length < CONTACT_LIMITS.fullNameMin)
        return `Full name should be at least ${CONTACT_LIMITS.fullNameMin} characters.`;
      if (value.length > CONTACT_LIMITS.fullNameMax)
        return `Full name must stay within ${CONTACT_LIMITS.fullNameMax} characters.`;
      return undefined;

    case "email":
      if (!value) return "Please enter your email address.";
      if (HEADER_INJECTION_PATTERN.test(rawValue))
        return "Email address contains invalid characters.";
      if (value.length > CONTACT_LIMITS.emailMax)
        return `Email address must stay within ${CONTACT_LIMITS.emailMax} characters.`;
      if (!EMAIL_PATTERN.test(value))
        return "Please enter a valid email address (for example, name@domain.com).";
      return undefined;

    case "subject":
      if (!value) return "Please enter a subject for your message.";
      if (HEADER_INJECTION_PATTERN.test(rawValue))
        return "Subject must be a single line without line breaks.";
      if (value.length < CONTACT_LIMITS.subjectMin)
        return `Subject should be at least ${CONTACT_LIMITS.subjectMin} characters.`;
      if (value.length > CONTACT_LIMITS.subjectMax)
        return `Subject must stay within ${CONTACT_LIMITS.subjectMax} characters.`;
      return undefined;

    case "message":
      if (!value) return "Please write a brief message before submitting.";
      if (rawValue.includes("\0"))
        return "Message contains unsupported control characters.";
      if (value.length < CONTACT_LIMITS.messageMin)
        return `Message should be at least ${CONTACT_LIMITS.messageMin} characters.`;
      if (rawValue.length > CONTACT_LIMITS.messageMax)
        return `Message must stay within ${CONTACT_LIMITS.messageMax} characters.`;
      return undefined;
  }
}

export function validateContactPayload(
  values: ContactFormPayload,
): ContactFieldErrors {
  const errors: ContactFieldErrors = {};
  (
    ["fullName", "email", "subject", "message"] as readonly ContactFieldName[]
  ).forEach((field) => {
    const error = validateContactField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  });
  return errors;
}
