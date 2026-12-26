import nodemailer from "nodemailer";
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

const PROJECT_TYPE_LABELS = new Map<string, string>(
  PROJECT_TYPE_OPTIONS.map((option) => [option.value, option.label])
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_SMTP_HOST = "mx.polpomail.com";
const DEFAULT_SMTP_PORT = 465;

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function parseSmtpPort(raw: string | undefined): number {
  if (!raw) return DEFAULT_SMTP_PORT;
  const parsed = Number.parseInt(raw.trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 && parsed <= 65535
    ? parsed
    : DEFAULT_SMTP_PORT;
}

function buildEmailSubject(
  name: string,
  company: string,
  projectTypeLabel: string
): string {
  const safeName = stripHeaderBreaks(name);
  const safeCompany = stripHeaderBreaks(company);
  const safeType = stripHeaderBreaks(projectTypeLabel);

  const contextParts = [safeCompany, safeType].filter(Boolean);
  if (contextParts.length === 0) {
    return `New Inquiry from ${safeName}`;
  }
  return `New Inquiry from ${safeName} (${contextParts.join(" — ")})`;
}

function buildPlainTextBody(params: {
  referenceId: string;
  fullName: string;
  workEmail: string;
  company: string;
  projectTypeLabel: string;
  overview: string;
}): string {
  const lines = [
    "New Website Inquiry — Maven Tech Computers Kft.",
    "================================================",
    `Reference:    ${params.referenceId}`,
    `Full Name:    ${params.fullName}`,
    `Work Email:   ${params.workEmail}`,
  ];

  if (params.company) {
    lines.push(`Company:      ${params.company}`);
  }

  lines.push(
    `Project Type: ${params.projectTypeLabel}`,
    "",
    "Project Overview:",
    "------------------------------------------------",
    params.overview
  );

  return lines.join("\n");
}

function buildHtmlBody(params: {
  referenceId: string;
  fullName: string;
  workEmail: string;
  company: string;
  projectTypeLabel: string;
  overview: string;
}): string {
  const safeRef = escapeHtml(params.referenceId);
  const safeName = escapeHtml(params.fullName);
  const safeEmail = escapeHtml(params.workEmail);
  const safeCompany = escapeHtml(params.company);
  const safeProjectType = escapeHtml(params.projectTypeLabel);
  const safeOverviewHtml = escapeHtml(params.overview).replace(
    /\r?\n/g,
    "<br />"
  );

  const companyRow = safeCompany
    ? `<tr>
        <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#64748B;font-size:13px;width:140px;vertical-align:top;">Company</td>
        <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#0B1F33;font-size:14px;font-weight:500;">${safeCompany}</td>
      </tr>`
    : "";

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#F4F7F9;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0B1F33;">
    <div style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #DCE4EC;border-radius:12px;overflow:hidden;">
      <div style="padding:20px 28px;background-color:#0B1F33;color:#FFFFFF;">
        <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#7CEBE0;">Maven Tech Website</p>
        <h1 style="margin:0;font-size:18px;font-weight:600;line-height:1.3;">New Project Inquiry</h1>
      </div>

      <div style="padding:24px 28px;">
        <table role="presentation" style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#64748B;font-size:13px;width:140px;vertical-align:top;">Reference</td>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#006D77;font-size:14px;font-weight:600;">${safeRef}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#64748B;font-size:13px;vertical-align:top;">Full Name</td>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#0B1F33;font-size:14px;font-weight:500;">${safeName}</td>
          </tr>
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#64748B;font-size:13px;vertical-align:top;">Work Email</td>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#0B1F33;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#006D77;text-decoration:none;">${safeEmail}</a></td>
          </tr>
          ${companyRow}
          <tr>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#64748B;font-size:13px;vertical-align:top;">Project Type</td>
            <td style="padding:10px 0;border-bottom:1px solid #DCE4EC;color:#0B1F33;font-size:14px;font-weight:500;">${safeProjectType}</td>
          </tr>
        </table>

        <div style="margin-top:22px;">
          <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#64748B;">Project Overview</p>
          <div style="padding:16px 18px;background-color:#F4F7F9;border:1px solid #DCE4EC;border-radius:8px;color:#0B1F33;font-size:14px;line-height:1.65;">
            ${safeOverviewHtml}
          </div>
        </div>
      </div>
    </div>
  </body>
</html>`;
}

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
  } else if (
    !EMAIL_PATTERN.test(workEmail) ||
    workEmail.length > 160 ||
    /[\r\n]/.test(workEmail)
  ) {
    errors.workEmail = "Please enter a valid work email address.";
  }

  if (company.length > 120) {
    errors.company = "Company name must be 120 characters or fewer.";
  }

  const projectTypeLabel = PROJECT_TYPE_LABELS.get(projectType);
  if (!projectTypeLabel) {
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

  // Read Polpo Mail SMTP credentials strictly from environment variables
  const smtpHost = process.env.SMTP_HOST?.trim() || DEFAULT_SMTP_HOST;
  const smtpPort = parseSmtpPort(process.env.SMTP_PORT);
  const smtpUser = process.env.SMTP_USER?.trim();
  const polpoToken = process.env.POLPO_MAIL_TOKEN?.trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim() || smtpUser;

  if (!smtpUser || !polpoToken || !contactToEmail) {
    return Response.json(
      {
        ok: false,
        message:
          "Contact form email delivery is temporarily unavailable. Please try again later.",
      },
      { status: 503 }
    );
  }

  const referenceId = `MT-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const resolvedProjectTypeLabel = projectTypeLabel ?? projectType;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: polpoToken,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    await transporter.sendMail({
      from: `Maven Tech Website <${smtpUser}>`,
      to: contactToEmail,
      replyTo: stripHeaderBreaks(workEmail),
      subject: buildEmailSubject(fullName, company, resolvedProjectTypeLabel),
      text: buildPlainTextBody({
        referenceId,
        fullName,
        workEmail,
        company,
        projectTypeLabel: resolvedProjectTypeLabel,
        overview,
      }),
      html: buildHtmlBody({
        referenceId,
        fullName,
        workEmail,
        company,
        projectTypeLabel: resolvedProjectTypeLabel,
        overview,
      }),
    });
  } catch (error) {
    const code =
      error && typeof error === "object" && "code" in error
        ? String((error as { code?: unknown }).code)
        : "SMTP_SEND_FAILED";
    console.error(`[api/contact] Failed to deliver inquiry ${referenceId} (${code})`);

    return Response.json(
      {
        ok: false,
        message:
          "We could not deliver your inquiry right now. Please try again shortly.",
      },
      { status: 502 }
    );
  }

  return Response.json(
    {
      ok: true,
      referenceId,
      message:
        "Thank you. Your inquiry has been sent to our team. We will respond within 1–2 business days with practical next steps.",
    },
    { status: 200 }
  );
}
