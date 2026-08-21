"use client";

import { useState, type FormEvent } from "react";
import { newsletterSchema, type NewsletterInput } from "@/lib/validations";
import type { FormStatus } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof NewsletterInput, string>>;

const initialValues: NewsletterInput = {
  email: "",
  website: "",
};

export function NewsletterForm({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const [values, setValues] = useState<NewsletterInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof NewsletterInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    const parsed = newsletterSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !fieldErrors[field as keyof NewsletterInput]) {
          fieldErrors[field as keyof NewsletterInput] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/newsletter", {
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
      setFeedback("Unable to subscribe right now. Please try again later.");
    }
  };

  const isSubmitting = status === "submitting";

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className={cn("space-y-3", className)} noValidate>
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="flex-1">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              disabled={isSubmitting}
              required
              className={cn(
                "h-10 w-full rounded-md border border-white/15 bg-white/5 px-3 text-sm text-white",
                "placeholder:text-[#64748b] focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/30",
                errors.email && "border-error",
              )}
            />
          </div>
          <Button type="submit" size="sm" disabled={isSubmitting} className="shrink-0">
            {isSubmitting ? "Subscribing…" : "Subscribe"}
          </Button>
        </div>

        <div className="absolute -left-[9999px]" aria-hidden="true">
          <label htmlFor="newsletter-website">Website</label>
          <input
            id="newsletter-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        {errors.email ? <p className="text-xs text-error">{errors.email}</p> : null}
        {feedback ? (
          <p
            role="status"
            className={cn(
              "text-xs",
              status === "success" ? "text-accent" : "text-error",
            )}
          >
            {feedback}
          </p>
        ) : null}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("space-y-4", className)} noValidate>
      <Input
        name="email"
        type="email"
        label="Email address"
        autoComplete="email"
        value={values.email}
        onChange={(e) => updateField("email", e.target.value)}
        error={errors.email}
        disabled={isSubmitting}
        required
      />

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="newsletter-website-full">Website</label>
        <input
          id="newsletter-website-full"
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

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Subscribing…" : "Subscribe to Newsletter"}
      </Button>
    </form>
  );
}
