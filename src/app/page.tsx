import { HomeHero } from "@/components/hero/HomeHero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhatWeBuild } from "@/components/sections/WhatWeBuild";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { FeaturedPortfolio } from "@/components/sections/FeaturedPortfolio";
import { TechnologyExpertise } from "@/components/sections/TechnologyExpertise";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { ProcessTimeline } from "@/components/sections/ProcessTimeline";
import { FeaturedCaseStudy } from "@/components/sections/FeaturedCaseStudy";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TestimonialCarousel } from "@/components/testimonials/TestimonialCarousel";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <ServicesOverview />
      <WhatWeBuild />
      <WhyChooseUs />
      <FeaturedPortfolio />
      <TechnologyExpertise />
      <IndustriesSection />
      <ProcessTimeline />
      <FeaturedCaseStudy />

      <section className="section-pad bg-surface-muted/60">
        <Container wide>
          <Reveal>
            <SectionHeading
              eyebrow="Testimonials"
              title="What Clients Say"
              description="Feedback from the businesses we've partnered with, shared as it becomes available and verified."
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <div className="mx-auto mt-12 max-w-3xl">
            <TestimonialCarousel />
          </div>
        </Container>
      </section>

      <section className="section-pad">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="FAQ"
              title="Frequently Asked Questions"
              description="Answers to common questions about how we work, what we build, and what happens after launch."
              align="center"
              className="mx-auto"
            />
          </Reveal>
          <div className="mx-auto mt-12 max-w-3xl">
            <FAQAccordion limit={8} />
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
