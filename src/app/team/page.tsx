import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet My Team | David Damasus",
  description:
    "Some projects need more than one person. Learn about the distributed media teams and collaborators David Damasus leads for larger commercial and film productions.",
};

const collectiveRoles = [
  {
    role: "Camera Operators & 1st ACs",
    discipline: "Cinematography",
    description:
      "Precision focus pullers, drone pilots, and gimbal operators tapped for multi-camera shoots and specialized movement.",
  },
  {
    role: "Gaffers & Lighting Technicians",
    discipline: "Lighting Design",
    description:
      "Crafting mood, depth, and texture on set, ensuring commercial-grade aesthetic consistency across every setup.",
  },
  {
    role: "Senior Colorists",
    discipline: "Post-Production",
    description:
      "Look development and advanced color science conforming to broadcast and theatrical standards.",
  },
  {
    role: "Sound Designers & Composers",
    discipline: "Audio Post",
    description:
      "Custom score composition, tactile foley, and Dolby-compliant spatial mixes that give visuals physical weight.",
  },
  {
    role: "Motion Designers & 3D Artists",
    discipline: "Visual Effects",
    description:
      "Title packaging, subtle UI integration, and 3D product visualizations that integrate seamlessly into live action.",
  },
  {
    role: "Production Coordinators",
    discipline: "Operations",
    description:
      "Logistics, scheduling, location scouting, and talent management for high-stakes commercial timelines.",
  },
];

export default function TeamPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 md:pt-36 pb-20">
        <div className="container-cinematic">
          {/* Back link */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-brand-silver hover:text-brand-accent transition-colors mb-10"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>

          <SectionHeader
            label="The Collective"
            title="Some projects need more than one person."
            subtitle="David Damasus directs and leads an agile network of trusted specialists across Nigeria and globally to execute larger commercial and film productions."
            centered={false}
          />

          {/* Philosophy narrative */}
          <div className="card-obsidian p-8 md:p-12 mb-16 max-w-4xl">
            <h3 className="text-xl md:text-2xl font-bold text-brand-text mb-4">
              Single Creative Direction. Infinite Scalability.
            </h3>
            <div className="space-y-4 text-brand-text-secondary text-base leading-relaxed">
              <p>
                When you hire David Damasus, you get direct creative leadership and
                full accountability. For solo and agile assignments, David manages
                the full pipeline himself—from concept and camera to timeline and grade.
              </p>
              <p>
                For larger commercial brand campaigns, narrative films, or multi-location
                shoots, David scales the production by bringing in vetted, top-tier
                collaborators. Every department head operates under his unified creative
                vision, ensuring that nothing is lost in handoffs and that every frame meets
                commercial broadcast standards.
              </p>
            </div>
          </div>

          {/* Roles grid */}
          <div className="mb-20">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent mb-8">
              Collaborator Network Disciplines
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {collectiveRoles.map((item, idx) => (
                <div key={idx} className="card-obsidian p-7 flex flex-col gap-3">
                  <span className="text-[0.7rem] font-mono tracking-widest uppercase text-brand-accent">
                    {item.discipline}
                  </span>
                  <h4 className="text-lg font-semibold text-brand-text">
                    {item.role}
                  </h4>
                  <p className="text-sm text-brand-text-secondary leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA box */}
          <div className="card-obsidian p-8 md:p-12 text-center max-w-3xl mx-auto flex flex-col items-center gap-6 border-brand-accent/20">
            <h3 className="text-2xl md:text-3xl font-bold text-brand-text">
              Have a large-scale project in mind?
            </h3>
            <p className="text-brand-text-secondary max-w-xl text-base leading-relaxed">
              Whether you need a dedicated creative director or a full production crew,
              we can assemble the right team to match your scope and timeline.
            </p>
            <Link
              href="/#start-here"
              className="btn-primary !px-8 !py-3.5 inline-flex items-center gap-2"
            >
              Book a Discovery Call
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
