import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ArrowRight,
} from "lucide-react";
import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHero } from "@/components/hero/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildMetadata({
  title: `Contact ${company.name} | Start a Conversation`,
  description:
    "Reach AgloCore Tech by form, email, phone, or WhatsApp. Share your question or project idea — we respond with clear next steps.",
  path: "/contact",
});

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: company.email,
    href: `mailto:${company.email}`,
    note: "Best for detailed inquiries and documents",
  },
  {
    icon: Phone,
    label: "Phone",
    value: company.phone,
    href: company.phoneHref,
    note: "Speak with our team during business hours",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: company.whatsapp,
    href: company.whatsappHref,
    note: "Quick messages and follow-ups",
  },
  {
    icon: MapPin,
    label: "Location",
    value: company.address,
    note: company.locationNote,
  },
  {
    icon: Clock,
    label: "Hours",
    value: company.hours,
    note: "Response times may vary on public holidays",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Digital Goals"
        description="Whether you have a quick question or a full project brief, we're here to listen and point you in the right direction."
        ctas={[
          { label: company.cta.primary, href: "/quote" },
          {
            label: "Explore Services",
            href: "/services",
            variant: "ghost",
          },
        ]}
      />

      <section className="section-pad">
        <Container wide>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <Reveal>
              <div>
                <SectionHeading
                  eyebrow="Send a Message"
                  title="Contact Form"
                  description="Tell us what you're working on or ask a question. We'll get back to you with a thoughtful reply."
                />
                <div className="mt-10 rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-8">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div>
                <SectionHeading
                  eyebrow="Direct Contact"
                  title="Other Ways to Reach Us"
                  description="Prefer email, phone, or WhatsApp? Use the details below — all configurable in company settings."
                />
                <ul className="mt-10 space-y-4">
                  {contactMethods.map((method) => (
                    <li
                      key={method.label}
                      className="rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/30"
                    >
                      <div className="flex items-start gap-4">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                          <method.icon className="h-5 w-5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                            {method.label}
                          </p>
                          {method.href ? (
                            <a
                              href={method.href}
                              className="mt-1 block text-base font-semibold text-foreground transition-colors hover:text-accent"
                            >
                              {method.value}
                            </a>
                          ) : (
                            <p className="mt-1 text-base font-semibold text-foreground">
                              {method.value}
                            </p>
                          )}
                          {method.note ? (
                            <p className="mt-1.5 text-sm leading-relaxed text-muted">
                              {method.note}
                            </p>
                          ) : null}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 rounded-2xl surface-dark p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Ready to scope a project?
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-white">
                    {company.cta.inquiry}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    Share requirements, timeline, and budget range through our structured
                    project inquiry form.
                  </p>
                  <Button href="/quote" size="lg" className="mt-6 group">
                    Start Project Inquiry
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
