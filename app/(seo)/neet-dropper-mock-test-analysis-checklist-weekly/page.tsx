import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-mock-test-analysis-checklist-weekly",
  "breadcrumbLabel": "NEET Mock Analysis Checklist",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Weekly Mock Test Analysis Checklist",
  "metaDescription": "Giving NEET mocks without fixing your errors? Use this 6-step weekly OMR mock analysis checklist to eliminate NCERT slips and negative marks.",
  "keywords": [
    "NEET mock test analysis checklist",
    "how to analyze NEET mock test",
    "reduce negative marking NEET"
  ],
  "h1": "NEET Dropper Weekly Mock Test Analysis Checklist: Turn Every Test Into +15 Marks",
  "readTime": "3 min read",
  "quickSummary": "A 3-hour NEET mock test is wasted if you only check your score out of 720 and toss the paper away. Spend 75 minutes after every test tagging NCERT line misses, bubbling errors, and Physics formula gaps.",
  "sections": [
    {
      "heading": "1. The 6-Step Post-Mock Analysis Protocol",
      "paragraphs": [
        "Run this checklist the same evening while your memory of why you picked each option is still fresh.",
        "Highlight every missed Biology/Chemistry line directly inside your NCERT with a '[TEST]' tag in the margin."
      ],
      "table": {
        "caption": "NEET Weekly Mock Error Classification",
        "headers": [
          "Error Category",
          "Where It Happens",
          "Exact Fix Within 48 Hours"
        ],
        "rows": [
          [
            "1. NCERT Line Missed",
            "Bio / Inorganic statement trap",
            "Open NCERT, underline exact sentence + write '[TEST]'"
          ],
          [
            "2. 'NOT / INCORRECT' Misread",
            "Careless question reading",
            "Circle 'NOT / FALSE' with pen before reading options"
          ],
          [
            "3. Physics Formula / Unit Slip",
            "Used cm instead of m or wrong sign",
            "Add exact trap to Physics Mistake Notebook"
          ],
          [
            "4. Concept / Calculation Blank",
            "Didn't know how to start",
            "Re-solve 15 similar PYQs on Tuesday"
          ],
          [
            "5. OMR Bubbling Error",
            "Shifted row or double-marked",
            "Bubble in 10-question batches; never last-minute rush"
          ],
          [
            "6. Time Mismanagement",
            "Rushed final 15 Physics Qs",
            "Cap Biology at 45 mins, Chemistry at 45 mins"
          ]
        ]
      },
      "mustRead": {
        "label": "Realistic NEET Score Timeline",
        "href": "/neet-dropper-score-improvement-timeline-realistic"
      }
    },
    {
      "heading": "2. The 'Negative-Marking Zero-Tolerance' Audit",
      "paragraphs": [
        "In a 650+ NEET paper, losing 15–20 marks to wild guesses is fatal. Count your wrong answers every Sunday—your goal is <10 wrong answers across all 180 questions.",
        "Never mark an option unless you can eliminate at least 2 choices with clear NCERT/formula logic."
      ],
      "formulaBox": {
        "label": "Mock-to-Score Conversion",
        "formula": "3-Hr OMR Test + 75-Min NCERT Tagging + Tuesday Repair = +12 to +20 Marks Per Month",
        "example": "Tagging missed lines inside NCERT turns your textbook into a custom final-week goldmine."
      },
      "bullets": [
        {
          "lead": "Re-Test Your Mistake Notebook Monthly",
          "text": "Cover the answers and re-solve all wrong Physics/Physical Chem questions from the past 4 mocks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How long should NEET mock analysis take?",
      "answer": "Around 60 to 90 minutes per full test—never skip it even when your score is low."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
      "href": "/book-call",
      "tag": "1:1 Call"
    }
  ],
  "officialResources": [
    {
      "label": "Download Free NEET Error Log Template (CSV)",
      "url": "/downloads/neet-error-log-template.csv",
      "note": "Track NCERT lines, statement traps, and OMR slips.",
      "download": true
    },
    {
      "label": "Download Free NEET Mock Test Tracker (CSV)",
      "url": "/downloads/neet-mock-test-tracker-template.csv",
      "note": "Track Bio/Chem/Physics scores, time split, and OMR errors.",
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
