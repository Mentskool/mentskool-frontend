import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-revision-only-strategy-when-syllabus-done",
  "breadcrumbLabel": "JEE Post-Syllabus Revision Plan",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Revision-Only Strategy (When Your Syllabus Is",
  "metaDescription": "Already finished your JEE syllabus? Use this 3-cycle active revision, mixed-PYQ, and mock-test strategy to jump from 94 to 99+ percentile.",
  "keywords": [
    "JEE dropper revision only strategy",
    "after syllabus completion JEE plan",
    "how to revise full JEE syllabus"
  ],
  "h1": "JEE Dropper Revision-Only Strategy (When Your Syllabus Is 90–100% Done)",
  "readTime": "3 min read",
  "quickSummary": "Once your syllabus is done, re-reading passive notes is the worst use of your time. Shift 100% into active-recall sprints, mixed-chapter timed PYQ blocks, and 3-hour CBT mocks.",
  "sections": [
    {
      "heading": "1. The 3-Cycle Post-Syllabus Revision System",
      "paragraphs": [
        "Do not revise subject-by-subject for 20 days each—by the time you finish Maths, you will forget Chemistry. Rotate all three subjects every single day.",
        "Use short notes + Mistake Notebook for rapid 30-minute refreshes, then test yourself immediately with 25 mixed-topic PYQs."
      ],
      "table": {
        "caption": "Daily Routine When Syllabus Is Complete",
        "headers": [
          "Time Block",
          "Activity",
          "Purpose"
        ],
        "rows": [
          [
            "Morning (3 hrs)",
            "Full 3-hr CBT Mock OR 75 Mixed-Chapter PYQs",
            "Trains rapid context-switching across chapters"
          ],
          [
            "Afternoon (2.5 hrs)",
            "Deep Mock Analysis + Mistake Notebook Repair",
            "Closes exact recurring -1 leak patterns"
          ],
          [
            "Evening (3 hrs)",
            "Targeted Weak-Chapter Drill (2 chapters/day)",
            "Turns 40% accuracy chapters into 80%"
          ],
          [
            "Night (1 hr)",
            "NCERT Inorganic/Organic + Physics Formula Recall",
            "Keeps memory-heavy facts fresh daily"
          ]
        ]
      },
      "mustRead": {
        "label": "Breaking Mock Score Plateaus",
        "href": "/jee-dropper-mock-score-stagnation-plateau-breaking"
      }
    },
    {
      "heading": "2. Why Mixed-Chapter Practice Beats Single-Chapter Revision",
      "paragraphs": [
        "In a single-chapter sheet, your brain already knows which formula to use. In the real exam, you have 10 seconds to recognize whether a question is Work-Energy, Rotation, or Electrostatics.",
        "Mix 3–4 chapters together during evening drills so your pattern-recognition speed stays razor-sharp."
      ],
      "formulaBox": {
        "label": "Post-Syllabus Multiplier",
        "formula": "Active Blank-Page Recall (20%) + Mixed Timed PYQs (50%) + Full Mocks & Analysis (30%) = 99+%ile Execution",
        "example": "Re-solving your Mistake Notebook 3 times before January eliminates 70% of your repeat errors."
      },
      "bullets": [
        {
          "lead": "Lock 100% of High-Yield NCERT Chapters",
          "text": "Read d/f-block, Coordination, Biomolecules, and Practical Chemistry twice in the final 30 days."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many times should I revise the full JEE syllabus before Session 1?",
      "answer": "Aim for 2 structured active revisions (Cycle 1 in 25 days, Cycle 2 in 14 days) plus one rapid 4-day formula/NCERT sweep right before exam week."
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
