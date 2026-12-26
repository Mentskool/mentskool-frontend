import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Target,
  FlaskConical,
  Building2,
  Users,
  Calendar,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { HeroGridBackground } from "@/components/HeroGridBackground";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";
import { RESOURCE_HUBS } from "@/lib/seo/resources-data";

export const metadata: Metadata = {
  title: "Free JEE & NEET Guides, Study Plans & Tools",
  description:
    "Explore organized JEE & NEET study guides, college cutoff analyses, NTA exam updates, mentorship comparisons, and free planning calculators.",
  alternates: {
    canonical: "https://mentskool.com/resources",
  },
  openGraph: {
    title: "Free JEE & NEET Guides, Study Plans & Tools",
    description:
      "Browse categorized JEE Main, JEE Advanced, and NEET-UG roadmaps, counseling guides, mentor earning resources, and interactive calculators.",
    url: "https://mentskool.com/resources",
    siteName: "Mentskool",
    images: [
      {
        url: "https://mentskool.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Mentskool Resources Hub",
      },
    ],
  },
};

const HUB_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  jee: Target,
  neet: FlaskConical,
  "colleges-counseling": Building2,
  "mentors-comparisons": Users,
  "exam-updates": Calendar,
};

const FEATURED_GUIDES = [
  { label: "Best JEE Mentorship Program", href: "/best-jee-mentorship", tag: "JEE" },
  { label: "Best NEET Mentorship Program", href: "/best-neet-mentorship", tag: "NEET" },
  { label: "JEE Backlog Management Guide", href: "/jee-backlog-management", tag: "JEE" },
  { label: "NEET Backlog Management Guide", href: "/neet-backlog-management", tag: "NEET" },
  { label: "JEE Mock Test Analysis", href: "/jee-mock-test-analysis", tag: "JEE" },
  { label: "NEET Mock Test Analysis", href: "/neet-mock-test-analysis", tag: "NEET" },
  { label: "JEE Main 2027 Exam Dates", href: "/jee-main-2027-exam-dates", tag: "NTA" },
  { label: "NEET 2027 Exam Dates", href: "/neet-2027-exam-dates", tag: "NTA" },
  { label: "Become a JEE Mentor", href: "/become-a-jee-mentor-earn-money", tag: "Mentors" },
  { label: "Become a NEET Mentor", href: "/become-a-neet-mentor-earn-money", tag: "Mentors" },
  { label: "Do I Need a JEE/NEET Mentor?", href: "/do-i-need-a-jee-neet-mentor", tag: "Guide" },
  { label: "Parents Guide for JEE & NEET", href: "/parents-guide-jee-neet", tag: "Parents" },
];

export default function ResourcesIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mentskool Resources Hub",
    url: "https://mentskool.com/resources",
    description:
      "Organized directory of JEE Main, JEE Advanced, and NEET-UG study guides, counseling resources, mentorship comparisons, and interactive tools.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: RESOURCE_HUBS.map((h, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: h.title,
        url: `https://mentskool.com/resources/${h.slug}`,
      })),
    },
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
          ]}
        />

        <div className="text-center max-w-3xl mx-auto mt-6 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Structured Resource Library</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            JEE &amp; NEET{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
              Guides &amp; Calculators
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Pick a focused category below to browse study roadmaps, cutoff guides,
            NTA updates, mentorship comparisons, and interactive calculators.
          </p>
        </div>

        {/* Category Hub Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {RESOURCE_HUBS.map((hub) => {
            const Icon = HUB_ICONS[hub.slug] || BookOpen;
            return (
              <Link
                key={hub.slug}
                href={`/resources/${hub.slug}`}
                className="group p-6 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-sky-500/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-sky-400" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                      {hub.guides.length} guides
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                    {hub.shortTitle}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {hub.description}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-bold text-sky-400">
                  <span>Open {hub.shortTitle}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}

          <Link
            href="/tools"
            className="group p-6 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-400 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-xl bg-slate-950 border border-emerald-800/60 flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-emerald-400" />
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-900/60 text-emerald-300">
                  5 tools + CSVs
                </span>
              </div>
              <h2 className="text-lg font-bold text-white group-hover:text-emerald-300 transition-colors mb-2">
                Interactive Calculators
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Estimate JEE percentiles, NEET ranks, backlog recovery timelines,
                daily study hours, and download CSV error-log templates.
              </p>
            </div>
            <div className="mt-5 pt-4 border-t border-emerald-800/40 flex items-center justify-between text-xs font-bold text-emerald-300">
              <span>Open Tools Hub</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </section>

        {/* Featured Core Guides */}
        <section className="mb-14">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-5">
            Start Here — Core Guides
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FEATURED_GUIDES.map((g) => (
              <Link
                key={g.href}
                href={g.href}
                className="group p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-sky-500/40 transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-sky-400 mb-1">
                    {g.tag}
                  </span>
                  <p className="text-sm font-semibold text-slate-100 group-hover:text-sky-300 transition-colors truncate">
                    {g.label}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 shrink-0" />
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Want Personal Guidance From an IIT or AIIMS Ranker?</span>
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Get a tailored weekly study plan and mock test review with zero
              long-term lock-ins.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/free-mentorship-session"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-colors"
            >
              Free 1:1 Session
            </Link>
            <Link
              href="/mentors"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition-colors"
            >
              Browse Mentors
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
