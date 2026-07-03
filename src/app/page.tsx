import { siteConfig } from "@/config/content";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ShowcaseSection from "@/components/ShowcaseSection";
import AboutSection from "@/components/AboutSection";
import SectionHeader from "@/components/SectionHeader";
import ServiceCard from "@/components/ServiceCard";
import ProcessStep from "@/components/ProcessStep";
import ProjectCard from "@/components/ProjectCard";
import CredibilitySection from "@/components/CredibilitySection";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Featured Reel / Showcase */}
        <ShowcaseSection />

        {/* 3. About / Creative Identity */}
        <AboutSection />

        {/* 4. Services */}
        <section id="services" className="section-padding bg-brand-bg-secondary/50">
          <div className="container-cinematic">
            <SectionHeader
              label="Services"
              title="What I bring to every project"
              subtitle="End-to-end creative production — from concept through delivery, with precision at every stage."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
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

        {/* 5. Process / Methodology */}
        <section id="process" className="section-padding">
          <div className="container-cinematic">
            <SectionHeader
              label="Process"
              title="How we go from idea to impact"
              subtitle="A proven framework refined over a decade of creative production."
            />
            <div className="max-w-2xl mx-auto">
              {siteConfig.process.map((step, i) => (
                <ProcessStep
                  key={step.step}
                  step={step.step}
                  title={step.title}
                  description={step.description}
                  index={i}
                  isLast={i === siteConfig.process.length - 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Selected Works / Portfolio */}
        <section id="work" className="section-padding bg-brand-bg-secondary/50">
          <div className="container-cinematic">
            <SectionHeader
              label="Selected Works"
              title="Projects that tell stories"
              subtitle="A curated selection of recent work across film, commercial, and digital."
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {siteConfig.projects.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  title={project.title}
                  category={project.category}
                  description={project.description}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 7. Credibility / Social Proof */}
        <CredibilitySection />

        {/* 8. Final CTA */}
        <CTASection />

        {/* 9. FAQ */}
        <section id="faq" className="section-padding bg-brand-bg-secondary/50">
          <div className="container-cinematic">
            <SectionHeader
              label="FAQ"
              title="Questions you might have"
            />
            <div className="max-w-2xl mx-auto">
              {siteConfig.faq.map((item, i) => (
                <FAQAccordion
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  index={i}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <Footer />
    </>
  );
}
