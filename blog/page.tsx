"use client";

import { motion } from "framer-motion";
import PageHero from "../../components/layout/PageHero";
import SiteChrome from "../../components/layout/SiteChrome";
import { MotionSectionTitle, SectionCard } from "../../components/ui";
import { blogPosts } from "../../components/site-data";

export default function BlogPage() {
  return (
    <SiteChrome>
      <PageHero
        eyebrow="Blog"
        title="SEO-friendly educational content in premium editorial cards."
        description="Useful wellness articles improve trust and help the site feel like a real healthcare brand, not just a brochure."
        secondaryHref="/contact"
        secondaryLabel="Ask a Question"
      />

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MotionSectionTitle
            eyebrow="Latest Articles"
            title="Helpful reads that support search visibility and patient education."
            description="Each post is framed as a clean, premium card with strong typography and direct relevance."
            align="center"
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-[28px] border border-white/10 bg-white/6 p-6 backdrop-blur"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-gold-300/15 px-3 py-1 text-xs text-gold-300">{post.category}</span>
                  <span className="text-xs text-white/45">{post.readTime}</span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-white">{post.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/68">{post.excerpt}</p>
                <button className="mt-6 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-sm text-white/80">
                  Read Article
                </button>
              </motion.article>
            ))}
          </div>

          <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <SectionCard className="p-6 md:p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Newsletter</p>
              <p className="mt-3 text-2xl font-display text-white">Get wellness and recovery updates.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 rounded-full border border-white/10 bg-white/6 px-4 py-3 text-white outline-none placeholder:text-white/28"
                />
                <button className="rounded-full bg-wellness-300 px-5 py-3 font-semibold text-slate-950">
                  Subscribe
                </button>
              </div>
            </SectionCard>

            <SectionCard className="p-6 md:p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-gold-300">Top Topics</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {["Back pain exercises", "Posture correction", "Sports rehab", "Hijama benefits", "Spine care", "Recovery tips"].map(
                  (item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-white/80">
                      {item}
                    </div>
                  )
                )}
              </div>
            </SectionCard>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}

