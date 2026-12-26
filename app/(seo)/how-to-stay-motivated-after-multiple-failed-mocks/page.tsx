import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-stay-motivated-after-multiple-failed-mocks",
  "breadcrumbLabel": "Motivation After Failed Mocks",
  "examFocus": "JEE",
  "metaTitle": "How to Stay Motivated After Multiple Failed JEE Mock Tests",
  "metaDescription": "Scoring low in 3–4 consecutive JEE mock tests? Learn why mock stagnation happens and how a 30-minute error audit turns every failed mock into +15 real marks.",
  "keywords": [
    "stay motivated after failed JEE mocks",
    "JEE mock test score not improving",
    "low marks in JEE test series",
    "how to recover from bad mock test"
  ],
  "h1": "How to Stay Motivated After Multiple Failed JEE Mock Tests",
  "readTime": "3 min read",
  "quickSummary": "Nothing hurts morale like studying 10 hours a day and still scoring 90/300 in three consecutive mock tests. The problem is rarely a lack of effort—it is almost always taking mocks without fixing the exact 3 error leaks exposed by the previous paper.",
  "sections": [
    {
      "heading": "Why Mock Scores Plateau (And How to Break the Ceiling)",
      "paragraphs": [
        "Taking 10 mocks in a row without a deep error audit is like weighing yourself 10 times without changing your diet."
      ],
      "table": {
        "caption": "3-Bucket Mock Error Audit (Do This After Every Failed Mock)",
        "headers": [
          "Error Category",
          "Meaning",
          "Exact Fix Before Next Mock"
        ],
        "rows": [
          [
            "Bucket A: Silly / Careless (-1s)",
            "Knew concept, dropped sign or misread 'incorrect'",
            "Slow down reading by 5 sec; box rough-sheet steps"
          ],
          [
            "Bucket B: Forgotten Formula",
            "Studied chapter earlier, blanked on exam day",
            "Add formula to daily 15-min morning recall card"
          ],
          [
            "Bucket C: Unstudied / Tough Concept",
            "Never learned the topic properly",
            "Skip in exam Pass 1; patch 1–2 high-ROI topics before next test"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Analyze a JEE Mock Test Properly Step-by-Step",
        "href": "/how-to-analyze-jee-mock-test-properly-step-by-step"
      }
    },
    {
      "heading": "Why Coaching Test Series Often Score Lower Than Real JEE Main",
      "paragraphs": [
        "Many coaching institutes intentionally pack mocks with 30% extra-tough or out-of-syllabus questions. Always benchmark yourself using real 2023–2026 NTA shift papers as well!"
      ],
      "formulaBox": {
        "label": "Motivation Follows Action Rule",
        "formula": "Do NOT wait to 'feel motivated' before auditing your paper",
        "example": "Start a 20-minute easy PYQ drill on your favorite chapter—small wins rebuild confidence fast."
      },
      "bullets": [
        {
          "lead": "Count Potential Marks",
          "text": "Add your actual score + Bucket A + Bucket B marks—seeing you already know 150+ marks worth of syllabus restores belief instantly!"
        },
        {
          "lead": "Get a Senior's Eyes on Your Paper",
          "text": "An IITian mentor spots blind spots in 10 minutes that you miss for months."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why are my JEE mock scores stuck at 80–100 despite studying hard?",
      "answer": "Usually because you are repeating the same silly calculation errors, forgetting older formulas, or attempting tough questions in Pass 1 instead of locking easy marks."
    },
    {
      "question": "Should I stop taking mocks if my scores keep dropping?",
      "answer": "Pause mocks for 5 days ONLY to fix your top 3 recurring weak chapters and Mistake Notebook, then test on an official 2024–2026 PYQ paper."
    },
    {
      "question": "How many negative marks are acceptable in JEE Main?",
      "answer": "Aim for 4 or fewer wrong answers per paper (under -4 to -6 total penalty)."
    },
    {
      "question": "How can Mentskool help break a mock score plateau?",
      "answer": "Mentskool IITian mentors conduct 1-on-1 rough-sheet audits of your mocks to pinpoint and fix your exact score leaks."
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
