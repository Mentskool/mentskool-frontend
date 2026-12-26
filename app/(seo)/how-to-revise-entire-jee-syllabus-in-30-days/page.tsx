import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-revise-entire-jee-syllabus-in-30-days",
  "breadcrumbLabel": "30-Day Full JEE Revision Plan",
  "examFocus": "JEE",
  "metaTitle": "How to Revise the Entire JEE Syllabus in 30 Days",
  "metaDescription": "Complete 30-day JEE Main & Advanced full-syllabus revision timetable. Learn how to cycle Physics, Chemistry & Maths every 3 days with formula sheets and timed mocks.",
  "keywords": [
    "how to revise entire JEE syllabus in 30 days",
    "30 day JEE revision timetable",
    "last month JEE Main revision plan",
    "how to revise PCM in 1 month"
  ],
  "h1": "How to Revise the Entire JEE Syllabus in 30 Days (Structured Plan)",
  "readTime": "3 min read",
  "quickSummary": "Revising 90 chapters of Physics, Chemistry, and Maths in 30 days fails if you spend 10 days on Physics alone—by Day 25 you forget Day 1! Use the 3-Cycle Rolling Rotation: cover high-yield concepts in Days 1–15, timed PYQ sprints in Days 16–25, and pure formula + NCERT consolidation in Days 26–30.",
  "sections": [
    {
      "heading": "The 30-Day 3-Cycle Rolling Revision Schedule",
      "paragraphs": [
        "Study all three subjects (P, C, M) every single day so zero subject goes cold for more than 24 hours."
      ],
      "table": {
        "caption": "30-Day JEE Full-Syllabus Revision Blueprint",
        "headers": [
          "Days",
          "Focus",
          "Daily Subject Split",
          "Mock Frequency"
        ],
        "rows": [
          [
            "Days 1–15",
            "Cycle 1: Core Formulas + Top 35 High-ROI Chapters",
            "3.5h Phys + 3.5h Chem + 3.5h Maths",
            "2 Mocks / Week"
          ],
          [
            "Days 16–25",
            "Cycle 2: Weak-Area Patching + 2023–2026 Shift PYQs",
            "3h Mock/Audit + 6h Targeted PYQs",
            "3 Mocks / Week"
          ],
          [
            "Days 26–30",
            "Cycle 3: NCERT Inorganic/Organic + Error Log Only",
            "Light 6–7h Recall (Zero new topics)",
            "1 Final Dress Rehearsal"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Revise Entire JEE Syllabus in 15 Days",
        "href": "/how-to-revise-entire-jee-syllabus-in-15-days"
      }
    },
    {
      "heading": "Don't Re-Read Full Notebooks — Use Reverse-Revision!",
      "paragraphs": [
        "Instead of reading 200 pages of notes passively, take a 20-question chapter PYQ quiz FIRST—and revise ONLY the sub-topics where you got questions wrong!"
      ],
      "formulaBox": {
        "label": "Reverse-Revision Rule",
        "formula": "Test First (20 Mins) → Identify Gaps → Revise ONLY Weak Pages (25 Mins)",
        "example": "Reverse-revision cuts revision time in half while doubling actual exam recall."
      },
      "bullets": [
        {
          "lead": "Protect Morning Chemistry Recall",
          "text": "Spend 45 minutes every morning reviewing Inorganic trends and Organic named reactions."
        },
        {
          "lead": "Lock Formula Sheets",
          "text": "Keep a single slim notebook for Physics & Maths formulas you keep forgetting."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I study 1 subject per day or all 3 subjects in the last 30 days?",
      "answer": "Always study all 3 subjects (Physics, Chemistry, Maths) daily so your exam-hall brain switches smoothly across PCM."
    },
    {
      "question": "What is Reverse-Revision?",
      "answer": "Solving 20–25 mixed PYQs of a chapter first to expose exact weak spots, then revising only those weak spots instead of re-reading everything."
    },
    {
      "question": "Should I start a brand-new reference book in the last 30 days?",
      "answer": "Never! Stick strictly to your short notes, NCERT, and 2021–2026 official PYQs."
    },
    {
      "question": "How can Mentskool help in my final 30 days?",
      "answer": "Mentskool IITian mentors audit your weekly mocks 1-on-1 and keep your 30-day revision targets razor-sharp."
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
  ],
  "officialResources": [
    {
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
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
