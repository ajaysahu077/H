"use client";

import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";

export default function PrivacyPolicyPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Privacy Policy"
        title="How we handle visitor information on this frontend website."
        description="This is a frontend-only clinic website. Any submitted form details are not sent to a backend in this version."
        secondaryHref="/contact"
        secondaryLabel="Contact Clinic"
      />

      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Policy"
            title="Simple and transparent."
            description="The site currently uses static UI only. No appointment data is stored or transmitted to a server."
            align="center"
          />
          <SectionCard className="mt-10 space-y-4 p-6 text-white/72 md:p-8">
            <p>1. We do not collect medical data server-side in this frontend-only build.</p>
            <p>2. WhatsApp, call, and email links open external services directly.</p>
            <p>3. If backend functionality is added later, the privacy policy should be updated accordingly.</p>
          </SectionCard>
        </div>
      </section>
    </SiteChrome>
  );
}

