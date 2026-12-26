import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-paper-pattern-marking-scheme-2027",
  "breadcrumbLabel": "JEE Advanced Paper Pattern 2027",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Paper Pattern & Marking Scheme 2027",
  "metaDescription": "Master JEE Advanced's dynamic marking scheme: Single Choice, Multiple Correct (partial marking!), Numerical/Integer, Match-the-Column, and subject cutoffs.",
  "keywords": [
    "JEE Advanced paper pattern 2027",
    "JEE Advanced marking scheme partial marking",
    "JEE Advanced subject cutoff"
  ],
  "h1": "JEE Advanced Paper Pattern & Marking Scheme 2027: Paper 1 + Paper 2 Rules",
  "readTime": "3 min read",
  "quickSummary": "Unlike JEE Main's fixed pattern, JEE Advanced never reveals its exact question count or marking scheme until you sit at the screen at 9:00 AM! However, Paper 1 and Paper 2 consistently test four core question formats—and reading the screen instructions for 90 seconds saves 15+ negative marks.",
  "sections": [
    {
      "heading": "JEE Advanced Core Question Types & Partial Marking Logic",
      "paragraphs": [
        "Both Paper 1 (9 AM–12 PM) and Paper 2 (2:30 PM–5:30 PM) are compulsory—skipping Paper 2 disqualifies your rank completely!"
      ],
      "table": {
        "caption": "Typical JEE Advanced Question Formats & Risk Profile",
        "headers": [
          "Question Type",
          "Typical Marking Scheme",
          "Smart Exam Strategy"
        ],
        "rows": [
          [
            "Single Correct MCQ",
            "+3 / -1 (Zero or -1)",
            "Solve cleanly; eliminate carefully"
          ],
          [
            "One-or-More-Than-One (Multiple Correct)",
            "+4 Full | +3/+2/+1 Partial | -2 Wrong!",
            "HUGE TRAP: Only mark 100%-sure options! Partial +2 beats risking -2"
          ],
          [
            "Non-Negative Integer / Numerical",
            "+3 or +4 | Usually 0 Negative!",
            "Verify rounding (2 decimal places!) & attempt ALL zero-negative items"
          ],
          [
            "Matrix Match / Paragraph",
            "+3 / -1 (varies by year)",
            "Read instructions carefully before answering"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Paper 1 vs Paper 2 Timing",
        "href": "/jee-advanced-time-management-paper-1-vs-paper-2"
      }
    },
    {
      "heading": "Understanding Aggregate Cutoff vs Subject-Wise Minimum Cutoffs",
      "paragraphs": [
        "To enter the Common Rank List (CRL), you must clear BOTH the aggregate cutoff (~25–30% in Open, varies by difficulty) AND the individual subject cutoff in EACH of Physics, Chemistry, and Maths (~7–10% per subject)! Failing Maths subject cutoff by 1 mark voids a 180/360 total score."
      ],
      "formulaBox": {
        "label": "Multiple-Correct Partial Rule",
        "formula": "If Sure of 2 Out of 3 Correct Options -> Take Safe +2 Partial Marks (Avoid Blind 3rd Option -2!)",
        "example": "Never gamble on a doubtful 3rd checkbox when -2 erases an entire clean question."
      },
      "bullets": [
        {
          "lead": "Read Instructions 90 Seconds",
          "text": "Always check negative-marking rules at the start of every new section on exam screen."
        },
        {
          "lead": "Never Neglect Any 1 Subject",
          "text": "Keep all three PCM subjects comfortably above 30% so individual subject cutoffs never threaten you."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is there negative marking for Numerical Value questions in JEE Advanced?",
      "answer": "In most recent JEE Advanced papers, Numerical/Integer-type sections carry zero negative marking (+3/+4 for correct, 0 for wrong)—always verify the exact on-screen instructions on exam day."
    },
    {
      "question": "How does partial marking work in JEE Advanced Multiple Correct questions?",
      "answer": "If a question has 3 correct options and you mark 2 of them with zero wrong options, you earn +2 partial marks; marking even ONE incorrect option triggers -2 negative marks."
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
    },
    {
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
