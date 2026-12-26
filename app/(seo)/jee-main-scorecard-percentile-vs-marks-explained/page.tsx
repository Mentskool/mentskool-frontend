import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-scorecard-percentile-vs-marks-explained",
  "breadcrumbLabel": "JEE Scorecard: Percentile vs Marks",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Scorecard Explained",
  "metaDescription": "Understand why two students with 170 marks get different NTA percentiles, how 7-decimal normalization works, and how Jan + Apr best score creates your CRL.",
  "keywords": [
    "JEE Main percentile vs marks explained",
    "NTA normalization score JEE Main",
    "how CRL rank is calculated JEE"
  ],
  "h1": "JEE Main Scorecard Explained: NTA Percentile Score vs Raw Marks & CRL Rank",
  "readTime": "3 min read",
  "quickSummary": "When NTA releases your JEE Main Session 1 scorecard, you see 7-decimal NTA Percentile Scores—NOT raw marks out of 300! Understanding how shift-wise normalization turns raw marks into percentiles explains why an easier shift needs +35 more marks for the same 99%ile.",
  "sections": [
    {
      "heading": "How NTA Calculates Percentile Score & Combines Jan + Apr",
      "paragraphs": [
        "Your NTA Percentile does NOT mean percentage of marks—it means the percentage of candidates in YOUR exact shift who scored equal to or below you!"
      ],
      "table": {
        "caption": "NTA Percentile Formula & Rank Mechanics",
        "headers": [
          "Term on Scorecard",
          "What It Actually Means",
          "Key Fact"
        ],
        "rows": [
          [
            "NTA Score (7 decimals)",
            "100 x (Students in your shift <= your raw score) / (Total in shift)",
            "Topper of EVERY shift gets 100.0000000 percentile"
          ],
          [
            "Subject Percentiles",
            "Separate percentiles for Maths, Physics & Chemistry",
            "Note: Total Percentile is NOT the average of PCM percentiles!"
          ],
          [
            "Session 1 + Session 2 Best",
            "Higher Total NTA Score between Jan and Apr is taken",
            "Wait: you cannot cherry-pick Jan Maths + Apr Physics!"
          ],
          [
            "Final CRL Rank (April)",
            "Ranks all unique candidates by Best Total NTA Score",
            "Tie-breaker: Maths %ile -> Physics %ile -> Chem %ile -> accuracy"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Marks vs Percentile Calculator",
        "href": "/tools/jee-main-marks-vs-percentile-calculator"
      }
    },
    {
      "heading": "Why Total Percentile != Average of Maths, Physics & Chemistry Percentiles",
      "paragraphs": [
        "Suppose you got 95%ile in each subject—your total raw score might place you at 98.2%ile overall because very few students score 95%ile in ALL three subjects simultaneously!"
      ],
      "formulaBox": {
        "label": "Rank Estimation Formula",
        "formula": "Approx CRL Rank ~ (100 - NTA Percentile) / 100 x Total Unique Candidates (~14 Lakh)",
        "example": "Example: 99.00 percentile across 14 lakh unique candidates gives ~AIR 14,000."
      },
      "bullets": [
        {
          "lead": "Check Tie-Breaker Order",
          "text": "Mathematics NTA Score breaks ties first in JEE Main, followed by Physics, then Chemistry."
        },
        {
          "lead": "Use Interactive Calculator",
          "text": "Estimate marks vs percentile shifts cleanly on /tools/jee-main-marks-vs-percentile-calculator."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is NTA Score in JEE Main a percentage or percentile?",
      "answer": "NTA Score is a normalized 7-decimal percentile showing what percentage of test-takers in your specific shift scored equal to or less than you—not percentage of marks."
    },
    {
      "question": "Can I combine my January Physics percentile with my April Maths percentile?",
      "answer": "No—NTA compares your overall Total NTA Score from Session 1 vs Session 2 and picks the single best overall session score."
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
