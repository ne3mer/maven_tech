"use client";

import { AlertCircle, ArrowRight, CheckCircle2 } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { PROJECT_TYPE_OPTIONS } from "@/data/contact";
import { cn } from "@/lib/cn";

type FieldName =
  | "fullName"
  | "workEmail"
  | "company"
  | "projectType"
  | "overview";

type FieldErrors = Partial<Record<FieldName, string>>;

interface ContactApiResponse {
  ok: boolean;
  message?: string;
  referenceId?: string;
  errors?: FieldErrors;
}

const VALID_TYPES = new Set<string>(
  PROJECT_TYPE_OPTIONS.map((option) => option.value)
);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const searchParams = useSearchParams();
  const typeParam = searchParams.get("type");

  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedProjectType, setSelectedProjectType] = useState<string | null>(
    null
  );
  const projectType =
    selectedProjectType ??
    (typeParam && VALID_TYPES.has(typeParam) ? typeParam : "web-development");
  const [overview, setOverview] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<{
    message: string;
    referenceId?: string;
  } | null>(null);

  function clearFieldError(field: FieldName) {
    if (fieldErrors[field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function validateClient(): FieldErrors {
    const errors: FieldErrors = {};

    if (fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!workEmail.trim()) {
      errors.workEmail = "Please enter your work email address.";
    } else if (!EMAIL_PATTERN.test(workEmail.trim())) {
      errors.workEmail = "Please enter a valid work email address.";
    }
    if (!VALID_TYPES.has(projectType)) {
      errors.projectType = "Please select a project type.";
    }
    if (overview.trim().length < 15) {
      errors.overview =
        "Please share a brief project overview (at least 15 characters).";
    }

    return errors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);

    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setFormError("Please review the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          workEmail: workEmail.trim(),
          company: company.trim(),
          projectType,
          overview: overview.trim(),
          website,
        }),
      });

      const data = (await response.json()) as ContactApiResponse;

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setFormError(
          data.message ?? "Unable to submit your inquiry. Please try again."
        );
        return;
      }

      setConfirmation({
        message:
          data.message ??
          "Thank you. Your inquiry has been received and we will respond within 1–2 business days.",
        referenceId: data.referenceId,
      });
      setFullName("");
      setWorkEmail("");
      setCompany("");
      setOverview("");
      setWebsite("");
    } catch {
      setFormError(
        "A network error occurred while sending your inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  if (confirmation) {
    return (
      <div
        role="status"
        className="rounded-panel border border-tech-teal/30 bg-white p-6 sm:p-8 shadow-ambient space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <span
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-tech-teal/20 bg-ice-teal text-tech-teal"
            aria-hidden="true"
          >
            <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
          </span>
          <div>
            <h2 className="text-xl font-semibold text-deep-navy">
              Inquiry Received
            </h2>
            {confirmation.referenceId && (
              <p className="mt-1 text-xs font-medium tabular-nums text-tech-teal">
                Reference: {confirmation.referenceId}
              </p>
            )}
          </div>
        </div>

        <p className="prose-measure text-sm sm:text-base text-slate leading-[1.65]">
          {confirmation.message}
        </p>

        <div className="pt-4 border-t border-border-subtle">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setConfirmation(null)}
          >
            Send Another Inquiry
          </Button>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full min-h-11 rounded-control border bg-white px-3.5 py-2.5 text-sm text-deep-navy placeholder:text-slate/70 transition-colors duration-150 focus:outline-none focus:ring-2";
  const inputNormal =
    "border-border-strong hover:border-deep-navy/40 focus:border-tech-teal focus:ring-tech-teal/20";
  const inputError =
    "border-red-600 focus:border-red-600 focus:ring-red-600/15";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-panel border border-border-subtle bg-white p-6 sm:p-8 shadow-ambient space-y-6"
    >
      {/* Hidden Honeypot Field for Basic Spam Filtering */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0 pointer-events-none"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      {formError && (
        <div
          role="alert"
          className="rounded-control border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 flex items-start gap-2.5"
        >
          <AlertCircle
            className="h-4 w-4 shrink-0 mt-0.5 text-red-600"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <span>{formError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Full Name */}
        <div>
          <label
            htmlFor="contact-full-name"
            className="block text-sm font-medium text-deep-navy mb-2"
          >
            Full Name <span className="text-tech-teal">*</span>
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            placeholder="Alex Kovács"
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "contact-full-name-error" : undefined
            }
            className={cn(
              inputBase,
              fieldErrors.fullName ? inputError : inputNormal
            )}
          />
          {fieldErrors.fullName && (
            <p
              id="contact-full-name-error"
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.fullName}
            </p>
          )}
        </div>

        {/* Work Email */}
        <div>
          <label
            htmlFor="contact-work-email"
            className="block text-sm font-medium text-deep-navy mb-2"
          >
            Work Email <span className="text-tech-teal">*</span>
          </label>
          <input
            id="contact-work-email"
            name="workEmail"
            type="email"
            autoComplete="email"
            required
            value={workEmail}
            onChange={(e) => {
              setWorkEmail(e.target.value);
              clearFieldError("workEmail");
            }}
            placeholder="name@company.eu"
            aria-invalid={Boolean(fieldErrors.workEmail)}
            aria-describedby={
              fieldErrors.workEmail ? "contact-work-email-error" : undefined
            }
            className={cn(
              inputBase,
              fieldErrors.workEmail ? inputError : inputNormal
            )}
          />
          {fieldErrors.workEmail && (
            <p
              id="contact-work-email-error"
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.workEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Company (Optional) */}
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-deep-navy mb-2"
          >
            Company{" "}
            <span className="text-xs font-normal text-slate">(optional)</span>
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              clearFieldError("company");
            }}
            placeholder="Agency or business name"
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={
              fieldErrors.company ? "contact-company-error" : undefined
            }
            className={cn(
              inputBase,
              fieldErrors.company ? inputError : inputNormal
            )}
          />
          {fieldErrors.company && (
            <p
              id="contact-company-error"
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.company}
            </p>
          )}
        </div>

        {/* Project Type */}
        <div>
          <label
            htmlFor="contact-project-type"
            className="block text-sm font-medium text-deep-navy mb-2"
          >
            Project Type <span className="text-tech-teal">*</span>
          </label>
          <select
            id="contact-project-type"
            name="projectType"
            required
            value={projectType}
            onChange={(e) => {
              setSelectedProjectType(e.target.value);
              clearFieldError("projectType");
            }}
            aria-invalid={Boolean(fieldErrors.projectType)}
            aria-describedby={
              fieldErrors.projectType ? "contact-project-type-error" : undefined
            }
            className={cn(
              inputBase,
              fieldErrors.projectType ? inputError : inputNormal
            )}
          >
            {PROJECT_TYPE_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {fieldErrors.projectType && (
            <p
              id="contact-project-type-error"
              className="mt-1.5 text-xs text-red-700"
            >
              {fieldErrors.projectType}
            </p>
          )}
        </div>
      </div>

      {/* Brief Project Overview */}
      <div>
        <label
          htmlFor="contact-overview"
          className="block text-sm font-medium text-deep-navy mb-2"
        >
          Brief Project Overview <span className="text-tech-teal">*</span>
        </label>
        <textarea
          id="contact-overview"
          name="overview"
          rows={5}
          required
          value={overview}
          onChange={(e) => {
            setOverview(e.target.value);
            clearFieldError("overview");
          }}
          placeholder="Outline what you are building, key integrations or constraints, and your target timeframe..."
          aria-invalid={Boolean(fieldErrors.overview)}
          aria-describedby={
            fieldErrors.overview
              ? "contact-overview-error"
              : "contact-overview-hint"
          }
          className={cn(
            "w-full rounded-control border bg-white px-3.5 py-2.5 text-sm text-deep-navy placeholder:text-slate/70 transition-colors duration-150 focus:outline-none focus:ring-2 resize-y",
            fieldErrors.overview ? inputError : inputNormal
          )}
        />
        {fieldErrors.overview ? (
          <p
            id="contact-overview-error"
            className="mt-1.5 text-xs text-red-700"
          >
            {fieldErrors.overview}
          </p>
        ) : (
          <p id="contact-overview-hint" className="mt-1.5 text-xs text-slate">
            A few plain sentences are enough—no formal specification document
            needed to start.
          </p>
        )}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle">
        <p className="text-xs text-slate">
          Reviewed directly by the Maven Tech team.
        </p>
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending Inquiry..." : "Send Project Inquiry"}
          {!isSubmitting && (
            <ArrowRight
              className="h-4 w-4"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          )}
        </Button>
      </div>
    </form>
  );
}
