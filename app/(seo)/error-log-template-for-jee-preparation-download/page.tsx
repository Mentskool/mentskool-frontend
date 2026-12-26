import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "error-log-template-for-jee-preparation-download",
  "breadcrumbLabel": "JEE Error Log System Guide",
  "examFocus": "JEE",
  "metaTitle": "Error Log Template for JEE Preparation",
  "metaDescription": "Learn how to structure an effective JEE Mistake Notebook (Error Log) across Physics, Chemistry & Maths so you never repeat the same -1 error twice.",
  "keywords": [
    "error log template for JEE preparation",
    "mistake notebook JEE format",
    "how to make error log JEE",
    "JEE negative marking reduction"
  ],
  "h1": "JEE Error Log Template: How to Build & Use a Mistake Notebook",
  "readTime": "3 min read",
  "quickSummary": "Every JEE aspirant makes mistakes—the difference between a 95 percentiler and a 99.5+ percentiler is whether they repeat the same mistake five times. A clean, 5-column Error Log turns every wrong mock question into permanent exam-day immunity.",
  "sections": [
    {
      "heading": "The 5-Column JEE Error Log Format",
      "paragraphs": [
        "Keep one thin physical notebook (or Notion/Excel sheet) divided into Physics, Chemistry, and Maths. Write only 1–2 crisp lines per mistake—never copy full solutions!"
      ],
      "table": {
        "caption": "5-Column JEE Mistake Notebook Template",
        "headers": [
          "Column",
          "What to Write",
          "Example Entry"
        ],
        "rows": [
          [
            "1. Chapter & Source",
            "Topic + Mock/PYQ tag",
            "Electrostatics • Mock #7 Q14"
          ],
          [
            "2. Mistake Type",
            "Silly / Formula / Concept / Misread",
            "Concept Trap"
          ],
          [
            "3. What Went Wrong",
            "1-line exact blunder",
            "Used PV^γ = const on a sudden pin-release insulated piston!"
          ],
          [
            "4. Correct Rule",
            "1-line exact fix",
            "Sudden release = Irreversible → use nCvΔT = -P_ext ΔV"
          ],
          [
            "5. Re-Solved Date",
            "Tick when re-solved cleanly",
            "✔ Re-solved 7 days later"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Analyze a JEE Mock Test Properly Step-by-Step",
        "href": "/how-to-analyze-jee-mock-test-properly-step-by-step"
      }
    },
    {
      "heading": "The Saturday 20-Minute Error-Log Ritual",
      "paragraphs": [
        "An Error Log is useless if you never read it! Spend 20 minutes every Saturday night reviewing the last 3 weeks of entries right before Sunday's mock test."
      ],
      "formulaBox": {
        "label": "Error-Log ROI Rule",
        "formula": "Re-solving 20 past mistakes beats solving 60 new random questions!",
        "example": "Your Error Log is custom-built around your exact personal blind spots."
      },
      "bullets": [
        {
          "lead": "Clip Screenshots or Note Q-Numbers",
          "text": "For lengthy geometry diagrams, note the test & question number instead of redrawing for 10 minutes."
        },
        {
          "lead": "Retire Mastered Entries",
          "text": "Cross out an entry after solving that exact model correctly twice in mocks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I copy the entire question into my JEE Error Log?",
      "answer": "No! That wastes hours. Write a 1-line summary of the trap and the exact fix (or paste a small printout)."
    },
    {
      "question": "When should I revise my Mistake Notebook?",
      "answer": "Every Saturday night for 20 minutes before your Sunday mock, and during the final 5 days before JEE."
    },
    {
      "question": "What types of mistakes belong in an Error Log?",
      "answer": "Repeated silly calculation slips, forgotten formulas, Chemistry exceptions, and misunderstood conceptual setups."
    },
    {
      "question": "How can Mentskool help build my Error Log?",
      "answer": "Mentskool IITian mentors review your weekly error log 1-on-1 to make sure recurring patterns vanish."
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
      "label": "Download Free JEE Error Log Template (CSV)",
      "url": "/downloads/jee-error-log-template.csv",
      "note": "Ready for Excel & Google Sheets — tracks error types and 7-day re-attempts.",
      "download": true
    },
    {
      "label": "Download Free JEE Mock Test Analysis Sheet (CSV)",
      "url": "/downloads/jee-mock-test-analysis-template.csv",
      "note": "Track subject accuracy, silly errors, and weekly revision targets.",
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
