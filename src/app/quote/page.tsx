import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata = buildMetadata({
  title: `Project Inquiry | ${company.name}`,
  description:
    "Tell AgloCore Tech about your website, application, or software project. Share goals, scope, timeline, and budget so we can respond with a clear next step.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHero
        eyebrow="Project Inquiry"
        title={company.cta.inquiry}
        description="Complete the form below with as much detail as you can. The more context you provide, the more useful our initial response will be."
        align="center"
        ctas={[
          { label: "Contact Instead", href: "/contact", variant: "ghost" },
        ]}
      />

      <section className="section-pad">
        <Container>
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <SectionHeading
                eyebrow="Your Requirements"
                title="Project Details"
                description="Fields marked required help us understand scope and urgency. Optional fields are welcome when you have them."
                align="center"
                className="mx-auto"
              />

              <div className="mt-10 rounded-2xl border border-border bg-surface p-6 shadow-soft sm:p-10">
                <ProjectInquiryForm />
              </div>

              <p className="mt-8 text-center text-sm leading-relaxed text-muted">
                Prefer email? Write to{" "}
                <a
                  href={`mailto:${company.email}`}
                  className="font-semibold text-accent hover:text-accent-hover"
                >
                  {company.email}
                </a>{" "}
                with your project brief and we&apos;ll follow up.
              </p>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
