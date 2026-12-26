import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  Clock,
  TrendingUp,
  Layers,
  Target,
  ArrowRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import { HeroGridBackground } from "@/components/HeroGridBackground";
import { SeoBreadcrumbs } from "@/components/seo/SeoBreadcrumbs";

export const metadata: Metadata = {
  title: "Free JEE & NEET Calculators and Planning Tools",
  description:
    "Use free interactive calculators for JEE Main marks vs percentile, NEET marks vs rank, backlog clearance planning, daily study hours, and rank improvement.",
  alternates: {
    canonical: "https://mentskool.com/tools",
  },
  openGraph: {
    title: "Free JEE & NEET Calculators and Planning Tools",
    description:
      "Interactive planning tools for JEE Main, JEE Advanced, and NEET-UG aspirants: percentile estimators, backlog planners, and study hour calculators.",
    url: "https://mentskool.com/tools",
    siteName: "Mentskool",
    images: [
      {
        url: "https://mentskool.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Mentskool JEE & NEET Planning Tools",
      },
    ],
  },
};

const tools = [
  {
    title: "JEE Main Marks vs Percentile Calculator",
    href: "/tools/jee-main-marks-vs-percentile-calculator",
    badge: "JEE Main",
    description:
      "Estimate your expected NTA percentile and approximate CRL rank from your raw score out of 300 across easy, moderate, and tough shifts.",
    icon: Target,
    accent: "text-sky-400",
    border: "hover:border-sky-500/50",
  },
  {
    title: "NEET Marks vs Rank Calculator",
    href: "/tools/neet-marks-vs-rank-calculator",
    badge: "NEET-UG",
    description:
      "Map your mock test score out of 720 to estimated All India Rank bands and explore AIIMS, Government MBBS, and state quota possibilities.",
    icon: Calculator,
    accent: "text-emerald-400",
    border: "hover:border-emerald-500/50",
  },
  {
    title: "JEE & NEET Backlog Clearance Calculator",
    href: "/tools/jee-neet-backlog-clearance-calculator",
    badge: "Planner",
    description:
      "Enter your pending chapters and available daily hours to build a realistic week-by-week backlog recovery plan without pausing live classes.",
    icon: Layers,
    accent: "text-amber-400",
    border: "hover:border-amber-500/50",
  },
  {
    title: "Daily Study Hour Calculator",
    href: "/tools/jee-neet-daily-study-hour-calculator",
    badge: "Routine",
    description:
      "Split your realistic self-study hours across Physics, Chemistry, and Maths/Biology alongside school, coaching, sleep, and mock revision.",
    icon: Clock,
    accent: "text-indigo-400",
    border: "hover:border-indigo-500/50",
  },
  {
    title: "Rank Improvement Calculator",
    href: "/tools/jee-neet-rank-improvement-calculator",
    badge: "Score Jump",
    description:
      "Model how cutting negative marks and turning weak chapters into accuracy zones shifts your expected score and rank band.",
    icon: TrendingUp,
    accent: "text-teal-400",
    border: "hover:border-teal-500/50",
  },
];

export default function ToolsHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free JEE & NEET Calculators and Planning Tools",
    url: "https://mentskool.com/tools",
    description:
      "Collection of interactive JEE Main and NEET-UG planning calculators including percentile estimators, rank estimators, and backlog planners.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: tools.map((t, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: t.title,
        url: `https://mentskool.com${t.href}`,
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
            { label: "Tools", href: "/tools" },
          ]}
        />

        <div className="text-center max-w-3xl mx-auto mt-6 mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs font-semibold mb-4">
            <Calculator className="w-3.5 h-3.5" />
            <span>Free Interactive Utilities</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            JEE &amp; NEET{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">
              Planning Calculators
            </span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            No sign-up required. Use these free calculators to benchmark mock test
            scores, clear pending backlogs safely, and plan realistic daily study
            blocks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className={`group p-6 rounded-2xl bg-slate-900/70 border border-slate-800 ${tool.border} transition-all flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center">
                      <Icon className={`w-5 h-5 ${tool.accent}`} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-800 text-slate-300">
                      {tool.badge}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors mb-2">
                    {tool.title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {tool.description}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-bold text-sky-400">
                  <span>Open Calculator</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <section className="mt-16 p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Downloadable Trackers</span>
              </div>
              <h2 className="text-xl font-bold text-white mb-1">
                Free CSV Error Log &amp; Mock Test Analysis Sheets
              </h2>
              <p className="text-sm text-slate-400">
                Open directly in Google Sheets or Excel to track mistakes, negative
                marks, and 7-day re-attempts.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <a
                href="/downloads/jee-error-log-template.csv"
                download
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
              >
                JEE Error Log CSV
              </a>
              <a
                href="/downloads/neet-error-log-template.csv"
                download
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
              >
                NEET Error Log CSV
              </a>
              <a
                href="/downloads/jee-mock-test-analysis-template.csv"
                download
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
              >
                JEE Mock Sheet CSV
              </a>
              <a
                href="/downloads/neet-mock-test-tracker-template.csv"
                download
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-white transition-colors"
              >
                NEET Mock Sheet CSV
              </a>
            </div>
          </div>
        </section>

        <section className="mt-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-950/60 to-slate-900 border border-blue-500/30 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Want a Mentor to Review Your Numbers With You?</span>
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              Talk 1-on-1 with a verified IIT or AIIMS ranker to turn your target
              score into a weekly execution plan.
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
              href="/resources"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold border border-slate-700 transition-colors"
            >
              Browse Resources
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
