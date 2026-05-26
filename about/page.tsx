"use client";

import { motion } from "framer-motion";
import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";
import { coreHighlights, stats } from "../../components/site-data";

export default function AboutPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="About Clinic"
        title="Clinical precision with a holistic wellness feel."
        description="Trinetra combines physiotherapy expertise, chiropractic techniques, Hijama therapy, rehabilitation care, and modern equipment in a patient-first environment built for trust and measurable recovery."
        secondaryHref="/services"
        secondaryLabel="Explore Services"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <SectionCard className="p-6 md:p-8">
              <MotionSectionTitle
                eyebrow="Our Philosophy"
                title="Personalized treatment plans, not one-size-fits-all care."
                description="Every patient receives a tailored journey that blends manual therapy, exercise, posture education, and restorative support."
              />
              <p className="mt-6 text-base leading-8 text-white/70">
                The clinic focuses on root-cause assessment, practical recovery planning, and long-term function.
                Whether the concern is pain, mobility, performance, or post-surgical recovery, the treatment path is
                designed to be calm, clear, and clinically sound.
              </p>
            </SectionCard>

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                "Physiotherapy expertise",
                "Chiropractic adjustment techniques",
                "Hijama therapy and wellness support",
                "Modern equipment and recovery systems",
                "Holistic wellness approach",
                "Personalized rehabilitation planning"
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: index * 0.05 }}
                  className="rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur"
                >
                  <div className="flex items-start gap-3">
                    <div className="mt-1 h-2.5 w-2.5 rounded-full bg-gold-300" />
                    <p className="text-white/82">{item}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {stats.map((stat) => (
              <SectionCard key={stat.label} className="p-5 text-center">
                <p className="font-display text-4xl text-white">
                  {stat.value}
                  {stat.suffix}
                </p>
                <p className="mt-2 text-sm text-white/60">{stat.label}</p>
              </SectionCard>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

