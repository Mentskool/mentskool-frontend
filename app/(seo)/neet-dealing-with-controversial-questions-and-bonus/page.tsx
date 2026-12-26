import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dealing-with-controversial-questions-and-bonus",
  "breadcrumbLabel": "NEET Controversial & Bonus Questions",
  "examFocus": "NEET",
  "metaTitle": "NEET Controversial Questions & Bonus Marks",
  "metaDescription": "Learn how NTA awards bonus marks or multiple correct options for controversial NEET questions, and what to do if you spot one in the exam hall.",
  "keywords": [
    "NEET bonus marks rules",
    "controversial questions NEET NTA",
    "NTA multiple correct option NEET"
  ],
  "h1": "NEET Controversial Questions & Bonus Marks: How NTA Handles Ambiguities",
  "readTime": "3 min read",
  "quickSummary": "Almost every NEET paper has 1 or 2 ambiguous Physics statements or old-vs-new NCERT Biology clashes. Knowing NTA's official evaluation rules keeps you calm during the exam and ensures you don't waste 6 minutes arguing with the booklet.",
  "sections": [
    {
      "heading": "1. NTA Official Rules for Dropped & Dual-Key Questions",
      "paragraphs": [
        "Never waste 5 minutes inside the exam hall debating whether NTA made a typo—pick the closest official NCERT answer (or skip if completely broken) and keep moving.",
        "Understanding how NTA treats dropped vs dual-correct questions removes post-exam confusion."
      ],
      "table": {
        "headers": [
          "NTA Resolution Type",
          "Who Gets +4 Marks?",
          "Example Scenario"
        ],
        "rows": [
          [
            "Question Dropped Completely",
            "ALL candidates (attempted or not)",
            "All 4 options mathematically wrong or typo breaks stem"
          ],
          [
            "Two Options Marked Correct",
            "Only candidates who marked either valid option",
            "Old NCERT vs New NCERT data mismatch"
          ],
          [
            "Single Official NCERT Key Retained",
            "Only candidates matching new/standard NCERT line",
            "Coaching module definition vs exact NCERT wording"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Answer Key Challenge Guide",
        "href": "/neet-answer-key-challenge-process-and-fee-2027"
      }
    },
    {
      "heading": "2. How to Choose Between Old NCERT and New NCERT During Conflicts",
      "paragraphs": [
        "Whenever a Biology or Chemistry question has a subtle wording clash between coaching material and NCERT, ALWAYS trust exact current NCERT textbook phrasing—NTA's subject expert committee defends keys using NCERT.",
        "Mark any doubtful question on your paper booklet neatly so you can verify it against the provisional answer key immediately after release."
      ],
      "formulaBox": {
        "label": "Exam-Hall Ambiguity Rule",
        "formula": "Max 60 Seconds on Any Ambiguous Q -> Pick Closest NCERT Fact or Skip -> Move On!",
        "example": "Even if a question becomes a bonus later, spending 6 minutes on it steals +16 marks from solvable Physics numericals."
      },
      "bullets": [
        {
          "lead": "Follow Latest NCERT",
          "text": "Keep a digital copy of the latest rationalized NCERT PDF to verify updated facts and diagrams."
        },
        {
          "lead": "Save Your Rough Booklet",
          "text": "Keep your Question Paper Booklet safely after the exam to verify provisional keys."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does everyone get bonus marks if a NEET question is dropped?",
      "answer": "Yes—under NTA's standard rule, if a question is dropped completely, all candidates receive +4 marks regardless of whether they attempted it."
    },
    {
      "question": "What happens if two options are declared correct in NEET?",
      "answer": "Full +4 marks are awarded only to candidates who bubbled either of the two accepted options."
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
