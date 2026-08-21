import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = buildMetadata({
  title: `Terms & Conditions | ${company.name}`,
  description: `Terms and conditions template for ${company.name}. Review and customize with legal counsel before production use.`,
  path: "/terms",
});

const sections = [
  {
    title: "Template Notice",
    paragraphs: [
      `These terms and conditions are provided as an editable template for ${company.legalName}. They are not legal advice. Consult qualified counsel to adapt this document to your jurisdiction, services, and commercial arrangements before publishing.`,
      "References to contact details and company information use configurable placeholders from company settings until finalized.",
    ],
  },
  {
    title: "Acceptance of Terms",
    paragraphs: [
      `By accessing or using the ${company.name} website, submitting forms, or engaging our services, you agree to these terms. If you do not agree, please do not use our website or services.`,
      "Separate written agreements, statements of work, or proposals may govern specific client projects and will prevail over this general website terms template where they conflict.",
    ],
  },
  {
    title: "Services & Proposals",
    paragraphs: [
      "Descriptions of services on this website are informational and subject to change. Project scope, deliverables, timelines, fees, and support terms are defined in mutually agreed proposals or contracts.",
      "We reserve the right to decline projects that fall outside our expertise, capacity, or ethical standards.",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "Website content, branding, layouts, and materials created by AgloCore Tech remain our intellectual property unless otherwise agreed in writing. Client-provided assets remain the property of the client or its licensors.",
      "Upon full payment and unless otherwise specified, deliverables created specifically for a client project may be licensed or assigned as outlined in the applicable project agreement.",
    ],
  },
  {
    title: "Client Responsibilities",
    paragraphs: [
      "Clients are responsible for providing accurate requirements, timely feedback, content, approvals, and access needed for project delivery. Delays in client inputs may affect schedules and costs.",
      "Clients must ensure they have rights to materials they supply and that use of such materials does not infringe third-party rights.",
    ],
  },
  {
    title: "Payments & Refunds",
    paragraphs: [
      "Payment terms, milestones, and invoicing schedules are specified in project agreements. Late payments may pause work until accounts are current.",
      "Refund and cancellation policies depend on project stage and contractual terms. Update this section with your actual billing practices.",
    ],
  },
  {
    title: "Disclaimer of Warranties",
    paragraphs: [
      'The website and its content are provided on an "as is" and "as available" basis without warranties of any kind, express or implied, to the fullest extent permitted by law.',
      "We do not guarantee uninterrupted or error-free operation of the website or that information presented is complete or current at all times.",
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      "To the maximum extent permitted by law, AgloCore Tech shall not be liable for indirect, incidental, special, consequential, or punitive damages arising from use of the website or general informational content.",
      "Aggregate liability related to website use shall not exceed the amount paid by you to us for the specific service giving rise to the claim during the preceding twelve months, unless a signed agreement states otherwise.",
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      "These terms shall be governed by the laws of the jurisdiction you specify in your finalized legal documents. Update this section with your chosen governing law and dispute resolution forum.",
      "Placeholder: India — update with your registered business location and preferred courts or arbitration process.",
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      `For questions about these terms, contact ${company.name} at ${company.email}, call ${company.phone}, or use the contact form at ${company.name}'s website.`,
      `Address (placeholder): ${company.address}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="General terms governing use of our website and the framework for how we engage on digital projects."
        align="center"
      />

      <section className="section-pad">
        <Container>
          <div className="mx-auto max-w-3xl">
            {sections.map((section, index) => (
              <Reveal key={section.title} delay={index * 0.03}>
                <section className="mb-10 border-b border-border pb-10 last:mb-0 last:border-b-0 last:pb-0">
                  <h2 className="text-2xl font-bold text-foreground">{section.title}</h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph, pIndex) => (
                      <p key={pIndex} className="text-base leading-[1.85] text-muted-strong">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
