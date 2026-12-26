import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-what-if-two-sessions-have-different-difficulty",
  "breadcrumbLabel": "JEE Normalization Across Shifts & Sessions",
  "examFocus": "JEE",
  "metaTitle": "What If JEE Main Shifts or Sessions Have Different",
  "metaDescription": "Understand how NTA's shift-wise equipercentile normalization protects you when your shift is brutally hard vs when another shift is easy.",
  "keywords": [
    "JEE Main normalization across sessions",
    "what if my JEE shift is tougher",
    "NTA percentile normalization formula"
  ],
  "h1": "What If JEE Main Shifts or Sessions Have Different Difficulty? (Normalization)",
  "readTime": "3 min read",
  "quickSummary": "Every JEE Main season sparks panic: 'Shift 2 was way harder than Shift 1—will my rank get ruined?' In reality, NTA's shift-wise percentile system was specifically built so a brutal paper NEVER penalizes you—in fact, tough shifts often give calmer, fairer rank separation!",
  "sections": [
    {
      "heading": "How NTA Shift-Wise Equipercentile Normalization Works",
      "paragraphs": [
        "You are NEVER compared directly by raw marks against someone in an easier shift—you are ONLY ranked against the ~1.2 lakh students sitting in YOUR exact shift!"
      ],
      "table": {
        "caption": "Easy Shift vs Tough Shift Normalization Reality",
        "headers": [
          "Shift Type",
          "99 Percentile Raw Score",
          "Normalized NTA Score",
          "Hidden Advantage"
        ],
        "rows": [
          [
            "Very Tough Shift (e.g. Jan 27/28 S2)",
            "~155 – 168 / 300",
            "99.0000000+ %ile",
            "One silly mistake hurts LESS; conceptual depth wins!"
          ],
          [
            "Moderate Balanced Shift",
            "~178 – 192 / 300",
            "99.0000000+ %ile",
            "Predictable standard pacing"
          ],
          [
            "Very Easy / High-Scoring Shift",
            "~205 – 225 / 300",
            "99.0000000+ %ile",
            "Risky! 2 silly slips can drop you from 99.3 to 98.4%ile"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Scorecard: Percentile vs Marks",
        "href": "/jee-main-scorecard-percentile-vs-marks-explained"
      }
    },
    {
      "heading": "Why Toppers Actually Prefer Slightly Tougher JEE Main Shifts",
      "paragraphs": [
        "In an overly easy shift where 99%ile jumps to 220/300, even well-prepared students get bunched tightly together and suffer from careless slips. In a tough shift, steady temperament and skipping 3 impossible Maths Qs easily earns 99+ percentile at 165 marks!"
      ],
      "formulaBox": {
        "label": "Never Panic Mid-Paper Rule",
        "formula": "Paper Feels Brutal? -> Everyone in Your Shift Has the Exact Same Paper -> Stay Calm & Accurate!",
        "example": "Never try to force 65 attempts in a 165-mark-for-99%ile paper—clean 48 attempts wins huge."
      },
      "bullets": [
        {
          "lead": "Ignore Post-Exam Difficulty Polls",
          "text": "YouTube reaction streams exaggerate—wait calmly for official NTA percentile results."
        },
        {
          "lead": "Best Session Still Counts",
          "text": "Between Session 1 and Session 2, NTA picks your higher overall NTA Score automatically."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is my rank hurt if I get a very tough JEE Main shift?",
      "answer": "No—NTA normalizes every shift independently into percentiles, so a lower raw score in a tough shift still earns the same 99+ percentile as a much higher raw score in an easy shift."
    },
    {
      "question": "Does NTA normalize marks between January and April sessions too?",
      "answer": "Every individual shift in January and April is converted into a 7-decimal NTA Percentile, and your higher overall session percentile is used for the final All-India CRL."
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
