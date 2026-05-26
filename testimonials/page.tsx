"use client";

import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";
import TestimonialsCarousel from "../../components/sections/TestimonialsCarousel";
import { testimonials } from "../../components/site-data";
import { motion } from "framer-motion";

export default function TestimonialsPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Testimonials"
        title="Recovery stories and patient confidence, presented with motion."
        description="The testimonial area is designed to feel human, polished, and trust-building."
        secondaryHref="/appointment"
        secondaryLabel="Start Your Recovery"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Patient Voice"
            title="One rotating feature story and supporting review cards."
            description="The carousel helps focus attention while the supporting grid gives visitors more proof points at a glance."
            align="center"
          />

          <div className="mt-12">
            <TestimonialsCarousel />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {testimonials.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur"
              >
                <p className="text-sm uppercase tracking-[0.24em] text-gold-300">{item.condition}</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">{item.name}</h3>
                <p className="mt-4 text-sm leading-7 text-white/68">{item.review}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <SectionCard className="p-6 md:p-8 text-center">
              <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Trust Builder</p>
              <p className="mt-3 text-2xl font-display text-white">Book the clinic that patients recommend.</p>
            </SectionCard>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

