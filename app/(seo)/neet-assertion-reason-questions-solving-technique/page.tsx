import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-assertion-reason-questions-solving-technique",
  "breadcrumbLabel": "NEET Assertion-Reason Technique",
  "examFocus": "NEET",
  "metaTitle": "NEET Assertion-Reason & Statement Questions",
  "metaDescription": "Stop losing -1 marks on NTA NEET Assertion-Reason and Statement I/II questions using the independent truth + 'because' connector method.",
  "keywords": [
    "NEET assertion reason tricks",
    "statement 1 statement 2 NEET",
    "how to solve assertion reason"
  ],
  "h1": "NEET Assertion-Reason & Statement Questions: 4-Step Solving Technique",
  "readTime": "3 min read",
  "quickSummary": "NTA has sharply increased Assertion-Reason and Statement I / Statement II questions in NEET Biology and Chemistry. Use this strict 4-step verification protocol to hit 95%+ accuracy without second-guessing.",
  "sections": [
    {
      "heading": "1. The 4-Step Verification Protocol for NTA Questions",
      "paragraphs": [
        "Most students lose marks on Assertion-Reason questions because they read both statements together and let a true-sounding Reason trick them into assuming the Assertion is true, or vice versa.",
        "Treat Assertion (A) and Reason (R) as two completely separate True/False questions first—never check the explanation link until both are independently verified!"
      ],
      "table": {
        "headers": [
          "Step",
          "Action to Take",
          "Common Trap Avoided"
        ],
        "rows": [
          [
            "Step 1: Cover R, Read A",
            "Judge Assertion (A) alone as True or False",
            "Prevents R from biasing your judgement of A"
          ],
          [
            "Step 2: Cover A, Read R",
            "Judge Reason (R) alone against exact NCERT lines",
            "Catches subtle NCERT word swaps ('only', 'all', 'never')"
          ],
          [
            "Step 3: If either is False",
            "Mark option immediately (skip 'because' check)",
            "Saves 15–20 seconds per question"
          ],
          [
            "Step 4: Insert 'BECAUSE'",
            "Read 'A, because R' aloud mentally",
            "Distinguishes Option A (correct explanation) vs Option B"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. NCERT Trigger Words That Flip Statement Truth",
      "paragraphs": [
        "NTA creates false statements by changing a single NCERT qualifier: 'all' instead of 'most', 'always' instead of 'usually', or 'increase' instead of 'decrease'.",
        "In Assertion-Reason, if both statements are true NCERT facts from different paragraphs that do not explain cause-and-effect, the answer is 'Both A and R are true, but R is NOT the correct explanation of A'."
      ],
      "formulaBox": {
        "label": "The 'BECAUSE' Connector Test",
        "formula": "Read: [Assertion]  BECAUSE  [Reason]  ->  Does R explain WHY A happens?",
        "example": "A: 'C4 plants lack photorespiration.' R: 'RuBisCO is present in mesophyll cells.' Here R is FALSE (it is in bundle sheath), so stop at Step 2!"
      },
      "bullets": [
        {
          "lead": "Watch Extreme Words",
          "text": "Words like 'exclusively', 'only', 'never', and 'all' are red flags—verify them word-for-word against NCERT."
        },
        {
          "lead": "Statement I & II Format",
          "text": "Easier than A/R because you only test independent truth—no 'because' link required."
        },
        {
          "lead": "Practice 20 A/R Daily",
          "text": "Solve 20 NCERT-line Assertion-Reason questions daily from Plant Physiology and Genetics."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I distinguish Option A from Option B in Assertion-Reason?",
      "answer": "Insert the word 'because' between Assertion and Reason; only choose Option A if Reason directly states the scientific mechanism or cause behind Assertion."
    },
    {
      "question": "Why are NTA Statement I & II questions tricky?",
      "answer": "NTA often lifts exact NCERT sentences and flips a single qualifier word like 'always', 'only', or 'before' vs 'after'."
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
