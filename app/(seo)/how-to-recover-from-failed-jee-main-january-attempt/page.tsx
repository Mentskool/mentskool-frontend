import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-recover-from-failed-jee-main-january-attempt",
  "breadcrumbLabel": "Recover From Failed JEE January",
  "examFocus": "JEE",
  "metaTitle": "How to Recover From a Failed JEE Main January Attempt",
  "metaDescription": "Bombed JEE Main Session 1 (January)? Follow this step-by-step 60-day recovery roadmap to jump from 70–85%ile to 97–99+%ile in the April Session 2.",
  "keywords": [
    "recover from failed JEE Main January attempt",
    "improve JEE percentile January to April",
    "JEE Main Session 2 comeback plan",
    "how to bounce back after low JEE score"
  ],
  "h1": "How to Recover From a Failed JEE Main January Attempt (April Comeback Plan)",
  "readTime": "4 min read",
  "quickSummary": "A low score in JEE Main Session 1 (January) feels crushing—but nearly 40% of students who crack top NITs and IIITs make their biggest percentile jump between January and April. With 60–75 days left, stop trying to re-read all 90 chapters and switch to a surgical 80/20 high-weightage rescue plan.",
  "sections": [
    {
      "heading": "Diagnosing Why January Went Wrong (The 3 Score Buckets)",
      "paragraphs": [
        "Before opening a single textbook, categorize your January Response Sheet into one of three buckets so you fix the actual bottleneck."
      ],
      "table": {
        "caption": "January Score Bucket → Exact April Turnaround Strategy",
        "headers": [
          "January Percentile",
          "Primary Bottleneck",
          "April 60-Day Action Plan"
        ],
        "rows": [
          [
            "Below 75%ile (< 75 Marks)",
            "Incomplete high-weightage syllabus + weak NCERT Chem",
            "Lock 45 high-ROI chapters (Modern Physics, Coord, Vectors, Stats) + daily PYQs"
          ],
          [
            "75%ile – 92%ile (80–120 Marks)",
            "Heavy negative marking (-15 to -25) & slow Maths",
            "Weekly mock audits + strict 2.5-min skip rule + Chemistry 75+ target"
          ],
          [
            "92%ile – 97%ile (125–165 Marks)",
            "Exam-hall panic & missing 4–5 easy Physics/Chem Qs",
            "3 full mocks/week in exact shift slot + Mistake Notebook drills"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main April Last 45 Days Intensive Rescue Plan",
        "href": "/jee-main-april-last-45-days-intensive-rescue-plan"
      }
    },
    {
      "heading": "The 60-Day High-ROI Subject Split",
      "paragraphs": [
        "Put 45% of your energy into Chemistry and Modern/Electrodynamics Physics first—they deliver the fastest +50 mark jump in 60 days."
      ],
      "formulaBox": {
        "label": "April Target Formula",
        "formula": "Target +60 Marks = +25 in Chemistry + +20 in Physics + +15 in High-Yield Maths",
        "example": "You do NOT need 250/300 for a great NIT—jumping from 95 marks to 165 marks swings your percentile from ~88 to ~98.5!"
      },
      "bullets": [
        {
          "lead": "Audit January Response Sheet",
          "text": "Count how many marks you lost to silly slips vs genuinely unstudied chapters."
        },
        {
          "lead": "Drop Low-ROI Time Sinks",
          "text": "Pause brutal Rotational/Ionic edge cases if Modern Physics, Vectors, and Coordination aren't at 100% yet."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I jump from 80 percentile in January to 98+ percentile in April?",
      "answer": "Yes! With focused high-weightage PYQ drills and negative-mark elimination, +60 to +80 mark jumps between Session 1 and Session 2 happen every year."
    },
    {
      "question": "Should I still prepare for Class 12 Boards alongside April JEE?",
      "answer": "Yes—align your Board NCERT Chemistry and Physics chapters directly with JEE Main revision to save double effort."
    },
    {
      "question": "How many mocks should I take between January and April?",
      "answer": "Take 2 to 3 full 3-hour mocks per week once basic syllabus gaps are patched, always followed by a 2-hour error review."
    },
    {
      "question": "Should I take a drop year right after January?",
      "answer": "Never decide on a drop in February! Give 100% to April first—many students surprise themselves and avoid dropping altogether."
    },
    {
      "question": "How can Mentskool help me execute an April comeback?",
      "answer": "Mentskool IITian mentors audit your January Response Sheet 1-on-1 and build a custom 60-day recovery sheet."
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
