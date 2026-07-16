import type { Metadata } from "next";
import Image from "next/image";
import { Phone, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.services.title,
  description: site.pageMeta.services.description,
};

const DETAILS: Record<string, string[]> = {
  "Deep Cleaning": [
    "Baseboards, vents & light fixtures",
    "Inside cabinets & appliances",
    "Grout, tile & hard-to-reach corners",
    "Upfront price before we start",
  ],
  "Move-In / Move-Out Cleaning": [
    "Every cabinet, closet & drawer",
    "Landlord-walkthrough ready",
    "Appliances inside & out",
    "Same-week scheduling",
  ],
  "Hoarder & Extreme Cleanups": [
    "Judgment-free, patient crew",
    "Room-by-room progress plan",
    "Debris & clutter hauled out",
    "Flexible multi-visit scheduling",
  ],
  "Recurring Maintenance Cleaning": [
    "Weekly, biweekly or monthly visits",
    "Consistent, trusted crew",
    "Custom checklist per home",
    "Keeps a caught-up home fresh",
  ],
  "Kitchen & Bathroom Detail": [
    "Degreasing & descaling",
    "Tub, tile & grout scrub",
    "Cabinet fronts & counters",
    "Disinfected top to bottom",
  ],
  "Post-Renovation & One-Time Cleans": [
    "Construction dust & debris removal",
    "Fine dust from vents & surfaces",
    "One-time deep clean, no commitment",
    "Move-in ready when we're done",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Our services"
        title="Deep cleans & transformations — done right."
        desc="From a single overwhelmed room to a full move-out deadline — a crew who takes on the mess other cleaners turn away."
      />

      <section className="container-x py-16 md:py-20">
        <div className="space-y-16">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 overflow-hidden rounded-lg md:h-80">
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div>
                  <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-bark">{s.desc}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {(DETAILS[s.title] || []).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm font-semibold text-char">
                        <Check size={16} className="mt-0.5 shrink-0 text-ember" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.phoneHref}
                    className="bg-grad mt-6 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03]"
                  >
                    <Phone size={15} /> Ask about {s.title.toLowerCase()}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">How it works</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              From feral to fresh, step by step.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div>
                  <span className="font-display text-5xl font-bold text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
