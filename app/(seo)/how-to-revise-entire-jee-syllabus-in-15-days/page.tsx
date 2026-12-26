import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-revise-entire-jee-syllabus-in-15-days",
  "breadcrumbLabel": "15-Day Final JEE Crunch Plan",
  "examFocus": "JEE",
  "metaTitle": "How to Revise the Entire JEE Syllabus in 15 Days",
  "metaDescription": "Only 15 days left for JEE Main? Follow this zero-panic 15-day final revision timetable covering NCERT Chemistry, Formula Cards, and Shift-Aligned Mocks.",
  "keywords": [
    "how to revise JEE syllabus in 15 days",
    "last 15 days JEE Main strategy",
    "15 day JEE revision plan",
    "what to study in last 15 days JEE"
  ],
  "h1": "How to Revise the Entire JEE Syllabus in 15 Days (Zero-Panic Plan)",
  "readTime": "3 min read",
  "quickSummary": "In the final 15 days before JEE Main, your goal is NOT learning tough new chapters—it is maximizing recall of everything you already studied and locking easy +4 marks in NCERT Chemistry, Modern Physics, and High-Yield Maths.",
  "sections": [
    {
      "heading": "The 15-Day Hour-by-Hour Priority Matrix",
      "paragraphs": [
        "Spend 60% of your final 15 days on Formula Recall, NCERT Inorganic/Organic, and Mistake-Notebook review."
      ],
      "table": {
        "caption": "15-Day Final Crunch Action Table",
        "headers": [
          "Days",
          "Primary Priority",
          "What to Strictly Avoid"
        ],
        "rows": [
          [
            "Days 1–5",
            "NCERT Chem (Bonding, Coord, d/f, GOC, Biomol) + Physics Formula Cards",
            "Starting tough unstudied chapters like Rotation/Ionic"
          ],
          [
            "Days 6–10",
            "3 Full Shift-Timed Mocks + Mistake Notebook Audits",
            "Comparing mock scores with friends online"
          ],
          [
            "Days 11–13",
            "High-ROI Maths (Vectors, 3D, Matrices, Stats, DI) + 2024–2026 PYQs",
            "Studying past midnight (protect 7.5 hrs sleep!)"
          ],
          [
            "Days 14–15",
            "Light formula & named-reaction glance; admit card prep",
            "Taking a stressful mock test on Day 14!"
          ]
        ]
      },
      "mustRead": {
        "label": "What to Do in Last 3 Days Before JEE Main",
        "href": "/what-to-do-in-last-3-days-before-jee-main"
      }
    },
    {
      "heading": "Shift-Clock Synchronization in the Final 10 Days",
      "paragraphs": [
        "Take your final 3–4 mocks strictly at your exact exam shift time (9 AM–12 PM or 3 PM–6 PM) so your brain peaks automatically at exam hour."
      ],
      "formulaBox": {
        "label": "Final 48-Hour Rule",
        "formula": "Zero Full Mocks in Last 48 Hours — Light Formula & NCERT Scan Only",
        "example": "Arriving mentally fresh on exam day easily saves 15–20 marks of silly calculation mistakes."
      },
      "bullets": [
        {
          "lead": "No New Coaching Tests on Day 14",
          "text": "A harsh coaching paper 24 hours before JEE only creates panic."
        },
        {
          "lead": "Pack Exam Kit Early",
          "text": "Admit card, original ID, 2 passport photos, transparent pen & water bottle ready the night before."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I finish a brand-new chapter in the last 15 days?",
      "answer": "Only tiny 2-hour chapters like Semiconductors, Units/Errors, or Biomolecules—skip giant chapters like Rotational Motion."
    },
    {
      "question": "How many mocks should I take in the last 15 days?",
      "answer": "3 to 4 well-spaced mocks (none in the final 48 hours before the exam)."
    },
    {
      "question": "What gives the fastest score boost in the last 15 days?",
      "answer": "Daily 1-hour NCERT Inorganic/Organic revision plus reviewing your Mistake Notebook."
    },
    {
      "question": "How can Mentskool help in the final 2 weeks?",
      "answer": "Mentskool IITian mentors give you a calm 15-day checklist and help tune your exam-hall question selection."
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
