import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-percentile-vs-rank-conversion-explained",
  "breadcrumbLabel": "NEET Percentile vs Rank Formula",
  "examFocus": "NEET",
  "metaTitle": "NEET Percentile vs Rank Conversion Explained (Formula & 2027",
  "metaDescription": "Understand how NTA converts NEET raw marks into 7-decimal percentile scores and All-India Rank—with exact formula examples across 20L+ test takers.",
  "keywords": [
    "NEET percentile vs rank conversion",
    "how NEET percentile is calculated",
    "99 percentile in NEET rank"
  ],
  "h1": "NEET Percentile vs Rank Conversion Explained (Formula & 2027 Examples)",
  "readTime": "3 min read",
  "quickSummary": "Your NEET UG scorecard prints both raw marks (/720), an All-India Rank (AIR), and a 7-decimal NTA Percentile Score. Knowing the exact math connecting percentile to rank lets you convert any All-India mock percentile straight into your probable national NEET rank!",
  "sections": [
    {
      "heading": "1. Exact NEET Percentile-to-Rank Formula (With 22 Lakh Example)",
      "paragraphs": [
        "Because NEET UG is conducted in a single offline pen-and-paper shift for all ~21–23 lakh candidates, percentile calculation is straightforward: it measures the share of candidates scoring equal to or below you.",
        "Every 0.1 percentile point near the top equals roughly 2,200 candidates!"
      ],
      "table": {
        "headers": [
          "NTA Percentile",
          "% Above You",
          "Approx AIR (22L Appeared)",
          "Counseling Meaning"
        ],
        "rows": [
          [
            "99.99+ %ile",
            "0.01%",
            "~AIR 1 – 220",
            "AIIMS Delhi / Top-3 AIIMS / MAMC"
          ],
          [
            "99.50 %ile",
            "0.50%",
            "~AIR 11,000",
            "Top State Apex GMCs & Newer AIIMS"
          ],
          [
            "98.85 %ile",
            "1.15%",
            "~AIR 25,300",
            "15% AIQ Govt MBBS Cutoff Zone!"
          ],
          [
            "95.00 %ile",
            "5.00%",
            "~AIR 1,10,000",
            "SC AIQ GMC / State Quota & Semi-Govt Zone"
          ],
          [
            "50.00 %ile",
            "50.00%",
            "~AIR 11,00,000",
            "General/EWS Qualifying Cutoff (Eligibility Floor)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Marks to Rank Formula Explained",
        "href": "/neet-marks-to-rank-conversion-formula-explained"
      }
    },
    {
      "heading": "2. Why Mock Percentiles Matter More Than Raw Mock Marks",
      "paragraphs": [
        "In coaching All-India tests (Allen/Aakash), raw marks swing if one Sunday paper has brutal Physics—but your percentile stays steady if your relative preparation is strong.",
        "Aim for >= 98.8–99.0%ile across a 4-mock moving average to enter May with genuine AIQ GMC security."
      ],
      "formulaBox": {
        "label": "Percentile-to-Rank Formula",
        "formula": "Estimated AIR ~ [(100 - Percentile) / 100] x Total Appeared Candidates",
        "example": "Example: At 99.10 percentile with 22,00,000 test-takers -> (0.90 / 100) x 22,00,000 = ~AIR 19,800."
      },
      "bullets": [
        {
          "lead": "Percentile != Percentage",
          "text": "50th percentile is NOT 50% marks (360/720); it's simply the median score (~130–164/720)."
        },
        {
          "lead": "Tie-Breakers Decide Same-Score AIR",
          "text": "Biology score breaks ties first whenever multiple students share identical raw marks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What rank does 99 percentile give in NEET UG?",
      "answer": "With ~21–23 lakh candidates appearing, 99.00 percentile corresponds roughly to AIR 21,000 to 23,000—comfortably inside the 15% AIQ Govt MBBS zone."
    },
    {
      "question": "Why does 50th percentile in NEET equal ~140–164 marks instead of 360?",
      "answer": "Because percentile measures your standing relative to other candidates (median score of all ~22 lakh test-takers), not percentage of 720 marks."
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
