import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-topper-mistakes-they-made-and-how-they-recovered",
  "breadcrumbLabel": "NEET Topper Mistakes & Fixes",
  "examFocus": "NEET",
  "metaTitle": "NEET Topper Mistakes They Made (And How They Recovered to",
  "metaDescription": "Real confessions of mistakes even 670+ NEET toppers made mid-year—over-collecting books, ignoring Physics, passive reading—and how they fixed them in time.",
  "keywords": [
    "NEET topper mistakes",
    "mistakes to avoid in NEET",
    "how toppers recovered low mock scores"
  ],
  "h1": "NEET Topper Mistakes They Made (And How They Recovered to 670+)",
  "readTime": "3 min read",
  "quickSummary": "Even students who finish with 670+ in NEET made major mistakes in August or November—the difference is they caught and fixed those traps 3 to 5 months before May instead of repeating them until exam day.",
  "sections": [
    {
      "heading": "1. Six Common Mid-Year Mistakes Toppers Fixed Early",
      "paragraphs": [
        "If you recognize yourself in two or three rows below, take heart—fixing them right now puts you straight back on track for 650+.",
        "Notice how almost every recovery started with simplifying resources and tracking errors."
      ],
      "table": {
        "headers": [
          "Early Topper Mistake",
          "Score Damage Caused",
          "Mid-Year Recovery Move"
        ],
        "rows": [
          [
            "Chasing giant Biology modules over NCERT",
            "Biology stuck at 290–305",
            "Dropped modules; read pure NCERT 6 more times"
          ],
          [
            "Avoiding tough Physics chapters completely",
            "Physics stuck under 100",
            "Solved 45 daily PYQs + 1-page formula sheets"
          ],
          [
            "Skipping mock analysis when score was low",
            "Repeated same -25 negative traps",
            "Started 90-min Sunday Mistake Notebook audit"
          ],
          [
            "Studying 14 hrs with 5 hrs sleep",
            "Severe December burnout crash",
            "Locked 7.5 hrs sleep + 20-min evening walk"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Mock Score Troubleshooting",
        "href": "/neet-mock-test-score-not-improving-troubleshooting"
      }
    },
    {
      "heading": "2. The 30-Day Course-Correction Mindset",
      "paragraphs": [
        "Never sink into 'I already wasted 4 months, this year is over.' Even 120–150 focused days after fixing bad study habits is enough to jump +150 marks.",
        "Get an honest external audit from an AIIMS/GMC mentor (/book-call) if you feel stuck in one of these loops."
      ],
      "formulaBox": {
        "label": "The Course-Correction Rule",
        "formula": "Spot Bad Habit Early -> Cut Complexity by 50% -> Track Next 4 Mocks",
        "example": "Toppers aren't mistake-free; they just fix their mistakes 4x faster."
      },
      "bullets": [
        {
          "lead": "Audit Your Last 2 Weeks",
          "text": "Ask: 'Did 70% of my time go to active solving & NCERT, or passive videos?'"
        },
        {
          "lead": "Stop Hiding Low Mocks",
          "text": "Facing a 480 mock honestly is the first step to turning it into 640."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do NEET toppers also score low in mock tests sometimes?",
      "answer": "Yes—many eventual 670+ scorers scored 480–540 in early part-syllabus mocks before fixing their NCERT recall and negative-marking habits."
    },
    {
      "question": "What is the #1 mistake NEET aspirants regret most?",
      "answer": "Neglecting pure NCERT Biology & Inorganic lines while chasing bulky out-of-syllabus coaching reference books."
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
