"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { ArrowRight, Loader2 } from "lucide-react";
import { appCopy } from "@/content/appCopy";

const emptyForm = {
  name: "",
  email: "",
  subject: appCopy.contactForm.inquiryTypes[0],
  message: "",
};

const fieldClasses =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring";

export function ContactForm() {
  const copy = appCopy.contactForm;
  const formRef = useRef<HTMLFormElement | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [sending, setSending] = useState(false);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!formRef.current || sending) return;

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      toast.error(copy.notConfigured);
      return;
    }

    setSending(true);
    emailjs
      .sendForm(serviceId, templateId, formRef.current, { publicKey })
      .then(
        () => {
          toast.success(copy.success);
          setFormData(emptyForm);
        },
        () => {
          toast.error(copy.error);
        },
      )
      .finally(() => setSending(false));
  };

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="surface-card p-5 sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-label text-muted-foreground"
          >
            {copy.nameLabel}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            placeholder={copy.namePlaceholder}
            className={fieldClasses}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-label text-muted-foreground"
          >
            {copy.emailLabel}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            placeholder={copy.emailPlaceholder}
            className={fieldClasses}
          />
        </div>
      </div>

      <div className="mt-4">
        <label
          htmlFor="subject"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-label text-muted-foreground"
        >
          Inquiry Type
        </label>
        <select
          id="subject"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          className={fieldClasses}
        >
          {copy.inquiryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label
          htmlFor="message"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-label text-muted-foreground"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder={copy.messagePlaceholder}
          className={fieldClasses}
        />
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[10px] uppercase tracking-label text-muted-foreground">
          {copy.responseNote}
        </p>
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-10 items-center gap-2 rounded-md bg-lime px-5 text-sm font-semibold text-lime-foreground transition-[filter] hover:brightness-95 disabled:opacity-60"
        >
          {sending ? (
            <>
              {copy.sending}
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              {copy.submit}
              <ArrowRight className="h-4 w-4" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
