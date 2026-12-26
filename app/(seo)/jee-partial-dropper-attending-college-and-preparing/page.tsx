import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-partial-dropper-attending-college-and-preparing",
  "breadcrumbLabel": "JEE Partial Drop Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Partial Dropper: Attending College & Preparing Together",
  "metaDescription": "Can you crack JEE Main or Advanced alongside B.Tech or B.Sc 1st year? Honest feasibility check, attendance math, and daily schedule for partial droppers.",
  "keywords": [
    "JEE partial drop feasible",
    "attending college and preparing for JEE",
    "partial dropper timetable JEE"
  ],
  "h1": "JEE Partial Dropper: Attending College & Preparing Together — Is It Feasible?",
  "readTime": "3 min read",
  "quickSummary": "A partial drop is feasible ONLY if your current percentile is already 91–96+ and your college has relaxed attendance (or you join a light B.Sc). Trying to rebuild JEE from 60 percentile while surviving 75% engineering attendance burns out 90% of students.",
  "sections": [
    {
      "heading": "1. Partial Drop Feasibility Matrix (B.Tech vs B.Sc vs Full Drop)",
      "paragraphs": [
        "First-year B.Tech includes engineering drawing, workshops, 75% mandatory attendance, labs, and mid-sem exams—leaving barely 3.5–4 hours/day for JEE.",
        "If you want the safety of a college seat with maximum JEE prep hours, a flexible local B.Sc degree beats a strict 9-to-5 private B.Tech hostel."
      ],
      "table": {
        "caption": "Partial Drop Success Odds by College Type & Starting Score",
        "headers": [
          "Starting JEE %ile",
          "College Type",
          "Feasibility & Realistic Outcome"
        ],
        "rows": [
          [
            "93–97%ile",
            "Light B.Sc / Relaxed Attendance College",
            "High—4.5 hrs/day PYQ + mocks can push to 99+%ile"
          ],
          [
            "93–97%ile",
            "Strict 75% Attendance B.Tech",
            "Moderate—possible if you skip fests & grind weekends"
          ],
          [
            "Below 88%ile",
            "Strict 75% Attendance B.Tech",
            "Very Low—pick either full drop or focus 100% on college CGPA + DSA"
          ]
        ]
      },
      "mustRead": {
        "label": "B.Sc / BCA Backup Alongside JEE",
        "href": "/jee-dropper-backup-plan-bsc-bca-alongside-preparation"
      }
    },
    {
      "heading": "2. Exact 4.5-Hour Partial Dropper Daily Routine",
      "paragraphs": [
        "Do not waste your limited hours watching full 2-hour coaching lectures. Use one-shots/short notes only for weak chapters and spend 80% of your 4.5 hours solving PYQs and Sunday mocks.",
        "Keep your college CGPA safe (7.5+) just in case you decide to stay—never fail 1st-semester papers."
      ],
      "formulaBox": {
        "label": "Partial Drop Rule",
        "formula": "2 Hrs Morning (Before College) + 2.5 Hrs Night + 8 Hrs Sat/Sun = 40+ Quality JEE Hours/Week",
        "example": "Using travel/free lab gaps for Inorganic/Formula flashcards saves 5 hours every week."
      },
      "bullets": [
        {
          "lead": "Check College Fee Refund / Leaving Rules",
          "text": "Confirm whether your college demands full 4-year fees if you leave after 1st year."
        },
        {
          "lead": "Protect 75% Attendance Smartly",
          "text": "Track every missed lecture in a sheet so you don't get detained right before January JEE."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do IITs or NITs allow partial droppers?",
      "answer": "Yes. JoSAA allows students enrolled in other colleges (except those who already accepted an IIT seat and want to re-appear for JEE Advanced under specific rules—always check the latest JoSAA Information Bulletin)."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Main Maths Weightage 2027",
      "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027",
      "tag": "Maths"
    },
    {
      "label": "JEE Main Physics Weightage",
      "href": "/jee-main-physics-chapter-wise-weightage-last-3-years",
      "tag": "Physics"
    },
    {
      "label": "JEE Main Chemistry Weightage",
      "href": "/jee-main-chemistry-chapter-wise-weightage-analysis",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 IITian Call (₹0)",
      "href": "/book-call",
      "tag": "1:1 Call"
    }
  ]
};

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  keywords: config.keywords,
  alternates: {
    canonical: `https://mentskool.com/${config.slug}`,
  },
  openGraph: {
    title: config.metaTitle,
    description: config.metaDescription,
    url: `https://mentskool.com/${config.slug}`,
    siteName: "Mentskool",
    images: [
      {
        url: "https://mentskool.com/logo.png",
        width: 1200,
        height: 630,
        alt: config.h1,
      },
    ],
  },
};

export default function Page() {
  return <EditorialGuideTemplate config={config} />;
}
