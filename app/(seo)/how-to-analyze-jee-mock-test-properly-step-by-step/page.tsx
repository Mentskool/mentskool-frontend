import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-analyze-jee-mock-test-properly-step-by-step",
  "breadcrumbLabel": "Step-by-Step JEE Mock Analysis",
  "examFocus": "JEE",
  "metaTitle": "How to Analyze a JEE Mock Test Properly (Step-by-Step",
  "metaDescription": "Taking 30 mocks without proper analysis wastes time. Follow this exact 90-minute post-mock analysis framework used by IIT rankers to gain +10 to +15 marks every mock.",
  "keywords": [
    "how to analyze JEE mock test properly",
    "JEE mock test analysis framework",
    "how to improve score after mock test",
    "post mock analysis JEE"
  ],
  "h1": "How to Analyze a JEE Mock Test Properly (90-Minute Topper Framework)",
  "readTime": "3 min read",
  "quickSummary": "A 3-hour mock test only tells you where you stand—the 90 minutes you spend analyzing it afterward is what actually raises your rank. Follow this structured 4-step post-mock audit to convert careless mistakes and time drains into guaranteed +15 mark gains.",
  "sections": [
    {
      "heading": "The 4-Step 90-Minute Post-Mock Audit",
      "paragraphs": [
        "Analyze your mock test on the SAME DAY (after a 1-hour break)—never wait 4 days when you have forgotten why you chose a wrong option!"
      ],
      "table": {
        "caption": "90-Minute JEE Mock Test Analysis Breakdown",
        "headers": [
          "Step (Time)",
          "What to Inspect",
          "Exact Action to Take"
        ],
        "rows": [
          [
            "1. Re-Attempt Unsolved Qs (30m)",
            "All skipped & wrong questions WITHOUT seeing solutions",
            "Check how many you can solve calmly without timer pressure (builds confidence!)"
          ],
          [
            "2. Tag Every Wrong Answer (25m)",
            "Label each mistake: Concept / Formula / Silly / Time-Panic",
            "Calculate 'Lost Marks' in Silly + Formula categories"
          ],
          [
            "3. Inspect Time-Drain Questions (15m)",
            "Questions where you spent > 3.5 mins (even if correct!)",
            "Learn why you missed the faster shortcut or should have skipped earlier"
          ],
          [
            "4. Update Error Log (20m)",
            "Write 1-line takeaway for each missed concept/trap",
            "Schedule 2 weak micro-topics for Monday–Tuesday practice"
          ]
        ]
      },
      "mustRead": {
        "label": "Error Log Template for JEE Preparation",
        "href": "/error-log-template-for-jee-preparation-download"
      }
    },
    {
      "heading": "Track 'Accuracy %' Alongside Total Score",
      "paragraphs": [
        "If you attempted 60 questions and got 15 wrong (-15 penalty!), your problem is reckless guessing, not syllabus coverage. Aim for ≥ 88% accuracy!"
      ],
      "formulaBox": {
        "label": "Mock Improvement Rule",
        "formula": "Actual Potential = Current Score + Recoverable Silly/Formula Marks",
        "example": "Fixing just 5 silly mistakes turns a -5 loss into +20 gain—an instant +25 mark swing!"
      },
      "bullets": [
        {
          "lead": "Never Skip Unattempted Easy Qs",
          "text": "Always check the last 5 questions of every section—easy +4s often hide at the end!"
        },
        {
          "lead": "Keep a Running Mock Tracker",
          "text": "Log Score, Accuracy %, and Silly-Error Count across every mock in one sheet."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How long should JEE mock test analysis take?",
      "answer": "About 60 to 90 minutes on the same day as the test."
    },
    {
      "question": "Should I look at the answer key immediately after finishing a mock?",
      "answer": "No! First re-attempt your wrong and skipped questions calmly for 30 minutes without seeing solutions."
    },
    {
      "question": "What is a good accuracy percentage in JEE Main mocks?",
      "answer": "Aim for 88% to 92%+ accuracy (fewer than 5–6 wrong questions in the entire 75-question paper)."
    },
    {
      "question": "How can Mentskool help with my mock test analysis?",
      "answer": "Mentskool IITian mentors sit with you 1-on-1 every week to inspect your mock rough sheets and pinpoint hidden error habits."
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
  ],
  "officialResources": [
    {
      "label": "Download Free JEE Error Log Template (CSV)",
      "url": "/downloads/jee-error-log-template.csv",
      "note": "Ready for Excel & Google Sheets — tracks error types and 7-day re-attempts.",
      "download": true
    },
    {
      "label": "Download Free JEE Mock Test Analysis Sheet (CSV)",
      "url": "/downloads/jee-mock-test-analysis-template.csv",
      "note": "Track subject accuracy, silly errors, and weekly revision targets.",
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
