"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard, ServiceIcon } from "../../components/ui";
import { services } from "../../components/site-data";

export default function ServicesPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Services"
        title="A complete treatment portfolio for pain relief, posture, recovery, and wellness."
        description="From chiropractic treatment and physiotherapy to Hijama therapy, rehabilitation, and therapeutic exercise, the service list is built for breadth and trust."
        secondaryHref="/appointment"
        secondaryLabel="Book Treatment"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Service Menu"
            title="Premium cards with hover motion and clear call to action."
            description="Each service includes a short description and a direct conversion path into booking or contact."
            align="center"
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.02 }}
                className="group rounded-[30px] border border-white/10 bg-white/6 p-6 backdrop-blur transition hover:-translate-y-1 hover:border-gold-300/30"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-gold-300">
                    <ServiceIcon type={service.icon} />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/6 px-3 py-1 text-xs text-white/65">
                    {service.category}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-white">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/68">{service.description}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <Link href="/appointment" className="rounded-full bg-white/10 px-4 py-2 text-sm text-white/80 transition hover:bg-white/18">
                    Book Now
                  </Link>
                  <Link href="/contact" className="text-sm text-gold-300 hover:text-gold-200">
                    Read More
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

