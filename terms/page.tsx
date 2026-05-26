"use client";

import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";

export default function TermsPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Terms"
        title="Website terms and usage guidelines."
        description="These terms describe the frontend-only scope of this clinic website and its external contact actions."
        secondaryHref="/contact"
        secondaryLabel="Contact Clinic"
      />

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Terms"
            title="Use responsibly."
            description="This site is an informational and conversion-focused frontend. It does not provide emergency medical diagnosis."
            align="center"
          />
          <SectionCard className="mt-10 space-y-4 p-6 text-white/72 md:p-8">
            <p>1. Content is for informational purposes and should not replace professional medical advice.</p>
            <p>2. Appointment forms are visual only in this version and do not submit to a backend.</p>
            <p>3. External links such as WhatsApp and phone dialers are controlled by third-party apps/services.</p>
          </SectionCard>
        </div>
      </section>
    </SiteChrome>
  );
}

