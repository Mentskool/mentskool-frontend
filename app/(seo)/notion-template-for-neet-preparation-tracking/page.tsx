import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "notion-template-for-neet-preparation-tracking",
  "breadcrumbLabel": "Notion Tracker for NEET Prep",
  "examFocus": "NEET",
  "metaTitle": "Notion Template for NEET Preparation",
  "metaDescription": "Simple, zero-bloat Notion workspace for NEET 2027: track your 8x NCERT Biology read count, Physics/Chem PYQs, and weekly mock trends in 5 mins/day.",
  "keywords": [
    "Notion template for NEET preparation",
    "NEET syllabus tracker Notion",
    "NCERT revision tracker Notion"
  ],
  "h1": "Notion Template for NEET Preparation: NCERT Read Counter & Mock Tracker",
  "readTime": "3 min read",
  "quickSummary": "Because NEET requires 7 to 10 passes of NCERT Biology alongside Physics and Chemistry numericals, tracking which chapters sit at 'Read #7' vs 'Read #1' is crucial. Build this lightweight 3-table Notion system in 10 minutes without wasting hours on aesthetic dashboards.",
  "sections": [
    {
      "heading": "1. Minimalist 3-Table Notion System for NEET 2027",
      "paragraphs": [
        "Keep your Notion tracker clean and functional—spending 3 hours picking pastel icons is disguised procrastination.",
        "One Syllabus Database with an NCERT Read Counter solves 90% of revision blind spots."
      ],
      "table": {
        "headers": [
          "Notion Table",
          "Must-Have Columns",
          "Why It Boosts Score"
        ],
        "rows": [
          [
            "1. Active PCB Syllabus (~75–80 rows)",
            "Subject | Chapter | NCERT Reads (0–10) | PYQs Done | Exemplar | Last Revised | Status (Red/Yellow/Green)",
            "Instantly exposes neglected Bio chapters like Ecology/Plant Phys"
          ],
          [
            "2. Weekly Mock Log",
            "Date | Test Name | Bio (/360) | Chem (/180) | Phy (/180) | Total (/720) | Wrong Count | Top 2 Fixes",
            "Tracks negative-marking drop over time"
          ],
          [
            "3. Mistake Trigger List",
            "Subject | Concept / Missed NCERT Line | Review Status",
            "Quick pre-Sunday test scan"
          ]
        ]
      },
      "mustRead": {
        "label": "Google Sheets NEET Mock Tracker",
        "href": "/google-sheets-neet-mock-test-tracker-template"
      }
    },
    {
      "heading": "2. Weekly Sunday 5-Minute Filter Routine",
      "paragraphs": [
        "Every Sunday evening, sort your Syllabus table by 'NCERT Reads (Lowest First)' or 'Last Revised (Oldest First)'—those top 4 chapters become Monday–Wednesday's automatic revision targets!",
        "Pair Notion with physical OMR practice and paper NCERT annotation."
      ],
      "formulaBox": {
        "label": "The 5-Minute Tracker Rule",
        "formula": "Max 5 Mins Daily Updating Notion -> 99% Energy on NCERT & Timed MCQs",
        "example": "If you prefer spreadsheets over Notion, a 2-tab Google Sheet works identically."
      },
      "bullets": [
        {
          "lead": "Track NCERT Reads Honestly",
          "text": "Count a read ONLY when done actively with questions/recall—not passive skimming."
        },
        {
          "lead": "Keep Phone App Clean",
          "text": "Use Notion on desktop/tablet after study blocks rather than opening your phone mid-session."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should a NEET Notion tracker include?",
      "answer": "Include a master PCB syllabus table with an NCERT Read Counter (1–10), PYQ checkbox, Last Revised date, Red/Yellow/Green confidence tag, and a weekly mock-score log."
    },
    {
      "question": "Is Notion or paper better for tracking NEET revision?",
      "answer": "Both work well—Notion makes sorting oldest-revised chapters effortless, while a printed grid taped inside your NCERT front cover requires zero screen time."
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
