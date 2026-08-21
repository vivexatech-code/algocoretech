import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  subject: z.string().trim().min(2, "Please enter a subject").max(120),
  message: z.string().trim().min(10, "Please share a bit more detail").max(2000),
  website: z.string().optional(), // honeypot
});

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  company: z.string().trim().min(1, "Please enter your company").max(120),
  email: z.string().trim().email("Please enter a valid email"),
  phone: z.string().trim().min(7, "Please enter a valid phone number").max(20),
  serviceRequired: z.string().trim().min(1, "Select a service"),
  projectType: z.string().trim().min(1, "Select a project type"),
  budgetRange: z.string().trim().min(1, "Select a budget range"),
  timeline: z.string().trim().min(1, "Select a timeline"),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please describe your project in more detail")
    .max(4000),
  existingWebsite: z.string().trim().max(300).optional().or(z.literal("")),
  additionalRequirements: z.string().trim().max(2000).optional().or(z.literal("")),
  website: z.string().optional(), // honeypot
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid email"),
  website: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type QuoteInput = z.infer<typeof quoteSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
