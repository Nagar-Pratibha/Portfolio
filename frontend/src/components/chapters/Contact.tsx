"use client";

import { useState } from "react";
import { portfolio } from "@/content/portfolio";
import { submitContact, ContactError } from "@/lib/api";
import ChapterHeader from "./ChapterHeader";

type Status = "idle" | "submitting" | "success" | "error";

export default function Contact() {
  const { profile } = portfolio;
  const [form, setForm] = useState({ name: "", email: "", message: "", honeypot: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((f) => ({ ...f, [field]: e.target.value }));
      setFieldErrors((fe) => {
        if (!fe[field]) return fe;
        const next = { ...fe };
        delete next[field];
        return next;
      });
    };
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    setFieldErrors({});
    try {
      await submitContact(form);
      setStatus("success");
      setForm({ name: "", email: "", message: "", honeypot: "" });
    } catch (err) {
      setStatus("error");
      if (err instanceof ContactError) {
        setErrorMsg(err.message);
        if (err.fieldErrors) setFieldErrors(err.fieldErrors);
      } else {
        setErrorMsg("Something went wrong. Please try again.");
      }
    }
  }

  if (status === "success") {
    return (
      <article>
        <ChapterHeader id="contact" title="Contact" />
        <div className="rounded-lg border border-sage bg-sage-soft p-6">
          <h3 className="font-serif text-lg text-sage-dark">Message sent — thank you!</h3>
          <p className="mt-2 text-sm text-charcoal/90">
            I&apos;ll get back to you as soon as I can.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="mt-4 text-sm font-medium text-sage-dark transition-colors hover:text-charcoal"
          >
            Send another →
          </button>
        </div>
      </article>
    );
  }

  return (
    <article>
      <ChapterHeader
        id="contact"
        title="Contact"
        subtitle="Have a question or an opportunity? Send a note — it lands straight in my inbox."
      />

      <form onSubmit={handleSubmit} className="max-w-lg space-y-5" noValidate>
        <Field label="Name" error={fieldErrors.name}>
          <input
            type="text"
            required
            value={form.name}
            onChange={update("name")}
            className={inputClass(fieldErrors.name)}
            placeholder="Your name"
          />
        </Field>

        <Field label="Email" error={fieldErrors.email}>
          <input
            type="email"
            required
            value={form.email}
            onChange={update("email")}
            className={inputClass(fieldErrors.email)}
            placeholder="you@example.com"
          />
        </Field>

        <Field label="Message" error={fieldErrors.message}>
          <textarea
            required
            rows={5}
            value={form.message}
            onChange={update("message")}
            className={inputClass(fieldErrors.message) + " resize-y"}
            placeholder="What's on your mind?"
          />
        </Field>

        {/* Honeypot — hidden from humans, tempting to bots. */}
        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label>
            Leave this field empty
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.honeypot}
              onChange={update("honeypot")}
            />
          </label>
        </div>

        {status === "error" && errorMsg && (
          <p className="text-sm text-red-700">{errorMsg}</p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center rounded-md bg-sage px-5 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-sage-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>
      </form>

      <p className="mt-8 text-sm text-charcoal-soft">
        Prefer email?{" "}
        <a
          href={`mailto:${profile.socials.find((s) => s.label === "Email")?.href.replace("mailto:", "") ?? ""}`}
          className="text-sage-dark transition-colors hover:text-charcoal"
        >
          Reach me directly
        </a>
        .
      </p>
    </article>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-charcoal">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-700">{error}</span>}
    </label>
  );
}

function inputClass(error?: string) {
  return `w-full rounded-md border bg-cream px-3 py-2 text-sm text-charcoal outline-none transition-colors placeholder:text-charcoal-soft/60 focus:border-sage focus:ring-2 focus:ring-sage/30 ${
    error ? "border-red-400" : "border-line"
  }`;
}
