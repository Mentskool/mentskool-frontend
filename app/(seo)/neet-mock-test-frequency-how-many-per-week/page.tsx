import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-mock-test-frequency-how-many-per-week",
  "breadcrumbLabel": "NEET Mock Test Frequency",
  "examFocus": "NEET",
  "metaTitle": "NEET Mock Test Frequency",
  "metaDescription": "Optimal NEET UG mock test frequency by preparation phase: part-syllabus cadence, full-mock ramp-up, and why 1 analyzed mock beats 4 unreviewed tests.",
  "keywords": [
    "NEET mock test frequency",
    "how many mock tests for NEET",
    "NEET test series schedule"
  ],
  "h1": "NEET Mock Test Frequency: How Many Tests Per Week (June to May)?",
  "readTime": "3 min read",
  "quickSummary": "Taking 7 mocks a week without analyzing your mistakes just cements bad habits faster. Follow this phase-by-phase NEET mock frequency schedule so every test actually raises your score.",
  "sections": [
    {
      "heading": "1. Phase-by-Phase Mock Test Cadence",
      "paragraphs": [
        "Early in the year, focus on building syllabus mastery and taking bi-weekly part-syllabus tests. Full-syllabus weekly mocks should ramp up once 70%+ syllabus is done.",
        "Always schedule at least 90 minutes of Mistake Notebook analysis for every 180-minute mock test."
      ],
      "table": {
        "headers": [
          "Prep Phase",
          "Mock Frequency",
          "Test Type",
          "Mandatory Post-Test Rule"
        ],
        "rows": [
          [
            "June – November",
            "1 test every 14 days",
            "Cumulative part-syllabus (30% old + 70% new)",
            "Fix weak chapter within 48 hrs"
          ],
          [
            "December – January",
            "1 test per week",
            "Part -> Half/Full syllabus transition",
            "Tag every wrong Q (Concept vs Silly)"
          ],
          [
            "February – March",
            "2 full mocks per week",
            "Full syllabus (2–5 PM OMR)",
            "Revise Error Log before next mock"
          ],
          [
            "April (Final Month)",
            "3 full mocks per week",
            "Full OMR + PYQ papers (stop 4 days pre-exam)",
            "Lock 180-min stamina & 2-round order"
          ]
        ]
      },
      "mustRead": {
        "label": "Mock Score Not Improving? Fix It",
        "href": "/neet-mock-test-score-not-improving-troubleshooting"
      }
    },
    {
      "heading": "2. The Golden 1:1 Mock-to-Analysis Rule",
      "paragraphs": [
        "A 3-hour mock test produces zero score gain if you close the booklet after checking the score. Real improvement happens when you re-solve wrong and skipped questions and log missing NCERT lines.",
        "Aim for 25 to 35 total full-syllabus mocks between January and May—quality analysis beats chasing 80 mindless tests."
      ],
      "formulaBox": {
        "label": "Total Full-Mock Target",
        "formula": "25–35 Full-Syllabus OMR Mocks (Jan–May) + 90-Min Error Audit Each = 650+ Readiness",
        "example": "Never take a new mock until you have analyzed 100% of the previous mock's mistakes."
      },
      "bullets": [
        {
          "lead": "Always 2:00 PM – 5:00 PM",
          "text": "Condition your biological clock to peak at exact NEET exam hours."
        },
        {
          "lead": "Use Physical OMR Sheets",
          "text": "Online clicking saves 12 minutes artificially—always practice on 180-bubble paper OMRs."
        },
        {
          "lead": "Track 5-Mock Moving Average",
          "text": "Judge progress by your 5-mock average, never one outlier paper."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many mock tests per week should I give in the last 2 months of NEET?",
      "answer": "Take 2 full mocks per week in March and 3 full mocks per week in April, stopping 4–5 days before the actual exam."
    },
    {
      "question": "Is 1 mock test a day good before NEET?",
      "answer": "Daily full mocks leave zero time for NCERT revision and mistake analysis, often causing burnout and stagnant scores."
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
