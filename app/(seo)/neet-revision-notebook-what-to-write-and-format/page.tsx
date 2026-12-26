import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-revision-notebook-what-to-write-and-format",
  "breadcrumbLabel": "NEET Revision Notebook Format",
  "examFocus": "NEET",
  "metaTitle": "NEET Revision Notebook",
  "metaDescription": "Stop rewriting entire textbooks: learn the exact 3-section Mistake & Volatile-Fact Revision Notebook format used by 650+ NEET scorers.",
  "keywords": [
    "NEET revision notebook format",
    "mistake notebook NEET",
    "what to write in revision notebook NEET"
  ],
  "h1": "NEET Revision Notebook: What to Write, Exact Format & 20-Minute Review",
  "readTime": "3 min read",
  "quickSummary": "Most students start a 'short notes' notebook and quit after 3 chapters because they end up rewriting 80% of the textbook. A true NEET Revision Notebook holds ONLY two things: formulas/volatile facts you forget, and mistakes you made in mocks.",
  "sections": [
    {
      "heading": "1. The 3-Section Format (150-Page Spiral Notebook)",
      "paragraphs": [
        "Divide one slim 150-page notebook into Biology, Chemistry, and Physics—keeping everything in ONE portable book you can revise completely in 3 hours before exam day.",
        "Write strictly in bullet triggers and arrows, never full sentences."
      ],
      "table": {
        "headers": [
          "Section (50 Pages Each)",
          "What Goes In (Strict Filter)",
          "What NEVER Goes In"
        ],
        "rows": [
          [
            "Biology (Mistakes & Traps)",
            "Missed NCERT lines, weird exceptions, statement traps",
            "Full definitions you already know well"
          ],
          [
            "Chemistry (Trends & Reagents)",
            "Name reaction reagents, Inorganic exceptions, Nernst/Kinetics formulas",
            "Long mechanism derivations"
          ],
          [
            "Physics (Formulas & Pitfalls)",
            "1-page chapter formulas, unit traps, sign conventions",
            "Full solved numerical paragraphs"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Mock Score Troubleshooting",
        "href": "/neet-mock-test-score-not-improving-troubleshooting"
      }
    },
    {
      "heading": "2. How to Use Your Revision Notebook Every Sunday",
      "paragraphs": [
        "Right after every mock test, add ONLY the 8–12 concepts or NCERT lines that cost you marks—tagging each with a small star.",
        "Every Saturday night (30 mins), read the last 15 pages before Sunday's mock—this stops you from repeating old mistakes."
      ],
      "formulaBox": {
        "label": "The 150-Page Portability Rule",
        "formula": "1 Slim Notebook Covering All 3 Subjects -> Full Exam Revision in 3 Hours",
        "example": "If your revision notebook grows thicker than 200 pages, you are writing too much obvious theory."
      },
      "bullets": [
        {
          "lead": "Date Your Mistake Entries",
          "text": "Seeing the same concept starred twice forces you to drill 20 extra PYQs on it immediately."
        },
        {
          "lead": "Leave 2 Blank Lines",
          "text": "Leave small margins so you can add related PYQ twists later."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should I write in my NEET mistake notebook?",
      "answer": "Write the exact one-line concept, NCERT trap, or formula mistake that caused each wrong/skipped mock question—plus the correct rule."
    },
    {
      "question": "Should I make separate short notes for every Biology chapter?",
      "answer": "No—annotate directly inside your NCERT Biology book, and reserve your Revision Notebook strictly for missed mock lines, exceptions, and Physics/Chem formulas."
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
