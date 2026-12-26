import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-deal-with-jee-syllabus-completion-anxiety",
  "breadcrumbLabel": "Syllabus Completion Anxiety",
  "examFocus": "JEE",
  "metaTitle": "How to Deal With JEE Syllabus Completion Anxiety",
  "metaDescription": "Panicking because your JEE syllabus isn't 100% complete? Learn why even Top 1,000 IITians rarely finish 100% of every chapter—and how to prioritize high-ROI topics calmly.",
  "keywords": [
    "how to deal with JEE syllabus anxiety",
    "JEE syllabus not complete panic",
    "how much syllabus needed for 99 percentile",
    "backlog anxiety JEE"
  ],
  "h1": "How to Deal With JEE Syllabus Completion Anxiety (The 80/20 Truth)",
  "readTime": "3 min read",
  "quickSummary": "Almost every JEE aspirant hits a moment of panic thinking: 'I still have 20 chapters left—my exam is ruined!' Here is the calming statistical reality: scoring 185/300 (99th percentile in JEE Main) or 180/360 (Top 1,500 in JEE Advanced) requires mastering roughly 70%–75% of the syllabus with high accuracy, NOT 100%.",
  "sections": [
    {
      "heading": "The 75%-Mastery vs 100%-Skimming Trap",
      "paragraphs": [
        "Covering 100% of chapters superficially (40% accuracy) yields far lower marks than mastering 75% of high-weightage chapters at 90% accuracy!"
      ],
      "table": {
        "caption": "Realistic Syllabus Coverage Needed by Percentile Target",
        "headers": [
          "JEE Main Target",
          "Approx Marks / 300",
          "Smart Syllabus Coverage Needed"
        ],
        "rows": [
          [
            "95+ Percentile",
            "120 – 135 Marks",
            "55%–60% high-ROI syllabus + NCERT Chem"
          ],
          [
            "98+ Percentile",
            "155 – 175 Marks",
            "70%–75% syllabus with < 6 negative marks"
          ],
          [
            "99.3+ Percentile",
            "190 – 215 Marks",
            "80%–85% syllabus + strong PYQ speed"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Maths Chapter-Wise Weightage (2025–2027)",
        "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027"
      }
    },
    {
      "heading": "The Triage Method for Pending Chapters",
      "paragraphs": [
        "Sort all pending chapters into three buckets: High-ROI Easy (do first!), High-ROI Tough (do selectively), and Low-ROI Tough (skip or learn basic formula only!)."
      ],
      "formulaBox": {
        "label": "Triage Priority Rule",
        "formula": "1. Modern Physics / Chem Bonding / Vectors  →  2. Electrodynamics / Calculus  →  3. Low-ROI Edge Topics",
        "example": "Locking 10 high-ROI chapters cleanly beats panicking over 30 unfinished ones."
      },
      "bullets": [
        {
          "lead": "Stop Counting Total Chapters",
          "text": "Focus strictly on the next 3 chapters on this week's target list."
        },
        {
          "lead": "Use NCERT for Quick Chem Wins",
          "text": "Even partial Organic/Inorganic NCERT reading salvages direct +4 questions."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do I need 100% syllabus completion to get 99 percentile in JEE Main?",
      "answer": "No! Mastering 75%–80% of the syllabus (prioritizing high-weightage chapters) with 90% accuracy comfortably delivers 99+ percentile."
    },
    {
      "question": "What should I do with tough unfinished Class 11 chapters 2 months before JEE?",
      "answer": "Learn only their basic formulas and easiest 1-line PYQ models, while spending 80% of your time perfecting your strong and medium chapters."
    },
    {
      "question": "How do I stop panicking when friends say they finished everything?",
      "answer": "Remember that 'finishing' lectures is very different from solving PYQs accurately—focus strictly on your own weekly mock growth."
    },
    {
      "question": "How can Mentskool help me clear backlogs calmly?",
      "answer": "Mentskool IITian mentors triage your remaining syllabus 1-on-1 so you target maximum marks per study hour."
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
