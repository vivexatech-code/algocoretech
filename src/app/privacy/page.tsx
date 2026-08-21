import { company } from "@/data/company";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/hero/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = buildMetadata({
  title: `Privacy Policy | ${company.name}`,
  description: `Privacy policy for ${company.name}. This template outlines how we may collect, use, and protect information — review and customize before production use.`,
  path: "/privacy",
});

const sections = [
  {
    title: "Template Notice",
    paragraphs: [
      `This privacy policy is provided as an editable template for ${company.legalName}. It should be reviewed by qualified legal counsel and updated to reflect your actual data practices, jurisdictions, and regulatory obligations before relying on it publicly.`,
      "Placeholder contact details below reference configurable company settings. Update src/data/company.ts and this page content when your legal and contact information is finalized.",
    ],
  },
  {
    title: "Information We May Collect",
    paragraphs: [
      "When you contact us, request a quote, subscribe to updates, or use our website, we may collect information you voluntarily provide — such as your name, email address, phone number, company name, and project details submitted through forms.",
      "We may also collect technical information automatically, including IP address, browser type, device information, pages visited, and referral sources through analytics and server logs. This helps us understand site usage and improve performance.",
    ],
  },
  {
    title: "How We Use Information",
    paragraphs: [
      "We use collected information to respond to inquiries, evaluate project requirements, deliver services, send requested communications, maintain website security, and improve our digital experiences.",
      "We do not sell personal information. We may share data with trusted service providers who assist with hosting, analytics, email delivery, or form processing — only as needed to operate our business and subject to appropriate safeguards.",
    ],
  },
  {
    title: "Cookies & Analytics",
    paragraphs: [
      "Our website may use cookies and similar technologies for essential functionality, preferences, and analytics. You can control cookies through your browser settings. Disabling certain cookies may affect site features.",
      "If third-party analytics or marketing tools are enabled, their use will be governed by their respective policies in addition to this notice.",
    ],
  },
  {
    title: "Data Retention & Security",
    paragraphs: [
      "We retain personal information only as long as necessary for the purposes described in this policy, to comply with legal obligations, resolve disputes, and enforce agreements.",
      "We implement reasonable administrative, technical, and organizational measures to protect information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    title: "Your Rights",
    paragraphs: [
      "Depending on your location, you may have rights to access, correct, delete, or restrict processing of your personal information, or to object to certain uses. To exercise applicable rights, contact us using the details below.",
      "If you are in a region with specific privacy regulations, additional disclosures or procedures may be required — update this section accordingly.",
    ],
  },
  {
    title: "Contact Us",
    paragraphs: [
      `Questions about this privacy policy or our data practices may be directed to ${company.name} at ${company.email}. You may also reach us by phone at ${company.phone} or through the contact form on our website.`,
      `Mailing address (placeholder): ${company.address}. ${company.locationNote}`,
    ],
  },
  {
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this privacy policy from time to time. The revised version will be posted on this page with an updated effective date. Continued use of our website after changes constitutes acceptance of the updated policy.",
      "Last updated: placeholder — set the effective date when this policy is finalized for production.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How we approach privacy, data collection, and responsible use of information on our website and in client communications."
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
