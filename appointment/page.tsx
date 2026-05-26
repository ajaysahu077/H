"use client";

import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle } from "../../components/ui";
import AppointmentForm from "../../components/sections/AppointmentForm";

export default function AppointmentPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Appointment"
        title="Dedicated booking page for fast conversion and emergency support."
        description="This route focuses only on appointment completion with a clean form, calendar UI, WhatsApp CTA, and success popup."
        secondaryHref="/contact"
        secondaryLabel="View Contact"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Book Now"
            title="Front-end booking only, ready for backend integration later."
            description="Use the form to capture patient details and simulate a premium appointment flow."
            align="center"
          />
          <div className="mt-12">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

