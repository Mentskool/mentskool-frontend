import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-can-i-skip-one-session-and-write-only-april",
  "breadcrumbLabel": "Skipping JEE January Session: Safe or Risky?",
  "examFocus": "JEE",
  "metaTitle": "Can I Skip JEE Main January (Session 1) and Write Only April?",
  "metaDescription": "Yes you CAN legally skip January—but here is why skipping Session 1 is almost always a massive strategic mistake even if your syllabus is incomplete.",
  "keywords": [
    "skip JEE Main January write only April",
    "is January attempt compulsory JEE Main",
    "can I give only Session 2 JEE Main"
  ],
  "h1": "Can I Skip JEE Main January (Session 1) and Write Only April? (Honest Verdict)",
  "readTime": "3 min read",
  "quickSummary": "Legally, NTA does NOT force you to write both sessions—you can skip January and appear solely in April (Session 2). However, skipping January voluntarily throws away your best statistical shot at 99 percentile and turns April into a high-pressure do-or-die gamble.",
  "sections": [
    {
      "heading": "4 Reasons You Should NEVER Skip January (Even at 65% Syllabus)",
      "paragraphs": [
        "Even if 30% of your syllabus is unfinished in January, writing Session 1 gives zero downside and three massive advantages."
      ],
      "table": {
        "caption": "Writing Both Sessions vs Writing Only April",
        "headers": [
          "Factor",
          "Write Jan + Apr (Smart)",
          "Skip Jan, Write Only Apr (Risky)"
        ],
        "rows": [
          [
            "99 %ile Marks Threshold",
            "Jan needs ~15–25 FEWER marks for 99%ile!",
            "April competition is sharper & cutoffs higher"
          ],
          [
            "Exam-Hall Temperament",
            "Jan removes CBT lab anxiety before April",
            "First real NTA exam pressure hits in April do-or-die"
          ],
          [
            "Board & JEE Adv Window",
            "Good Jan score frees Feb–May for Boards + Adv",
            "Late April result leaves just weeks for Advanced"
          ],
          [
            "Attempt Limit Impact",
            "Zero extra penalty (counts as same 1 year!)",
            "Wastes half your year's free opportunity"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Session 1 vs Session 2 Strategy",
        "href": "/jee-main-session-1-vs-session-2-which-to-prioritize"
      }
    },
    {
      "heading": "What to Do If You Only Have 60% Syllabus Ready in January",
      "paragraphs": [
        "Focus ruthlessly on mastering your completed 60% cleanly with 2021–2026 PYQs—60% accuracy in January easily hits 94–96+ percentile! Use that real NTA scorecard to diagnose weak subjects and push to 99+ in April."
      ],
      "formulaBox": {
        "label": "Zero-Downside Rule",
        "formula": "Best of Two Sessions Counts -> Even a Bad January Score Disappears If April Improves!",
        "example": "There is literally zero penalty on your final rank for writing Session 1."
      },
      "bullets": [
        {
          "lead": "Register for Both Early",
          "text": "You can apply for Session 1 and Session 2 together or separately when windows open."
        },
        {
          "lead": "Treat Jan Like Final Exam",
          "text": "Never walk into January casually—give it your full focus."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is it mandatory to appear in JEE Main Session 1 (January)?",
      "answer": "No—Session 1 is optional; you can appear solely in Session 2 (April). However, writing both is strongly recommended because NTA takes your higher score with zero penalty."
    },
    {
      "question": "Does skipping January save one of my 3 JEE Main attempts?",
      "answer": "No—JEE Main eligibility is counted by 3 consecutive calendar years from passing Class 12, not by individual sessions."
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
