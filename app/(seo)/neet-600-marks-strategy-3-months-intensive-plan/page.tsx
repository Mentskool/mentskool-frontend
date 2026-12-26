import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-600-marks-strategy-3-months-intensive-plan",
  "breadcrumbLabel": "NEET 600+ 3-Month Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET 600+ Marks Strategy: 3-Month Intensive Action Plan",
  "metaDescription": "Crack 600+ in NEET UG in 90 days with the 80/20 chapter priority list, NCERT rapid loops, and strict mock-test error elimination.",
  "keywords": [
    "NEET 600 marks strategy",
    "3 month NEET plan",
    "90 days NEET strategy"
  ],
  "h1": "NEET 600+ Marks Strategy: 3-Month Intensive Action Plan",
  "readTime": "3 min read",
  "quickSummary": "With 90 days left, trying to master every low-yield subtopic will sink your score. Use this 3-month triage plan to lock 330+ in Biology, 145+ in Chemistry, and 130+ in Physics for 605+.",
  "sections": [
    {
      "heading": "1. 90-Day High-Yield Chapter Triage",
      "paragraphs": [
        "In the final 3 months, 65% of NEET questions come from roughly 40% of chapters—focus ruthlessly on Genetics, Human Physiology, Biotechnology, Ecology, Organic Name Reactions, and Modern Physics.",
        "Every single day must include 2 hours of Biology NCERT active recall, 2 hours of Chemistry, and 3 hours of Physics PYQ problem solving."
      ],
      "table": {
        "headers": [
          "30-Day Block",
          "Core Objective",
          "Mock Test Frequency",
          "Score Target"
        ],
        "rows": [
          [
            "Days 1–30",
            "Lock high-weightage Biology + Modern Phy + Organic",
            "1 full mock every Sunday",
            "480 -> 540"
          ],
          [
            "Days 31–60",
            "Finish medium-yield chapters + 2nd NCERT pass",
            "2 full mocks per week",
            "540 -> 585"
          ],
          [
            "Days 61–90",
            "Mistake Notebook + 3rd/4th NCERT pass + OMR drills",
            "3 full mocks per week",
            "585 -> 610+"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Last 15 Days Revision Checklist",
        "href": "/neet-last-15-days-revision-checklist-and-timetable"
      }
    },
    {
      "heading": "2. Eliminating Negative Marking in 90 Days",
      "paragraphs": [
        "Most students stuck at 510–540 actually know enough for 600+, but lose 40–55 marks in silly negative guesses and OMR bubbling errors.",
        "Adopt a strict 2-round paper attempt rule: attempt 100% sure questions first, and never guess blindly when 3 options remain."
      ],
      "formulaBox": {
        "label": "600+ Safe Target Formula",
        "formula": "Biology (330) + Chemistry (145) + Physics (130) = 605 / 720",
        "example": "Aim for 155–160 clean attempts with >= 94% accuracy rather than 180 reckless attempts."
      },
      "bullets": [
        {
          "lead": "PYQ First Rule",
          "text": "Solve 2016–2026 NEET PYQs twice for every high-weightage chapter before touching extra books."
        },
        {
          "lead": "Zero New Books",
          "text": "Do not buy any new reference book in the last 90 days."
        },
        {
          "lead": "Formula Wall",
          "text": "Revise your 10-page Physics + Physical Chemistry formula sheet every morning for 25 minutes."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I jump from 450 to 600+ in the last 3 months of NEET?",
      "answer": "Yes, by focusing on high-weightage chapters, memorizing NCERT Biology line-by-line, and cutting negative marks through mock-test error logs."
    },
    {
      "question": "How many mocks should I take in the last 3 months?",
      "answer": "Aim for 20 to 25 full-length OMR mocks across the 90 days, with deep post-test analysis after each."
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
