import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-wrong-question-bonus-marks-history-and-process",
  "breadcrumbLabel": "NEET Wrong Question & Bonus Marks",
  "examFocus": "NEET",
  "metaTitle": "NEET Wrong Questions & Bonus Marks",
  "metaDescription": "How NTA handles defective or dual-key NEET questions: past bonus-mark instances, dropped-question +4 rule, and why you shouldn't waste exam time on them.",
  "keywords": [
    "NEET wrong question bonus marks",
    "NTA dropped question rules NEET",
    "bonus marks in NEET history"
  ],
  "h1": "NEET Wrong Question & Bonus Marks: Past History & Official NTA Rules",
  "readTime": "3 min read",
  "quickSummary": "Almost every NEET UG cycle sees 1 or 2 disputed questions—from Physics atom/nucleus statements to old-vs-new NCERT Biology clashes—triggering bonus marks or dual-correct keys. Knowing NTA's exact rulebook stops you from losing 6 exam minutes arguing with a typo.",
  "sections": [
    {
      "heading": "1. Official NTA Bonus & Dual-Key Rules in NEET UG",
      "paragraphs": [
        "When NTA's Subject Expert Committee reviews Provisional Answer Key challenges, there are three possible outcomes—and only ONE awards +4 universally to non-attempters!",
        "Verify the exact clause in the 2027 NTA NEET Information Bulletin."
      ],
      "table": {
        "headers": [
          "NTA Expert Decision",
          "Who Receives +4 Marks?",
          "Example Trigger"
        ],
        "rows": [
          [
            "Question Dropped Completely",
            "ALL candidates (even if left blank!)",
            "All 4 options wrong or question stem mathematically broken"
          ],
          [
            "Two / Multiple Options Accepted",
            "ONLY candidates who bubbled any accepted option",
            "Old NCERT vs Rationalized NCERT phrasing conflict"
          ],
          [
            "Single Corrected Option",
            "ONLY candidates who marked that corrected key",
            "Original provisional key had a typo"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Controversial & Bonus Questions",
        "href": "/neet-dealing-with-controversial-questions-and-bonus"
      }
    },
    {
      "heading": "2. How to Handle a Suspected Wrong Question Inside the Exam Hall",
      "paragraphs": [
        "Never spend 5 minutes staring at an ambiguous question! Spend max 45 seconds checking if one option clearly matches current NCERT wording. If ALL 4 options look genuinely impossible, leave it blank (don't risk -1 if NTA picks a forced key!) and move immediately to easy +4s.",
        "After the exam, inspect the provisional key carefully during the 48-hour challenge window."
      ],
      "formulaBox": {
        "label": "Exam-Hall Ambiguity Protocol",
        "formula": "Max 45 Secs on Suspected Typo -> Pick Closest Current NCERT Key OR Leave Blank -> Move On!",
        "example": "Even if NTA later drops the question, every minute you wasted there cost you 2–3 solvable questions elsewhere."
      },
      "bullets": [
        {
          "lead": "Trust Current NCERT Over Coaching Notes",
          "text": "NTA's expert panel relies strictly on official latest NCERT textbooks."
        },
        {
          "lead": "Check Final Answer Key PDF",
          "text": "Always verify your score against NTA's revised Final Answer Key."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do all students get +4 bonus marks if a NEET question is dropped?",
      "answer": "Yes—when NTA drops a question completely due to fundamental error, +4 marks are awarded to all candidates irrespective of whether they attempted it."
    },
    {
      "question": "What if two options are marked correct in the final NEET answer key?",
      "answer": "Full +4 marks are awarded only to candidates who marked either of the two accepted options; candidates who left it blank do not get marks."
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
