import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-time-management-180-questions-in-200-minutes",
  "breadcrumbLabel": "NEET 180-Minute Time Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET Time Management: Solving 180 Questions in 180 Minutes",
  "metaDescription": "Updated NTA NEET UG time-management blueprint for 180 compulsory questions in 180 minutes (moving on from the older 200-min optional format).",
  "keywords": [
    "NEET time management 180 minutes",
    "180 questions in 180 minutes NEET",
    "NEET paper solving time split"
  ],
  "h1": "NEET Time Management: Solving 180 Questions in 180 Minutes (2027 Pattern)",
  "readTime": "3 min read",
  "quickSummary": "Important pattern note: NTA reverted NEET UG to 180 compulsory questions in 180 minutes (no Section B optional questions, down from the earlier 200-minute format). Here is the exact minute-by-minute split to finish with a 15-minute review buffer.",
  "sections": [
    {
      "heading": "1. Exact 180-Minute Subject & OMR Time Allocation",
      "paragraphs": [
        "With 180 questions in 180 minutes (1 minute per question average), you cannot afford 3-minute ego battles on single Physics numericals.",
        "The secret is finishing Biology in 45–50 minutes so you bank +40 extra minutes for Chemistry and Physics calculations."
      ],
      "table": {
        "headers": [
          "Subject / Phase",
          "Questions",
          "Target Time Window",
          "Per-Question Pace"
        ],
        "rows": [
          [
            "Round 1: Biology (Botany + Zoology)",
            "90 Qs",
            "45 – 50 mins (including OMR)",
            "~30–33 sec / question"
          ],
          [
            "Round 1: Chemistry",
            "45 Qs",
            "40 – 45 mins (including OMR)",
            "~55 sec / question"
          ],
          [
            "Round 1: Physics",
            "45 Qs",
            "65 – 70 mins (including OMR)",
            "~90 sec / question"
          ],
          [
            "Final Buffer & Marked Qs",
            "Review",
            "15 – 20 mins",
            "Revisit 8–12 skipped solvable Qs"
          ]
        ]
      },
      "mustRead": {
        "label": "Which Subject to Attempt First in NEET",
        "href": "/neet-which-subject-to-attempt-first-in-exam"
      }
    },
    {
      "heading": "2. The Two-Round Attempt System That Saves 40+ Marks",
      "paragraphs": [
        "In Round 1, if a Physics or Physical Chemistry question takes more than 90 seconds without clear progress, circle its number on the paper and move on immediately.",
        "You will almost always discover 10 easy questions waiting in the final 15 questions of Physics that slow solvers never even reach!"
      ],
      "formulaBox": {
        "label": "The 60-Second Ego Cap",
        "formula": "Bio > 40s? Flag & Move  |  Phy > 90s with no path? Circle & Move",
        "example": "Every question in NEET carries the exact same +4 marks—an easy Q178 is worth just as much as a brutal Q142."
      },
      "bullets": [
        {
          "lead": "Practice 180-Min Mocks Only",
          "text": "Ensure your test series uses the current 180-minute, 180-compulsory-question format—not outdated 200-min timers."
        },
        {
          "lead": "Include OMR in Subject Time",
          "text": "45–50 mins for Biology means 90 Bio questions read, solved, AND bubbled."
        },
        {
          "lead": "Protect the Final 15 Mins",
          "text": "Never let Round 1 Physics spill to 5:00 PM; keep 15 mins to double-check flagged easy numericals."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is NEET UG 180 minutes or 200 minutes now?",
      "answer": "NTA reverted NEET UG to the standard 180-minute (3-hour) format with 180 compulsory questions across Physics, Chemistry, and Biology (removing the COVID-era 200-minute Section B choice)."
    },
    {
      "question": "How fast should I finish NEET Biology?",
      "answer": "Aim to complete all 90 Biology questions—including OMR bubbling—within 45 to 50 minutes to leave ample time for Physics."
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
