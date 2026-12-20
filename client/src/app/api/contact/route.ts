import { PROJECT_TYPE_OPTIONS } from "@/data/contact";

interface ContactPayload {
  fullName?: unknown;
  workEmail?: unknown;
  company?: unknown;
  projectType?: unknown;
  overview?: unknown;
  website?: unknown; // Honeypot field — must stay empty
}

type ContactField =
  | "fullName"
  | "workEmail"
  | "company"
  | "projectType"
  | "overview";

const VALID_PROJECT_TYPES = new Set<string>(
  PROJECT_TYPE_OPTIONS.map((option) => option.value)
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      {
        ok: false,
        message: "Invalid request payload. Please submit the form again.",
      },
      { status: 400 }
    );
  }

  // Silent honeypot check: reject automated spam without leaking filter signal
  const honeypot =
    typeof body.website === "string" ? body.website.trim() : "";
  if (honeypot.length > 0) {
    return Response.json(
      {
        ok: true,
        message:
          "Thank you. Your inquiry has been received and logged for review.",
      },
      { status: 200 }
    );
  }

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const workEmail =
    typeof body.workEmail === "string" ? body.workEmail.trim() : "";
  const company = typeof body.company === "string" ? body.company.trim() : "";
  const projectType =
    typeof body.projectType === "string" ? body.projectType.trim() : "";
  const overview =
    typeof body.overview === "string" ? body.overview.trim() : "";

  const errors: Partial<Record<ContactField, string>> = {};

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  } else if (fullName.length > 120) {
    errors.fullName = "Full name must be 120 characters or fewer.";
  }

  if (!workEmail) {
    errors.workEmail = "Please enter your work email address.";
  } else if (!EMAIL_PATTERN.test(workEmail) || workEmail.length > 160) {
    errors.workEmail = "Please enter a valid work email address.";
  }

  if (company.length > 120) {
    errors.company = "Company name must be 120 characters or fewer.";
  }

  if (!VALID_PROJECT_TYPES.has(projectType)) {
    errors.projectType = "Please select a valid project type.";
  }

  if (overview.length < 15) {
    errors.overview =
      "Please share a brief project overview (at least 15 characters).";
  } else if (overview.length > 3000) {
    errors.overview = "Project overview must be 3,000 characters or fewer.";
  }

  if (Object.keys(errors).length > 0) {
    return Response.json(
      {
        ok: false,
        message: "Please review the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  // Generate a concise reference identifier (ready to forward to email/Express API)
  const referenceId = `MT-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  return Response.json(
    {
      ok: true,
      referenceId,
      message:
        "Thank you. Your inquiry has been received and logged for review. We will respond within 1–2 business days with practical next steps.",
    },
    { status: 200 }
  );
}
