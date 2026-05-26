"use client";

import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle } from "../../components/ui";
import GalleryMasonry from "../../components/sections/GalleryMasonry";

export default function GalleryPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Gallery"
        title="Elegant clinic visuals with masonry depth and lightbox interaction."
        description="Browse physiotherapy sessions, chiropractic treatment, rehabilitation exercises, clinic interiors, and equipment in a premium gallery layout."
        secondaryHref="/contact"
        secondaryLabel="Visit Clinic"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Visual Tour"
            title="Hover to zoom, tap to preview."
            description="The grid is intentionally airy and editorial so the imagery feels like part of a luxury healthcare brand."
            align="center"
          />
          <div className="mt-12">
            <GalleryMasonry />
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

