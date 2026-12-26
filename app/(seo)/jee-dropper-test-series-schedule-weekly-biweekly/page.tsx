import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-test-series-schedule-weekly-biweekly",
  "breadcrumbLabel": "JEE Dropper Test Series Schedule",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Test Series Schedule",
  "metaDescription": "How many mock tests should a JEE dropper take per week? Follow this phase-by-phase part-test and full-syllabus schedule.",
  "keywords": [
    "JEE dropper test series schedule",
    "how many mocks per week JEE dropper",
    "weekly vs biweekly mocks JEE"
  ],
  "h1": "JEE Dropper Test Series Schedule: Weekly vs Biweekly Mocks (April to January)",
  "readTime": "3 min read",
  "quickSummary": "Taking too many mocks before finishing chapters hurts confidence, while waiting until December to take your first mock guarantees exam panic. Shift smoothly from biweekly part-tests to 2–3 full mocks per week.",
  "sections": [
    {
      "heading": "1. Phase-by-Phase Mock Frequency for JEE Droppers",
      "paragraphs": [
        "During syllabus building (May–October), one well-analyzed test every 14 days (or a 1-hour chapter test weekly) keeps revision alive without derailing new chapters.",
        "Once November hits, switch into full 3-hour CBT mode and spend as much time analyzing each mock as taking it."
      ],
      "table": {
        "caption": "Optimal JEE Dropper Testing Calendar",
        "headers": [
          "Prep Phase",
          "Test Frequency",
          "Test Type & Analysis Rule"
        ],
        "rows": [
          [
            "May – August",
            "1 Test every 14 days",
            "Cumulative Part-Syllabus (3 hrs) + 2-hr error log"
          ],
          [
            "Sept – Nov 15",
            "1 Test every 7–10 days",
            "Large Block Tests (Class 11 + completed Class 12)"
          ],
          [
            "Nov 16 – Dec 20",
            "2 Tests per week",
            "Full-Syllabus NTA-pattern CBT Mocks"
          ],
          [
            "Dec 21 – Jan Exam",
            "3 Tests per week (alternate days)",
            "Previous Year Shift Papers (2023–2026) at 9 AM / 3 PM"
          ]
        ]
      },
      "mustRead": {
        "label": "Breaking Mock Score Plateaus",
        "href": "/jee-dropper-mock-score-stagnation-plateau-breaking"
      }
    },
    {
      "heading": "2. The 90-Minute Post-Mock Analysis Protocol",
      "paragraphs": [
        "Never start a second mock until you have categorized every unattempted and wrong question from the previous one into: (1) Concept Gap, (2) Formula Forgotten, (3) Silly/Calculation Slip, or (4) Time Pressure.",
        "Re-solve every wrong question on paper without looking at the solution first."
      ],
      "formulaBox": {
        "label": "Mock Improvement Rule",
        "formula": "3-Hr Mock + 90-Min Error Tagging + 2 Days Targeted Repair = +12 to +18 Marks Next Test",
        "example": "Two analyzed mocks per week beat five unanalyzed mocks."
      },
      "bullets": [
        {
          "lead": "Never Skip Tests Due to Low Prep",
          "text": "Giving a test at 70% prep exposes weak spots early; skipping builds test phobia."
        },
        {
          "lead": "Use Real PYQ Papers in December",
          "text": "Coaching tests can be weirdly unbalanced—mix official 2023–2026 JEE Main papers for accurate percentile calibration."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should a dropper buy 2 test series?",
      "answer": "One primary national test series (Allen/FIITJEE/MathonGo) plus official NTA previous year papers as timed mocks is more than enough."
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
