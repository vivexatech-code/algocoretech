"use client";

import { useState, type FormEvent } from "react";
import { contactSchema, type ContactInput } from "@/lib/validations";
import type { FormStatus } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const initialValues: ContactInput = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm({ className }: { className?: string }) {
  const [values, setValues] = useState<ContactInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof ContactInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !fieldErrors[field as keyof ContactInput]) {
          fieldErrors[field as keyof ContactInput] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as { ok: boolean; message: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.message || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message);
      setValues(initialValues);
    } catch {
      setStatus("error");
      setFeedback("Unable to send your message. Please try again or email us directly.");
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-5", className)} noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="name"
          label="Full name"
          autoComplete="name"
          value={values.name}
          onChange={(e) => updateField("name", e.target.value)}
          error={errors.name}
          disabled={isSubmitting}
          required
        />
        <Input
          name="email"
          type="email"
          label="Email"
          autoComplete="email"
          value={values.email}
          onChange={(e) => updateField("email", e.target.value)}
          error={errors.email}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="phone"
          type="tel"
          label="Phone"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => updateField("phone", e.target.value)}
          error={errors.phone}
          disabled={isSubmitting}
          required
        />
        <Input
          name="subject"
          label="Subject"
          value={values.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          error={errors.subject}
          disabled={isSubmitting}
          required
        />
      </div>

      <Textarea
        name="message"
        label="Message"
        rows={6}
        value={values.message}
        onChange={(e) => updateField("message", e.target.value)}
        error={errors.message}
        disabled={isSubmitting}
        required
      />

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      {feedback ? (
        <p
          role="status"
          className={cn(
            "rounded-md px-4 py-3 text-sm",
            status === "success"
              ? "border border-success/20 bg-success/10 text-success"
              : "border border-error/20 bg-error/10 text-error",
          )}
        >
          {feedback}
        </p>
      ) : null}

      <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
        {isSubmitting ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
