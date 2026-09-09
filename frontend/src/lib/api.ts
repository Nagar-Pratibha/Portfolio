// Thin client for the Spring Boot backend.

const API_BASE =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ?? "http://localhost:8080";

export interface ContactPayload {
  name: string;
  email: string;
  message: string;
  /** Honeypot field — must stay empty for real humans. */
  honeypot?: string;
}

export interface ContactResult {
  id: number;
  status: string;
}

export class ContactError extends Error {
  /** Field-level validation errors keyed by field name, when available. */
  fieldErrors?: Record<string, string>;
  constructor(message: string, fieldErrors?: Record<string, string>) {
    super(message);
    this.name = "ContactError";
    this.fieldErrors = fieldErrors;
  }
}

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ContactError(
      "Couldn't reach the server. Please check your connection and try again.",
    );
  }

  if (!res.ok) {
    // Try to surface backend validation messages.
    let fieldErrors: Record<string, string> | undefined;
    let message = "Something went wrong. Please try again.";
    try {
      const data = await res.json();
      if (data?.fieldErrors) fieldErrors = data.fieldErrors;
      if (data?.message) message = data.message;
    } catch {
      /* ignore parse errors */
    }
    throw new ContactError(message, fieldErrors);
  }

  return (await res.json()) as ContactResult;
}
