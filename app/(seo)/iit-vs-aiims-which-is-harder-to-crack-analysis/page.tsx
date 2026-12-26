import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "iit-vs-aiims-which-is-harder-to-crack-analysis",
  "breadcrumbLabel": "IIT vs AIIMS Difficulty Analysis",
  "examFocus": "JEE",
  "metaTitle": "IIT vs AIIMS: Which Is Harder to Crack? Honest Data on Seats",
  "metaDescription": "Is JEE Advanced (IIT) harder than NEET-UG (AIIMS/GMC)? Compare conceptual depth vs accuracy pressure, seat ratios, and attempt limits.",
  "keywords": [
    "IIT vs AIIMS which is harder",
    "JEE Advanced vs NEET difficulty",
    "IIT vs AIIMS seat ratio"
  ],
  "h1": "IIT vs AIIMS: Which Is Harder to Crack? Honest Data on Seats, Difficulty & Competition",
  "readTime": "3 min read",
  "quickSummary": "IIT (JEE Advanced) is harder on conceptual depth and multi-topic problem solving; AIIMS/GMC (NEET-UG) is harder on ruthless selection ratio (~24L applicants), speed, and zero-margin accuracy where 640/720 still misses top AIIMS.",
  "sections": [
    {
      "heading": "1. Head-to-Head: Conceptual Depth vs Selection Pressure",
      "paragraphs": [
        "Comparing JEE Advanced and NEET-UG is comparing a high-altitude technical climb against a 100-meter sprint where tripping once disqualifies you.",
        "Both demand extraordinary discipline, just in completely opposite cognitive styles."
      ],
      "table": {
        "caption": "JEE Advanced (IIT) vs NEET-UG (AIIMS / Govt MBBS)",
        "headers": [
          "Dimension",
          "IIT (via JEE Main + Advanced)",
          "AIIMS / GMC (via NEET-UG)"
        ],
        "rows": [
          [
            "Total Applicants",
            "~13–14 Lakh (Main) -> ~2.5L Adv",
            "~22–24+ Lakh in 1 single paper"
          ],
          [
            "Top-Tier Seats",
            "~17,700 IIT seats (~1.3% of Main)",
            "~2,000 AIIMS seats / ~58k Govt MBBS"
          ],
          [
            "Question Difficulty",
            "Very High (unseen multi-concept puzzles)",
            "Moderate (NCERT recall + speed traps)"
          ],
          [
            "Error Margin",
            "45–55% score gets good IIT rank",
            "Need 90%+ (650–700/720) for top AIIMS"
          ],
          [
            "Attempt Cap",
            "Strictly 2 consecutive years for IIT",
            "No cap on NEET attempts"
          ]
        ]
      },
      "mustRead": {
        "label": "MBBS vs Engineering 10-Year ROI",
        "href": "/mbbs-vs-engineering-salary-comparison-10-year-view"
      }
    },
    {
      "heading": "2. Which Exam Suits Your Brain Style?",
      "paragraphs": [
        "If you love deriving unknown puzzles slowly and thrive when 50% marks is a great score, JEE Advanced fits you better.",
        "If you love biology/human sciences, retain details accurately, and perform cleanly under fast 180-question OMR pressure, NEET fits you better."
      ],
      "formulaBox": {
        "label": "Difficulty Verdict",
        "formula": "JEE Advanced = Hardest Paper Difficulty | NEET-UG = Tightest Error Margin & Crowd Density",
        "example": "Neither is 'easy'—respect the exact skill your exam tests."
      },
      "bullets": [
        {
          "lead": "Never Underestimate NEET Accuracy",
          "text": "Scoring 670/720 means getting 168+ out of 180 questions right under 3 hours."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do NEET cutoffs go so high compared to JEE Advanced?",
      "answer": "Because NEET questions are direct NCERT-based and standardized across 180 questions, whereas JEE Advanced intentionally sets multi-concept unseen problems where 50% marks is a top rank."
    }
  ],
  "relatedGuides": [
    {
      "label": "Alternative Careers After JEE",
      "href": "/jee-failed-alternative-career-options-2027",
      "tag": "JEE Guide"
    },
    {
      "label": "Alternative Careers After NEET",
      "href": "/neet-failed-alternative-career-options-2027",
      "tag": "NEET Guide"
    },
    {
      "label": "MBBS vs Engineering 10-Yr ROI",
      "href": "/mbbs-vs-engineering-salary-comparison-10-year-view",
      "tag": "Comparison"
    },
    {
      "label": "Book 1:1 Mentor Call (₹0)",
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
