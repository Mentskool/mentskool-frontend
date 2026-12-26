import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-600-marks-aiims-delhi-or-top-5-gmc-chances",
  "breadcrumbLabel": "600 Marks in NEET: AIIMS & Top GMCs",
  "examFocus": "NEET",
  "metaTitle": "600 Marks in NEET 2027",
  "metaDescription": "Honest 2027 breakdown for 600/720 NEET scorers: is AIIMS Delhi possible? Compare peripheral AIIMS, state GMCs, and AIR expectations by category.",
  "keywords": [
    "600 marks in NEET AIIMS Delhi",
    "600 marks in NEET which college",
    "600 marks rank and GMC list 2027"
  ],
  "h1": "600 Marks in NEET 2027: AIIMS Delhi, Peripheral AIIMS or Top State GMCs?",
  "readTime": "3 min read",
  "quickSummary": "Scoring 600 out of 720 is a major milestone—yet whether it gets you AIIMS or a mid-tier state GMC depends completely on your category and the year's paper difficulty. Here is the unvarnished reality for AIIMS Delhi vs newer AIIMS vs State GMCs at 600 marks.",
  "sections": [
    {
      "heading": "1. AIIMS vs Top-5 State GMCs at 600/720 Marks",
      "paragraphs": [
        "Even in tougher NEET papers, AIIMS New Delhi General category closes near AIR ~50 (~685–715+ marks depending on difficulty), so 600 marks UR is generally not AIIMS Delhi—though in tougher papers it puts newer AIIMS and strong State GMCs right in play!",
        "For SC, ST, and PwD candidates, 600 marks puts AIIMS Delhi / Top-3 AIIMS squarely on the table."
      ],
      "table": {
        "headers": [
          "Category",
          "AIIMS Delhi Possibility at 600",
          "Realistic Top Colleges at ~600 Marks"
        ],
        "rows": [
          [
            "General (UR)",
            "Not possible (closes ~AIR 50)",
            "Tough paper: Top GMCs & Newer AIIMS! Easy/Mod paper: Mid/New GMCs or State SQ"
          ],
          [
            "OBC-NCL / GEN-EWS",
            "Not possible (closes ~AIR 200)",
            "Tough paper: Mid AIIMS & Apex State GMCs! Mod paper: Solid State GMCs via AIQ/SQ"
          ],
          [
            "SC Category",
            "Possible / Very Close (tough paper!)",
            "Top-5 AIIMS (Jodhpur/Bhopal/Bhubaneswar) + MAMC/IMS-BHU!"
          ],
          [
            "ST Category",
            "Strong Contender for AIIMS Delhi!",
            "Virtually every AIIMS & #1 State GMC in India"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650 Marks Rank & Colleges",
        "href": "/neet-650-marks-rank-prediction-and-college-options"
      }
    },
    {
      "heading": "2. How to Maximize Your 600-Mark Rank in MCC & State Counseling",
      "paragraphs": [
        "At 600 marks, your preference list order matters hugely: always place top Central Universities (IMS BHU, DU/IPU if Delhi, AMU) and established older state GMCs above brand-new peripheral colleges.",
        "Remember to factor in 50% PG internal quotas and state rural service bonds before locking Round 2."
      ],
      "formulaBox": {
        "label": "600-Mark Priority Rule",
        "formula": "Check AIR First -> Prioritize Zero-Bond AIIMS / Central Univ / Established Older State GMCs",
        "example": "Never rank a brand-new 2024 GMC with a 5-year rural bond above an established zero-bond campus."
      },
      "bullets": [
        {
          "lead": "Compare 600 Across Paper Years",
          "text": "In 2025 (tough), 600 scored ~AIR 1,200–2,000; in 2024 (inflated), 600 sat near ~AIR 75,000—always look at AIR!"
        },
        {
          "lead": "Fill 150+ Choices",
          "text": "Never restrict yourself to 10 dream choices in MCC Round 1."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a General category student get AIIMS Delhi with 600 marks in NEET?",
      "answer": "No—AIIMS Delhi General category closes around AIR 45–55, which consistently requires top-100 national marks (far above 600 even in tough papers)."
    },
    {
      "question": "Is 600 marks enough for a government medical college in 2027?",
      "answer": "In tough-to-moderate paper cycles, 600/720 comfortably secures strong government MBBS colleges across all categories (and even newer AIIMS in tougher years)."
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
