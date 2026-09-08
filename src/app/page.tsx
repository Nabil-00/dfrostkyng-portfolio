import { siteConfig } from "@/config/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TextTicker from "@/components/TextTicker";
import LogoTicker from "@/components/LogoTicker";
import CredibilityStrip from "@/components/CredibilityStrip";
import CredibilitySection from "@/components/CredibilitySection";
import ValuePropsSection from "@/components/ValuePropsSection";
import AboutSection from "@/components/AboutSection";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import ProcessShowcase from "@/components/ProcessShowcase";
import BriefSection from "@/components/BriefSection";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import TestimonialCarousel from "@/components/TestimonialCarousel";
import FAQAccordion from "@/components/FAQAccordion";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>

        {/* 1. Hero — layered motion grid + static left-aligned copy/CTAs */}
        <Hero />

        {/* 1b. Disciplines marquee ticker */}
        <TextTicker />

        {/* 1c. Dormant trust ticker — renders null until authorized marks exist */}
        <LogoTicker />

        {/* 2. Social-proof / credibility strip — scannable, defensible facts */}
        <CredibilityStrip />

        {/* 3. Honest credibility — see the work + connect directly */}
        <CredibilitySection />

        {/* 4. Why David — value-proposition 4-panel */}
        <ValuePropsSection />

        {/* 5. About / creative identity */}
        <AboutSection />

        {/* 6. Services */}
        <section id="services" className="section-padding bg-brand-bg-secondary">
          <div className="container-cinematic">
            <SectionHeader
              label="Services"
              title="What I bring to every project"
              subtitle="End-to-end video production, from concept through delivery, with precision at every stage."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {siteConfig.services.map((service, i) => (
                <ServiceCard
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 7. CTA banner — strong high-contrast band */}
        <CTABanner />

        {/* 8. Process / methodology — sticky scroll-linked showcase */}
        <ProcessShowcase />

        {/* 9. Lead magnet — start with a brief */}
        <BriefSection />

        {/* 10. Additional / complementary capabilities */}
        <CapabilitiesSection />

        {/* 11. Selected works / case-study grid */}
        <section id="work" className="section-padding bg-brand-bg-secondary">
          <div className="container-cinematic">
            <SectionHeader
              label="Selected Works"
              title="Projects that tell stories"
              subtitle="Real work across film, commercial, and digital. Case studies added as projects publish."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {siteConfig.projects.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  category={project.category}
                  role={project.role}
                  description={project.description}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 11b. Collaborators — dormant testimonial carousel (renders null while empty) */}
        <TestimonialCarousel />

        {/* 12. FAQ */}
        <section id="faq" className="section-padding bg-brand-bg">
          <div className="container-cinematic">
            <SectionHeader
              label="FAQ"
              title="Questions you might have"
              subtitle="Everything you need to know before starting a project together."
            />
            <div className="grid md:grid-cols-2 gap-x-12 lg:gap-x-16 max-w-5xl mx-auto">
              {[0, 1].map((col) => {
                const half = Math.ceil(siteConfig.faq.length / 2);
                const items = siteConfig.faq.slice(col * half, col * half + half);
                return (
                  <div key={col} className="border-t border-brand-border-strong">
                    {items.map((item, i) => (
                      <FAQAccordion
                        key={item.question}
                        question={item.question}
                        answer={item.answer}
                        index={i}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 13. Final CTA */}
        <CTASection />

      </main>

      {/* 14. Footer — multi-column */}
      <Footer />
    </>
  );
}
