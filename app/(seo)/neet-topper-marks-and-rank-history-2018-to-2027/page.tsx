import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-topper-marks-and-rank-history-2018-to-2027",
  "breadcrumbLabel": "NEET Topper Score History 2018–2027",
  "examFocus": "NEET",
  "metaTitle": "NEET Topper Marks & AIR-1 History (2018 to 2027)",
  "metaDescription": "Complete history of NEET UG AIR-1 topper scores from 2018 to 2026–2027—from 691/720 (2018) to 720/720 ties (2020–2024) and tougher 2025–2026 resets.",
  "keywords": [
    "NEET topper marks history 2018 to 2027",
    "NEET AIR 1 marks list",
    "NEET 720 out of 720 toppers"
  ],
  "h1": "NEET Topper Marks & AIR-1 History (2018 to 2027): Score Trends & Insights",
  "readTime": "3 min read",
  "quickSummary": "Tracing NEET UG AIR-1 scores from 2018 through 2026 reveals how NTA's NCERT-strict paper design evolved—peaking with 720/720 perfect scores between 2020 and 2024 before tougher conceptual Physics & Biology restored a realistic ~680–700+ ceiling in 2025 onward.",
  "sections": [
    {
      "heading": "1. Multi-Year NEET AIR-1 Topper Score Progression",
      "paragraphs": [
        "Notice how AIR-1 jumped from 691 in 2018 to 720/720 in 2020 when NCERT became 100% dominant, then pulled back when multi-concept Physics and denser statement Biology returned.",
        "Studying this history stops you from panicking if your paper feels tougher than 2024!"
      ],
      "table": {
        "headers": [
          "Year",
          "AIR-1 Score (/720)",
          "Paper Trend Summary"
        ],
        "rows": [
          [
            "2018",
            "691 / 720",
            "Pre-NTA CBSE final year; trickier Physics & out-of-NCERT edges"
          ],
          [
            "2019",
            "701 / 720",
            "First NTA year; sharp shift toward pure NCERT Biology"
          ],
          [
            "2020 – 2023",
            "720 / 720 (1–3 toppers/yr)",
            "Pure NCERT dominance; clean predictable Physics"
          ],
          [
            "2024",
            "720 / 720 (17+ post-recheck)",
            "Peak easy paper + high candidate surge"
          ],
          [
            "2025 – 2026",
            "~686 – 705 / 720 (Tougher Reset)",
            "Lengthier Physics & multi-statement Biology restored separation"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Marks vs Rank 2024–2026 Table",
        "href": "/neet-marks-vs-rank-table-2024-2025-2026-data"
      }
    },
    {
      "heading": "2. Two Practical Lessons for 2027 Aspirants From AIR-1 History",
      "paragraphs": [
        "Lesson 1: Expect conceptual multi-step Physics and denser NCERT Assertion-Reason Biology rather than easy 2024 repeats—prepare for a tough paper so an easy paper feels effortless!",
        "Lesson 2: Even AIR-1 aspirants don't use 10 reference books—nearly every topper credits 8x NCERT reading + error logs."
      ],
      "formulaBox": {
        "label": "2027 Prep Calibration",
        "formula": "Train for Tough Conceptual Physics + Tricky Statement Biology -> Peak Under Any Paper Difficulty!",
        "example": "Over-preparing for easy papers fails when a tough paper arrives; training for conceptual depth wins both."
      },
      "bullets": [
        {
          "lead": "Focus on Tie-Breaker Accuracy",
          "text": "High Biology accuracy breaks ties whenever multiple toppers land on identical scores."
        },
        {
          "lead": "Compare Marks vs Rank",
          "text": "See how AIR-1 to AIR-25,000 shifted across 2024–2026."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When was the first time someone scored 720/720 in NEET?",
      "answer": "NEET 2020 saw the first official 720/720 AIR-1 scores (Soyeb Aftab and Akanksha Singh)."
    },
    {
      "question": "Why did AIR-1 scores drop below 720 in 2025?",
      "answer": "NTA introduced noticeably tougher, lengthier Physics numericals and denser statement-based Biology questions, pulling top scores back below 720."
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
