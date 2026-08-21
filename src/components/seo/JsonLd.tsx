import { company } from "@/data/company";
import { absoluteUrl } from "@/lib/utils";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    description: company.description,
    url: absoluteUrl("/"),
    email: company.email,
    telephone: company.phone,
    sameAs: Object.values(company.social),
    areaServed: "Worldwide",
    slogan: company.tagline,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
