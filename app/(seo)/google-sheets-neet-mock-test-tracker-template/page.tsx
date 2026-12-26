import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "google-sheets-neet-mock-test-tracker-template",
  "breadcrumbLabel": "Google Sheets NEET Mock Tracker",
  "examFocus": "NEET",
  "metaTitle": "Google Sheets NEET Mock Test Tracker",
  "metaDescription": "Build a clean Google Sheets NEET mock tracker in 5 minutes: Bio/Chem/Phy breakdown, wrong-answer count, negative-mark loss, and potential score.",
  "keywords": [
    "Google Sheets NEET mock tracker",
    "NEET mock test score tracker spreadsheet",
    "track negative marks NEET"
  ],
  "h1": "Google Sheets NEET Mock Test Tracker: Track Biology, Negative Marks & Potential",
  "readTime": "3 min read",
  "quickSummary": "In NEET UG, losing 32 marks to careless reading slips and wild guesses hides how close you really are to 650+. This clean 10-column Google Sheet separates content gaps from negative-marking leaks after every mock.",
  "sections": [
    {
      "heading": "1. Exact Columns & Formulas for Your NEET Mock Sheet",
      "paragraphs": [
        "Log every full-syllabus OMR mock within 2 hours of checking the answer key while mistakes are fresh.",
        "Watch your Wrong Count column shrink week by week from 25 down to <= 8."
      ],
      "table": {
        "headers": [
          "Column",
          "Sample Entry",
          "Formula / Purpose"
        ],
        "rows": [
          [
            "A–B: Date & Test Name",
            "2026-12-10 | Aakash FTS-3",
            "Chronological history"
          ],
          [
            "C–E: Bio / Chem / Phy",
            "325 | 148 | 132",
            "Tracks subject balance (target 340+ / 160+ / 150+)"
          ],
          [
            "F: Total (/720)",
            "=SUM(C2:E2) -> 605",
            "Plot Column F as a line chart!"
          ],
          [
            "G–H: Wrong Qs & Silly Marks Lost",
            "14 wrong | 25 silly marks",
            "Shows pure execution loss"
          ],
          [
            "I: Potential Score",
            "=F2 + H2 -> 630",
            "Proves true ceiling once silly slips are fixed!"
          ],
          [
            "J: Top 2 Fixes for Next Week",
            "'Revise Plant Growth PGR + Ray Optics signs'",
            "Actionable focus for Mon–Sat"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Mock Score Plateau Troubleshooting",
        "href": "/neet-mock-test-score-not-improving-troubleshooting"
      }
    },
    {
      "heading": "2. Why Tracking 'Wrong Count' Unlocks 650+ Faster Than Chasing Hard Physics",
      "paragraphs": [
        "Dropping total wrong answers from 20 to 8 adds +12 negative marks saved PLUS ~+36 potential correct swings—often lifting a 585 scorer straight to 635+ without learning brand-new tough chapters!",
        "Review Column J right before starting every Sunday mock."
      ],
      "formulaBox": {
        "label": "Target Error Ceiling",
        "formula": "Keep Total Wrong <= 8–10 Across All 180 Qs -> Almost Guarantees 640–665+ With Solid Prep",
        "example": "Use =AVERAGE(F2:F5) to track your 4-mock moving average instead of panicking over 1 hard test."
      },
      "bullets": [
        {
          "lead": "Also Log Time Finished",
          "text": "Note how many minutes Biology took (target <= 50 mins including OMR)."
        },
        {
          "lead": "Bring Sheet to Mentor Review",
          "text": "Share your mock trend sheet on a free 1:1 Mentskool call (/book-call) for fast diagnosis."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What columns should I track in a NEET mock test tracker?",
      "answer": "Track Bio/Chem/Phy scores, total /720, total wrong answers, marks lost to silly/reading mistakes, Potential Score, Biology completion time, and your top 2 weekly fixes."
    },
    {
      "question": "How do I calculate my Potential Score in NEET mocks?",
      "answer": "Add your actual score plus the marks lost to avoidable silly/misread errors (each silly flip from +4 to -1 costs 5 marks)."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET 650+ Marks Strategy",
      "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
    },
    {
      "label": "NCERT Line-by-Line Habit",
      "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
    },
    {
      "label": "Book Free 1:1 Mentor Call",
      "href": "/book-call"
    },
    {
      "label": "Join NEET Mentor Cohort",
      "href": "/mentors"
    }
  ],
  "officialResources": [
    {
      "label": "Download Free NEET Error Log Template (CSV)",
      "url": "/downloads/neet-error-log-template.csv",
      "note": "Track NCERT lines, statement traps, and OMR slips.",
      "download": true
    },
    {
      "label": "Download Free NEET Mock Test Tracker (CSV)",
      "url": "/downloads/neet-mock-test-tracker-template.csv",
      "note": "Track Bio/Chem/Physics scores, time split, and OMR errors.",
      "download": true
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
