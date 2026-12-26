import React from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, Calculator, Layers } from "lucide-react";
import { HeroGridBackground } from "@/components/HeroGridBackground";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { RESOURCE_HUBS, ResourceHubMeta } from "@/lib/seo/resources-data";

export function ResourcesHubPage({ hub }: { hub: ResourceHubMeta }) {
  const otherHubs = RESOURCE_HUBS.filter((h) => h.slug !== hub.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: hub.title,
    url: `https://mentskool.com/resources/${hub.slug}`,
    description: hub.metaDescription,
    numberOfItems: hub.guides.length,
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroGridBackground />

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <SeoBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Resources", href: "/resources" },
            { label: hub.shortTitle, href: `/resources/${hub.slug}` },
          ]}
        />

        <div className="max-w-3xl mt-6 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>{hub.guides.length} Curated Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
            {hub.title}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {hub.description}
          </p>
        </div>

        {/* Cross-hub nav */}
        <div className="flex flex-wrap gap-2 mb-10">
          <Link
            href="/resources"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
          >
            All Categories
          </Link>
          {otherHubs.map((h) => (
            <Link
              key={h.slug}
              href={`/resources/${h.slug}`}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-900 border border-slate-800 text-slate-300 hover:text-sky-300 hover:border-sky-500/40 transition-colors"
            >
              {h.shortTitle} ({h.guides.length})
            </Link>
          ))}
          <Link
            href="/tools"
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 hover:border-emerald-400 transition-colors inline-flex items-center gap-1"
          >
            <Calculator className="w-3 h-3" />
            <span>Calculators</span>
          </Link>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {hub.guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group p-4 rounded-xl bg-slate-900/60 border border-slate-800/90 hover:border-sky-500/40 hover:bg-slate-900 transition-all flex items-center justify-between gap-3"
            >
              <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-sky-300 transition-colors line-clamp-2">
                {guide.label}
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>

        {/* Footer CTA */}
        <section className="mt-14 p-6 rounded-2xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Layers className="w-5 h-5 text-sky-400 mt-0.5 shrink-0" />
            <div>
              <h2 className="text-base font-bold text-white">
                Need help applying these guides to your mock scores?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Book a 1-on-1 strategy session or browse verified IIT and AIIMS mentors.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              href="/free-mentorship-session"
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              Free 1:1 Session
            </Link>
            <Link
              href="/mentors"
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors"
            >
              Browse Mentors
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
