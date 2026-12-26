import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "google-sheets-jee-mock-test-tracker-template",
  "breadcrumbLabel": "Google Sheets JEE Mock Tracker",
  "examFocus": "JEE",
  "metaTitle": "Google Sheets JEE Mock Test Tracker",
  "metaDescription": "Build a powerful Google Sheets JEE mock tracker in 5 minutes: track PCM scores, accuracy %, silly-mistake loss, and 5-mock moving averages.",
  "keywords": [
    "Google Sheets JEE mock test tracker",
    "JEE mock score tracker spreadsheet",
    "track JEE mock accuracy"
  ],
  "h1": "Google Sheets JEE Mock Test Tracker: Exact Columns & Error-Rate Formulas",
  "readTime": "3 min read",
  "quickSummary": "Seeing one 142 mock score after a 178 makes students panic—until a spreadsheet trendline reveals the 142 paper had an unusually brutal Maths section and your accuracy actually improved! Build this clean 10-column Google Sheet to turn mock scores into objective data.",
  "sections": [
    {
      "heading": "Exact 10 Columns for Your JEE Mock Tracker Sheet",
      "paragraphs": [
        "Tracking ONLY 'Total Marks' hides whether you lost 30 marks to slow reading, unattempted topics, or -15 negative guesses. Split every mock into these exact columns."
      ],
      "table": {
        "caption": "Recommended JEE Mock Tracker Columns & Formulas",
        "headers": [
          "Column",
          "What to Enter",
          "Formula / Insight"
        ],
        "rows": [
          [
            "A–C: Date, Test, Type",
            "2026-12-10 | QFT-4 | Full Syllabus",
            "Separates Part-Tests from Full Mocks"
          ],
          [
            "D–F: P / C / M Marks",
            "e.g. 64 | 72 | 42",
            "Spots subject drift immediately"
          ],
          [
            "G: Total & %ile",
            "=SUM(D2:F2) | Est %ile",
            "Chart Column G over time!"
          ],
          [
            "H–I: Attempted & Wrong",
            "e.g. 54 Attempted | 7 Wrong",
            "Accuracy % = =(H2-I2)/H2 * 100 (Target >= 88%)"
          ],
          [
            "J–K: Silly Loss & Top 2 Fixes",
            "e.g. -18 silly | 'Revise Optics signs, Vectors'",
            "Target cutting Silly Loss below 10 marks!"
          ]
        ]
      },
      "mustRead": {
        "label": "Step-by-Step JEE Mock Analysis",
        "href": "/how-to-analyze-jee-mock-test-properly-step-by-step"
      }
    },
    {
      "heading": "Track Your 'Potential Score' Column for Instant Confidence",
      "paragraphs": [
        "Add one magic formula column: Potential Score = Actual Total + Silly/Calculation Marks Lost! Seeing that a 165 score had 24 marks of silly errors (189 Potential!) proves your preparation is already 99%ile-ready—you just need cleaner execution."
      ],
      "formulaBox": {
        "label": "Potential Score Formula",
        "formula": "Potential Score = Actual Score + (Silly Errors x 5)  [+4 missed + 1 penalty removed]",
        "example": "Every silly error you eliminate gives a +5 point swing on your scorecard."
      },
      "bullets": [
        {
          "lead": "Judge 4-Mock Averages",
          "text": "Use =AVERAGE(G2:G5) to ignore single-paper difficulty spikes."
        },
        {
          "lead": "Review Before Every Sunday Test",
          "text": "Read Column K ('Top 2 Fixes') for 5 minutes right before starting your next mock."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What metrics should I track in a JEE mock test spreadsheet?",
      "answer": "Track subject-wise P/C/M marks, total attempted vs wrong questions, accuracy percentage, marks lost to silly mistakes, and the top 2 chapters/habits to fix before the next test."
    },
    {
      "question": "What accuracy percentage should I target in JEE Main mocks?",
      "answer": "Aim for 88% to 92%+ accuracy overall—higher in Chemistry (92%+) so negative marks stay under 8–10 total."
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
