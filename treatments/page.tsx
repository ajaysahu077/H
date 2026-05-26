"use client";

import { motion } from "framer-motion";
import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";
import { advancedTherapies, treatmentProcess } from "../../components/site-data";
import Link from "next/link";

export default function TreatmentsPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Treatments"
        title="Advanced therapies and a clear recovery process."
        description="A polished combination of manual therapy, spinal correction, neuromuscular rehab, cupping support, and performance recovery supports better outcomes."
        secondaryHref="/services"
        secondaryLabel="View Services"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Therapy Layers"
            title="Recovery systems designed to feel modern and clinically grounded."
            description="The treatment stack is presented in a premium visual language to improve confidence and clarity."
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {advancedTherapies.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.06 }}
                className="rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-wellness-300/25 to-gold-300/25 text-gold-300">
                    <span className="text-lg">+</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-7 text-white/68">{item.text}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
            <SectionCard className="p-6 md:p-8">
              <MotionSectionTitle
                eyebrow="Treatment Process"
                title="Assessment, diagnosis, therapy, and recovery."
                description="Patients get a structured roadmap that explains what happens first, what changes next, and how progress is measured."
              />
              <div className="mt-6 grid gap-4">
                {treatmentProcess.map((item) => (
                  <div
                    key={item.step}
                    className="grid gap-4 rounded-[26px] border border-white/10 bg-white/6 p-5 md:grid-cols-[auto_1fr]"
                  >
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-wellness-300/20 to-gold-300/20 text-lg font-semibold text-white">
                      {item.step}
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-white">{item.title}</p>
                      <p className="mt-2 text-sm leading-7 text-white/68">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard className="p-6 md:p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Common Conditions</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  "Back pain",
                  "Neck pain",
                  "Shoulder pain",
                  "Knee pain",
                  "Sports injuries",
                  "Post-surgical recovery",
                  "Posture correction",
                  "Balance rehabilitation"
                ].map((item) => (
                  <div key={item} className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white/80">
                    {item}
                  </div>
                ))}
              </div>
              <div className="mt-8">
                <Link href="/appointment" className="inline-flex rounded-full bg-gold-300 px-5 py-3 font-semibold text-slate-950">
                  Schedule a Treatment
                </Link>
              </div>
            </SectionCard>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

