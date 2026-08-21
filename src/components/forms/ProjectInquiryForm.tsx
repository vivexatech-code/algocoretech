"use client";

import { useState, type FormEvent } from "react";
import { servicesNav } from "@/data/navigation";
import { quoteSchema, type QuoteInput } from "@/lib/validations";
import type { FormStatus } from "@/types";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Textarea } from "@/components/ui/Textarea";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof QuoteInput, string>>;

const serviceOptions = [
  ...new Set(servicesNav.flatMap((group) => group.items.map((item) => item.label))),
].map((label) => ({ label, value: label }));

const projectTypeOptions = [
  { label: "New Website", value: "New Website" },
  { label: "Website Redesign", value: "Website Redesign" },
  { label: "Web Application", value: "Web Application" },
  { label: "Mobile Application", value: "Mobile Application" },
  { label: "E-Commerce Store", value: "E-Commerce Store" },
  { label: "Custom Software", value: "Custom Software" },
  { label: "SEO & Marketing", value: "SEO & Marketing" },
  { label: "Maintenance & Support", value: "Maintenance & Support" },
  { label: "Other", value: "Other" },
];

const budgetOptions = [
  { label: "Under ₹50,000", value: "Under ₹50,000" },
  { label: "₹50,000 – ₹1,50,000", value: "₹50,000 – ₹1,50,000" },
  { label: "₹1,50,000 – ₹5,00,000", value: "₹1,50,000 – ₹5,00,000" },
  { label: "₹5,00,000 – ₹15,00,000", value: "₹5,00,000 – ₹15,00,000" },
  { label: "₹15,00,000+", value: "₹15,00,000+" },
  { label: "Not sure yet", value: "Not sure yet" },
];

const timelineOptions = [
  { label: "ASAP (under 1 month)", value: "ASAP (under 1 month)" },
  { label: "1–2 months", value: "1–2 months" },
  { label: "3–4 months", value: "3–4 months" },
  { label: "5–6 months", value: "5–6 months" },
  { label: "Flexible / not sure", value: "Flexible / not sure" },
];

const initialValues: QuoteInput = {
  name: "",
  company: "",
  email: "",
  phone: "",
  serviceRequired: "",
  projectType: "",
  budgetRange: "",
  timeline: "",
  projectDescription: "",
  existingWebsite: "",
  additionalRequirements: "",
  website: "",
};

export function ProjectInquiryForm({ className }: { className?: string }) {
  const [values, setValues] = useState<QuoteInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const updateField = (field: keyof QuoteInput, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback("");

    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && !fieldErrors[field as keyof QuoteInput]) {
          fieldErrors[field as keyof QuoteInput] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/quote", {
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
      setFeedback("Unable to submit your inquiry. Please try again or contact us directly.");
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
          name="company"
          label="Company / organization"
          autoComplete="organization"
          value={values.company}
          onChange={(e) => updateField("company", e.target.value)}
          error={errors.company}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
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
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          name="serviceRequired"
          label="Service required"
          options={serviceOptions}
          placeholder="Select a service"
          value={values.serviceRequired}
          onChange={(e) => updateField("serviceRequired", e.target.value)}
          error={errors.serviceRequired}
          disabled={isSubmitting}
          required
        />
        <Select
          name="projectType"
          label="Project type"
          options={projectTypeOptions}
          placeholder="Select project type"
          value={values.projectType}
          onChange={(e) => updateField("projectType", e.target.value)}
          error={errors.projectType}
          disabled={isSubmitting}
          required
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Select
          name="budgetRange"
          label="Budget range"
          options={budgetOptions}
          placeholder="Select budget range"
          value={values.budgetRange}
          onChange={(e) => updateField("budgetRange", e.target.value)}
          error={errors.budgetRange}
          disabled={isSubmitting}
          required
        />
        <Select
          name="timeline"
          label="Timeline"
          options={timelineOptions}
          placeholder="Select timeline"
          value={values.timeline}
          onChange={(e) => updateField("timeline", e.target.value)}
          error={errors.timeline}
          disabled={isSubmitting}
          required
        />
      </div>

      <Textarea
        name="projectDescription"
        label="Project description"
        rows={6}
        placeholder="Tell us about your goals, users, features, and any constraints."
        value={values.projectDescription}
        onChange={(e) => updateField("projectDescription", e.target.value)}
        error={errors.projectDescription}
        disabled={isSubmitting}
        required
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          name="existingWebsite"
          label="Existing website (optional)"
          placeholder="https://"
          value={values.existingWebsite ?? ""}
          onChange={(e) => updateField("existingWebsite", e.target.value)}
          error={errors.existingWebsite}
          disabled={isSubmitting}
        />
        <Textarea
          name="additionalRequirements"
          label="Additional requirements (optional)"
          rows={3}
          value={values.additionalRequirements ?? ""}
          onChange={(e) => updateField("additionalRequirements", e.target.value)}
          error={errors.additionalRequirements}
          disabled={isSubmitting}
        />
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="quote-website">Website</label>
        <input
          id="quote-website"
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
        {isSubmitting ? "Submitting…" : "Submit Project Inquiry"}
      </Button>
    </form>
  );
}
