import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { DocumentTitle } from "../components/DocumentTitle";
import { Divider } from "../components/Ornament";
import { PageHeader } from "../components/PageHeader";

const CONTACT_EMAIL = "michaelstirmii@gmail.com";
const CONTACT_X_HANDLE = "@SaintandSpecter";
const CONTACT_X_URL = "https://x.com/SaintandSpecter";
const FORMSUBMIT_URL = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;

const inquiryTypes = [
  "General Inquiry",
  "Film / Directing Collaboration",
  "Commission or Licensing",
  "Press / Speaking",
  "Other",
] as const;

type InquiryType = (typeof inquiryTypes)[number];
type FormStatus = "idle" | "sending" | "success" | "error";

interface FormValues {
  name: string;
  email: string;
  inquiryType: InquiryType | "";
  subject: string;
  message: string;
  honey: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const emptyValues: FormValues = {
  name: "",
  email: "",
  inquiryType: "",
  subject: "",
  message: "",
  honey: "",
};

const fieldClassName =
  "mt-2 w-full border border-line bg-ivory/5 px-4 py-3 font-body text-base text-ivory placeholder:text-muted/70 focus:border-gold focus:outline-none";

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function inquiryLabel(values: FormValues) {
  return values.subject.trim() || values.inquiryType || "General Inquiry";
}

function buildMailtoHref(values: FormValues) {
  const subject = `[Saint & Specter] ${inquiryLabel(values)}`;
  const details = [
    values.name.trim() ? `Name: ${values.name.trim()}` : "",
    values.email.trim() ? `Email: ${values.email.trim()}` : "",
    values.inquiryType ? `Inquiry type: ${values.inquiryType}` : "",
    values.subject.trim() ? `Subject: ${values.subject.trim()}` : "",
  ].filter(Boolean);
  const body = [details.join("\n"), values.message.trim()]
    .filter(Boolean)
    .join("\n\n");

  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!isValidEmail(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Please enter a message.";
  }

  return errors;
}

export function ContactPage() {
  const formId = useId();
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const mailtoHref = useMemo(() => buildMailtoHref(values), [values]);
  const isSending = status === "sending";

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    if (key === "name" || key === "email" || key === "message") {
      setErrors((current) => ({ ...current, [key]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
    }
  }

  function resetForm() {
    setValues(emptyValues);
    setErrors({});
    setStatus("idle");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (values.honey.trim()) {
      setStatus("success");
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    const inquiry = inquiryLabel(values);
    setStatus("sending");

    try {
      const response = await fetch(FORMSUBMIT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          inquiry_type: values.inquiryType || "General Inquiry",
          subject: values.subject.trim() || inquiry,
          message: values.message.trim(),
          _subject: `[Saint & Specter] ${inquiry}`,
          _replyto: values.email.trim(),
          _template: "table",
          _honey: "",
        }),
      });

      const payload = (await response.json().catch(() => null)) as
        | { success?: boolean | string }
        | null;
      const succeeded =
        response.ok &&
        payload?.success !== false &&
        payload?.success !== "false";

      if (!succeeded) {
        throw new Error("FormSubmit request failed");
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="pb-24">
      <DocumentTitle title="Contact — Saint & Specter" />
      <PageHeader
        eyebrow="Correspondence"
        title="Contact"
        intro="Inquiries are welcome for film collaborations, commissions, licensing, speaking, or general correspondence with Michael Stirm II and Saint & Specter."
      />

      <section className="mx-auto mt-12 grid max-w-6xl gap-10 px-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.8fr)] lg:items-start">
        <div className="plate bg-obsidian-raised px-5 py-8 sm:px-8 sm:py-10">
          {status === "success" ? (
            <div className="py-6 text-center" role="status">
              <p className="tracked text-sm text-gold">Received</p>
              <h2 className="silver-text mt-4 font-display text-2xl tracking-[0.1em] uppercase sm:text-3xl">
                Message sent
              </h2>
              <p className="mx-auto mt-5 max-w-md font-body text-lg leading-relaxed text-ivory">
                Message sent — thank you for reaching out.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="tracked mt-10 inline-block border border-line px-8 py-4 text-sm text-gold-bright transition hover:border-gold hover:bg-gold/10"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form className="relative" onSubmit={handleSubmit} noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  id={`${formId}-name`}
                  label="Name"
                  required
                  error={errors.name}
                >
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    disabled={isSending}
                    value={values.name}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                    onChange={(event) => updateField("name", event.target.value)}
                    className={`${fieldClassName} ${errors.name ? "border-crimson" : ""}`}
                  />
                </Field>

                <Field
                  id={`${formId}-email`}
                  label="Email"
                  required
                  error={errors.email}
                >
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={isSending}
                    value={values.email}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                    onChange={(event) => updateField("email", event.target.value)}
                    className={`${fieldClassName} ${errors.email ? "border-crimson" : ""}`}
                  />
                </Field>
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <Field id={`${formId}-inquiry`} label="Inquiry Type">
                  <select
                    id={`${formId}-inquiry`}
                    name="inquiry_type"
                    disabled={isSending}
                    value={values.inquiryType}
                    onChange={(event) =>
                      updateField(
                        "inquiryType",
                        event.target.value as FormValues["inquiryType"],
                      )
                    }
                    className={`${fieldClassName} appearance-none`}
                  >
                    <option value="">Select an inquiry type</option>
                    {inquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field id={`${formId}-subject`} label="Subject">
                  <input
                    id={`${formId}-subject`}
                    name="subject"
                    type="text"
                    disabled={isSending}
                    value={values.subject}
                    placeholder="Optional subject line"
                    onChange={(event) => updateField("subject", event.target.value)}
                    className={fieldClassName}
                  />
                </Field>
              </div>

              <div className="mt-6">
                <Field
                  id={`${formId}-message`}
                  label="Message"
                  required
                  error={errors.message}
                >
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={7}
                    required
                    disabled={isSending}
                    value={values.message}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? `${formId}-message-error` : undefined
                    }
                    onChange={(event) => updateField("message", event.target.value)}
                    className={`${fieldClassName} min-h-40 resize-y ${
                      errors.message ? "border-crimson" : ""
                    }`}
                  />
                </Field>
              </div>

              <div
                className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor={`${formId}-honey`}>Leave this field empty</label>
                <input
                  id={`${formId}-honey`}
                  name="_honey"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.honey}
                  onChange={(event) => updateField("honey", event.target.value)}
                />
              </div>

              {status === "error" && (
                <div
                  className="mt-6 border border-crimson/70 bg-crimson/10 px-4 py-4"
                  role="alert"
                >
                  <p className="font-body text-base leading-relaxed text-ivory">
                    The message could not be sent just now. You may write directly
                    to{" "}
                    <a
                      href={mailtoHref}
                      className="text-gold-bright underline decoration-line underline-offset-4 hover:text-gold"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    , or copy the address and try again shortly.
                  </p>
                </div>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={isSending}
                  className="tracked inline-flex min-h-12 items-center border border-line bg-gold/15 px-8 py-3 text-sm text-gold-bright transition hover:bg-gold/25 disabled:cursor-not-allowed disabled:border-line disabled:bg-transparent disabled:text-muted"
                >
                  {isSending ? "Sending…" : "Send Message"}
                </button>
                <p className="font-body text-sm text-muted">
                  Required fields are marked with a gold asterisk.
                </p>
              </div>
            </form>
          )}
        </div>

        <aside className="border border-line bg-charcoal px-6 py-8">
          <p className="tracked text-xs text-gold">Direct Correspondence</p>
          <Divider className="mt-5" />
          <p className="mt-6 font-body text-base leading-relaxed text-muted">
            Prefer to write without the form? Correspondence may be sent
            directly, and a reply will follow in due course.
          </p>
          <dl className="mt-8 space-y-6">
            <div>
              <dt className="tracked text-xs text-gold">Email</dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="font-body text-lg text-ivory transition-colors duration-300 hover:text-gold-bright"
                >
                  {CONTACT_EMAIL}
                </a>
              </dd>
            </div>
            <div>
              <dt className="tracked text-xs text-gold">X</dt>
              <dd className="mt-2">
                <a
                  href={CONTACT_X_URL}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-body text-lg text-ivory transition-colors duration-300 hover:text-gold-bright"
                >
                  {CONTACT_X_HANDLE}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </main>
  );
}

function Field({
  id,
  label,
  required = false,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="tracked text-xs text-gold">
        {label}
        {required ? (
          <span className="ml-1 text-gold-bright" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-2 font-body text-[0.7rem] tracking-normal text-muted normal-case">
            Optional
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 font-body text-sm text-crimson" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
