import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-mock-score-stagnation-plateau-breaking",
  "breadcrumbLabel": "Breaking JEE Mock Score Plateaus",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Mock Score Stagnation",
  "metaDescription": "Stuck at 120–150 marks across 5 JEE mocks despite studying 10 hours a day? Use this 4-bucket diagnostic fix to break the plateau.",
  "keywords": [
    "JEE mock score stagnation",
    "stuck at 130 marks JEE Main",
    "how to break mock test plateau JEE"
  ],
  "h1": "JEE Dropper Mock Score Stagnation: How to Break a 120–150 Mark Plateau Fast",
  "readTime": "3 min read",
  "quickSummary": "Hitting a wall at 120–150 marks means your study hours are going into chapters you already know, or you are losing 25+ marks to negative marking and poor question selection. Fix the exact leak in 14 days.",
  "sections": [
    {
      "heading": "1. The 4-Bucket Mock Plateau Diagnostic",
      "paragraphs": [
        "Take your last 3 mock tests together and add up every mark lost across these four buckets. Usually, one single bucket explains 70% of your stagnation.",
        "Stop studying blindly for 2 weeks and attack ONLY your #1 and #2 leak buckets."
      ],
      "table": {
        "caption": "Where 120–150 Mark Students Actually Lose +40 Marks",
        "headers": [
          "Leak Bucket",
          "How to Spot It",
          "14-Day Plateau Breaker"
        ],
        "rows": [
          [
            "Negative Marking (-15 to -25)",
            ">10 wrong answers per test",
            "Zero guessing; verify units & sign before clicking Save"
          ],
          [
            "Forgotten Formulas (-20)",
            "'I knew this chapter 2 months ago!'",
            "30 mins/day blank-page formula & NCERT recall"
          ],
          [
            "Time Trap Ego (-20)",
            "Spent 25 mins on 4 tough Maths Qs",
            "Strict 90-second skip rule in Round 1"
          ],
          [
            "Unattempted Easy Chapters (-25)",
            "Skipped Modern Phys/Biomolecules/Stats",
            "Knock out 4 high-yield easy chapters in 10 days"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Dropper Test Series Schedule",
        "href": "/jee-dropper-test-series-schedule-weekly-biweekly"
      }
    },
    {
      "heading": "2. The 'Zero-New-Chapter' 7-Day Plateau Reset",
      "paragraphs": [
        "If you are stuck for 4+ tests, pause new theory for 5 days. Re-solve every wrong and unattempted easy question from your last 3 mocks and revise your weak-formula cards.",
        "Students routinely jump +20 to +30 marks on their very next test using this single reset."
      ],
      "formulaBox": {
        "label": "Plateau Breaker Formula",
        "formula": "Cut Wrong Answers by 5 (+25) + Convert 4 Easy Skips (+16) = Instant +41 Mark Jump",
        "example": "You rarely need hard new chapters to break 150—you need cleaner execution on what you already know."
      },
      "bullets": [
        {
          "lead": "Get a Mentor Audit on 1 Mock Paper",
          "text": "An IITian senior spots time-allocation mistakes in 10 minutes that you miss for months."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why does my JEE mock score drop even when I study more?",
      "answer": "Usually because older chapters are decaying while you learn new ones, or fatigue is increasing careless -1 errors. Add a 2-hour Sunday cumulative revision block."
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
