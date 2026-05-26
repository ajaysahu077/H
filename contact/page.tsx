"use client";

import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";
import AppointmentForm from "../../components/sections/AppointmentForm";

export default function ContactPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Contact"
        title="Find the clinic, call instantly, or book through the frontend form."
        description="The contact page combines map, address, quick actions, and a high-converting appointment UI."
        secondaryHref="/appointment"
        secondaryLabel="Open Booking"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Clinic Access"
            title="Address, map, and quick action shortcuts."
            description="The layout is built for fast access on mobile and desktop, making it easier for patients to reach the clinic."
            align="center"
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <SectionCard className="overflow-hidden p-0">
              <iframe
                title="Clinic Map"
                className="h-[420px] w-full border-0"
                loading="lazy"
                src="https://www.google.com/maps?q=Trinetra%20Best%20Physiotherapy%20%26%20Best%20Chiropractic%20%26%20Hijama%20Clinic%2C%20Ground%20Floor%20B%20-%20187%2C%2080%20Feet%20Rd%2C%20Near%20Parihar%20Square%2C%20New%20Ashoka%20Garden%2C%20Bhopal%2C%20Madhya%20Pradesh%20462023&output=embed"
              />
            </SectionCard>

            <div className="space-y-5">
              <SectionCard className="p-6 md:p-8">
                <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Address</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Trinetra Best Physiotherapy & Best Chiropractic & Hijama Clinic
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/72">
                  Ground Floor B - 187, 80 Feet Rd, Near Parihar Square, New Ashoka Garden, Bhopal, Madhya Pradesh
                  462023
                </p>
                <p className="mt-4 text-sm text-white/60">Working Hours: Monday-Sunday, Open 24 Hours</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="tel:+917000907559" className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/82">
                    Call Now
                  </a>
                  <a href="https://wa.me/917000907559" className="rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/82">
                    WhatsApp
                  </a>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Trinetra%20Best%20Physiotherapy%20%26%20Best%20Chiropractic%20%26%20Hijama%20Clinic%2C%20Ground%20Floor%20B%20-%20187%2C%2080%20Feet%20Rd%2C%20Near%20Parihar%20Square%2C%20New%20Ashoka%20Garden%2C%20Bhopal%2C%20Madhya%20Pradesh%20462023"
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-gold-300 px-4 py-2 text-sm font-semibold text-slate-950"
                  >
                    Get Directions
                  </a>
                </div>
              </SectionCard>

              <div className="grid gap-5 sm:grid-cols-2">
                <SectionCard className="p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Phone</p>
                  <a href="tel:+917000907559" className="mt-3 block text-xl font-semibold text-white">
                    +91 7000907559
                  </a>
                </SectionCard>
                <SectionCard className="p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Emergency</p>
                  <a href="https://wa.me/917000907559" className="mt-3 block text-xl font-semibold text-white">
                    WhatsApp Support
                  </a>
                </SectionCard>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

