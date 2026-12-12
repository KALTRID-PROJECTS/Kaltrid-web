"use client";

import { useState } from "react";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { requirementTypes, budgetRanges, contactMethods } from "@/lib/content";
import { cn } from "@/lib/cn";

type FormState = {
  name: string;
  businessName: string;
  email: string;
  phone: string;
  requirementType: string;
  description: string;
  budgetRange: string;
  preferredContact: string;
  website: string; // honeypot
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

export function ContactForm({ defaultRequirement = "" }: { defaultRequirement?: string }) {
  const matchedReq = requirementTypes.find((r) => r.toLowerCase().includes(defaultRequirement.toLowerCase())) || "";

  const [form, setForm] = useState<FormState>({
    name: "",
    businessName: "",
    email: "",
    phone: "",
    requirementType: matchedReq || (defaultRequirement ? "Not sure yet — need guidance" : ""),
    description: defaultRequirement && !matchedReq ? `Regarding ${defaultRequirement}: ` : "",
    budgetRange: "",
    preferredContact: "Email",
    website: "",
  });

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMsg, setServerMsg] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  }

  function validate(): FieldErrors {
    const e: FieldErrors = {};
    if (form.name.trim().length < 2) e.name = "Please enter your name.";
    if (form.businessName.trim().length < 2) e.businessName = "Please enter your business or organisation name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Please enter a valid email address.";
    if (form.phone.trim().replace(/[^\d+]/g, "").length < 7) e.phone = "Please enter a valid contact number.";
    if (!form.requirementType) e.requirementType = "Please select a requirement type.";
    if (form.description.trim().length < 20)
      e.description = "Please describe the problem or system you have in mind (at least 20 characters).";
    if (!form.preferredContact) e.preferredContact = "Please select your preferred contact method.";
    return e;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const v = validate();
    if (Object.keys(v).length > 0) {
      setErrors(v);
      return;
    }

    setStatus("submitting");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json?.errors) setErrors(json.errors);
        setServerMsg(json?.message || "Something went wrong while sending your enquiry.");
        setStatus("error");
        return;
      }
      setStatus("success");
      setServerMsg(json?.message || "Your enquiry has been received.");
    } catch {
      setStatus("error");
      setServerMsg("Network error. Please check your connection and try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="edge-light border border-white/20 bg-graphite p-8 md:p-12" role="status" aria-live="polite">
        <div className="flex size-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white">
          <CheckCircle2 className="size-5" strokeWidth={1.5} />
        </div>
        <p className="label-k mt-8 text-white/80">Enquiry received</p>
        <h2 className="display-md mt-3 text-white">Thank you, {form.name.trim().split(" ")[0]}.</h2>
        <p className="mt-4 max-w-lg leading-relaxed text-grey">
          {serverMsg} We review every project enquiry carefully and will follow up via{" "}
          <span className="text-white">{form.preferredContact.toLowerCase()}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm({
              name: "",
              businessName: "",
              email: "",
              phone: "",
              requirementType: "",
              description: "",
              budgetRange: "",
              preferredContact: "Email",
              website: "",
            });
            setStatus("idle");
            setErrors({});
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm text-white transition-colors hover:border-white hover:bg-white hover:text-black"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full border border-white/15 bg-black px-4 py-3.5 text-sm text-white placeholder:text-white/30 transition-colors focus:border-white focus:outline-none";

  return (
    <form onSubmit={onSubmit} noValidate className="edge-light border border-white/[0.09] bg-graphite/60 p-6 md:p-10">
      {/* Honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => update("website", e.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" id="c-name" required error={errors.name}>
          <input
            id="c-name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={cn(inputBase, errors.name && "border-white/60")}
          />
        </Field>

        <Field label="Business name" id="c-business" required error={errors.businessName}>
          <input
            id="c-business"
            type="text"
            autoComplete="organization"
            placeholder="Company or organisation"
            value={form.businessName}
            onChange={(e) => update("businessName", e.target.value)}
            className={cn(inputBase, errors.businessName && "border-white/60")}
          />
        </Field>

        <Field label="Email" id="c-email" required error={errors.email}>
          <input
            id="c-email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={cn(inputBase, errors.email && "border-white/60")}
          />
        </Field>

        <Field label="Contact number" id="c-phone" required error={errors.phone}>
          <input
            id="c-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 00000 00000"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={cn(inputBase, errors.phone && "border-white/60")}
          />
        </Field>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field label="Type of requirement" id="c-req" required error={errors.requirementType}>
          <select
            id="c-req"
            value={form.requirementType}
            onChange={(e) => update("requirementType", e.target.value)}
            className={cn(inputBase, "appearance-none", !form.requirementType && "text-white/40", errors.requirementType && "border-white/60")}
          >
            <option value="" disabled>
              Select an area
            </option>
            {requirementTypes.map((r) => (
              <option key={r} value={r} className="bg-black text-white">
                {r}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Budget range" id="c-budget" optional error={errors.budgetRange}>
          <select
            id="c-budget"
            value={form.budgetRange}
            onChange={(e) => update("budgetRange", e.target.value)}
            className={cn(inputBase, "appearance-none", !form.budgetRange && "text-white/40")}
          >
            <option value="">Optional — select a range</option>
            {budgetRanges.map((b) => (
              <option key={b} value={b} className="bg-black text-white">
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-6">
        <Field label="Project description" id="c-desc" required error={errors.description}>
          <textarea
            id="c-desc"
            rows={5}
            placeholder="Tell us what is slowing your business down, what tools you currently use, and what you would like to change or automate."
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className={cn(inputBase, "resize-y", errors.description && "border-white/60")}
          />
        </Field>
      </div>

      <fieldset className="mt-6">
        <legend className="label-k mb-3 text-white/80">
          Preferred contact method <span className="text-white/45">*</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 xs:grid-cols-3">
          {contactMethods.map((m) => {
            const active = form.preferredContact === m;
            return (
              <button
                key={m}
                type="button"
                aria-pressed={active}
                onClick={() => update("preferredContact", m)}
                className={cn(
                  "border px-3 py-3 text-sm transition-all duration-300",
                  active
                    ? "border-white bg-white font-medium text-black"
                    : "border-white/15 bg-black text-white/70 hover:border-white/40 hover:text-white"
                )}
              >
                {m}
              </button>
            );
          })}
        </div>
        {errors.preferredContact && <p className="mt-2 text-xs text-white/80">{errors.preferredContact}</p>}
      </fieldset>

      {status === "error" && serverMsg && (
        <div className="mt-6 flex items-start gap-3 border border-white/25 bg-white/[0.04] p-4 text-sm text-white/90" role="alert">
          <AlertCircle className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
          <span>{serverMsg}</span>
        </div>
      )}

      <div className="mt-8 flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-grey">
          Your details are used solely to review and respond to your enquiry.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-sm font-medium text-black transition-all duration-500 hover:shadow-[0_0_30px_-6px_rgba(255,255,255,0.6)] disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Submit Enquiry <ArrowUpRight className="size-4" strokeWidth={1.75} />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  id,
  required,
  optional,
  error,
  children,
}: {
  label: string;
  id: string;
  required?: boolean;
  optional?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label-k mb-2.5 flex items-center justify-between text-white/80">
        <span>
          {label} {required && <span className="text-white/45">*</span>}
        </span>
        {optional && <span className="text-white/35">Optional</span>}
      </label>
      {children}
      {error && (
        <p className="mt-2 text-xs text-white/80" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
