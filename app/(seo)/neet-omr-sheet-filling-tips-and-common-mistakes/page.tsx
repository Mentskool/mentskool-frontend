import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-omr-sheet-filling-tips-and-common-mistakes",
  "breadcrumbLabel": "NEET OMR Filling Tips",
  "examFocus": "NEET",
  "metaTitle": "NEET OMR Sheet Filling Tips & Common Bubbling Mistakes to",
  "metaDescription": "Prevent catastrophic OMR shifting errors and Roll Number mistakes in NEET UG using the 10-question batch bubbling method.",
  "keywords": [
    "NEET OMR sheet tips",
    "OMR bubbling mistakes NEET",
    "how to fill OMR sheet fast"
  ],
  "h1": "NEET OMR Sheet Filling Tips & Common Bubbling Mistakes to Avoid",
  "readTime": "3 min read",
  "quickSummary": "Every year, thousands of well-prepared NEET aspirants lose 20 to 80 marks not from lack of knowledge, but from a single row-shift on the OMR sheet or rushing 60 bubbles in the final 4 minutes.",
  "sections": [
    {
      "heading": "1. Five Costly OMR Mistakes & Exact Prevention",
      "paragraphs": [
        "Never wait until the last 10 minutes to bubble all 180 questions—invigilator announcements and clock panic trigger fatal row-shift errors.",
        "Equally, bubbling after every single question breaks reading flow; the sweet spot is bubbling after every 10 to 15 questions (or 1 double-page spread)."
      ],
      "table": {
        "headers": [
          "OMR Mistake",
          "Consequence",
          "Exact Safe Habit"
        ],
        "rows": [
          [
            "Bubbling all 180 at the end",
            "Panic + 5–15 questions left unbubbled",
            "Bubble in batches of 10–15 questions (every spread)"
          ],
          [
            "Single-row shift error",
            "10+ consecutive answers marked wrong",
            "Say 'Q42-B' softly in mind & check Q number every 5th row"
          ],
          [
            "Roll No / Test Booklet Code error",
            "Delayed evaluation or paper risk",
            "Verify each digit column twice BEFORE touching Q1"
          ],
          [
            "Half-filled / double bubbles",
            "Optical scanner marks 0 or -1",
            "Fill edge-to-edge firmly; never use whitener/blade"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Time Management (180 Mins)",
        "href": "/neet-time-management-180-questions-in-200-minutes"
      }
    },
    {
      "heading": "2. How to Shave 6 Minutes Off Total Bubbling Time",
      "paragraphs": [
        "Use the circular outer-rim-first stroke: trace the inner border of the circle once and fill the center in one stroke—takes ~1.8 seconds per bubble cleanly.",
        "Practice at least 15 full-length mocks on physical 180-question OMR sheets with a black/blue ballpoint pen before May."
      ],
      "formulaBox": {
        "label": "Safe OMR Batch Rule",
        "formula": "Solve 10–15 Questions -> Verify Q# -> Bubble Batch -> Repeat",
        "example": "Even if an error occurs, a 10-question batch catches any misalignment within 3 minutes instead of ruining 50 answers."
      },
      "bullets": [
        {
          "lead": "Check Test Booklet Code",
          "text": "Ensure your OMR sheet code matches your Question Paper Booklet code before starting."
        },
        {
          "lead": "Never Scratch or Use Whitener",
          "text": "Scratching tears the OMR paper and breaks optical scanning."
        },
        {
          "lead": "Dot Method Warning",
          "text": "Avoid tiny pencil dots if banned—mark small ticks lightly on the question paper, then bubble cleanly."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the best time to fill the NEET OMR sheet?",
      "answer": "Fill the OMR in batches of 10 to 15 questions (after finishing each facing spread or subsection) rather than waiting until the last 10 minutes."
    },
    {
      "question": "Can I use whitener on a NEET OMR sheet?",
      "answer": "No. Whitener, erasers, and blades are strictly prohibited and can damage optical scanner reading."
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
