import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-105-marks-approximate-percentile-prediction",
  "breadcrumbLabel": "105 Marks in JEE Main Percentile",
  "examFocus": "JEE",
  "metaTitle": "105 Marks in JEE Main: Approximate Percentile, Rank & College",
  "metaDescription": "Realistic percentile range for 105/300 in JEE Main across easy, moderate, and tough shifts—plus JEE Advanced category qualification and college options.",
  "keywords": [
    "105 marks in JEE Main percentile",
    "105 marks rank JEE Main 2027",
    "colleges at 105 marks JEE Main"
  ],
  "h1": "105 Marks in JEE Main: Approximate Percentile, Rank & College Options (2027)",
  "readTime": "3 min read",
  "quickSummary": "Scoring around 105 out of 300 in JEE Main lands right near the national inflection zone: in a tough shift it can cross 94–95+ percentile (qualifying JEE Advanced even in General!), while in an easy shift it may hover around 89–91.5 percentile.",
  "sections": [
    {
      "heading": "105 Marks vs Percentile Across Shift Difficulty Levels",
      "paragraphs": [
        "Never trust a single viral YouTube 'marks-vs-percentile' chart—105 marks can vary by 5 full percentile points depending purely on how tough your specific 3-hour shift was."
      ],
      "table": {
        "caption": "105 Marks Percentile & Rank Estimates (14L Candidates)",
        "headers": [
          "Shift Difficulty",
          "Approx NTA Percentile",
          "Approx CRL Rank",
          "Key Outcome"
        ],
        "rows": [
          [
            "Tough Shift (e.g. Jan S2 hard)",
            "~94.2 – 95.8 %ile",
            "~60,000 – 82,000",
            "Qualifies JEE Adv (UR)! Opens CSAB/GFTI/State options"
          ],
          [
            "Moderate Balanced Shift",
            "~91.5 – 93.8 %ile",
            "~88,000 – 1,20,000",
            "Borderline UR Adv cutoff; clears OBC/EWS/SC/ST easily!"
          ],
          [
            "Easy / High-Scoring Shift",
            "~88.5 – 91.0 %ile",
            "~1,25,000 – 1,60,000",
            "Qualifies OBC/EWS/SC/ST Adv; target April +45-mark jump"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main 150 Marks Options",
        "href": "/jee-main-150-marks-what-percentile-and-college-options"
      }
    },
    {
      "heading": "How to Jump From 105 Marks to 160+ Before Session 2",
      "paragraphs": [
        "At 105 marks, you already know enough basics—you just need +14 net correct questions (+56 marks) to hit 161 (98+ percentile)! Lock Inorganic/Organic NCERT (+24 marks) and cut silly negatives (+20 marks)."
      ],
      "formulaBox": {
        "label": "105 -> 165 Upgrade Path",
        "formula": "Already at 105 -> Add 6 Easy Chem Qs + 5 Easy Phy Qs + Cut 3 Silly Errors = ~164 Marks!",
        "example": "Use our Marks vs Percentile Calculator to model shift swings cleanly."
      },
      "bullets": [
        {
          "lead": "Check State Counseling Options",
          "text": "UPTAC, OJEE, UGEAC Bihar, and MHT-CET All-India quotas offer good seats near 90–95%ile."
        },
        {
          "lead": "Try Interactive Calculator",
          "text": "Test shift difficulty scenarios on /tools/jee-main-marks-vs-percentile-calculator."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does 105 marks qualify for JEE Advanced in General category?",
      "answer": "In a tough or moderate-tough shift, 105 marks (94+ percentile) typically qualifies General category; in an easier shift where 93.2%ile requires 115–125 marks, it may fall slightly short for General while qualifying OBC/EWS/SC/ST."
    },
    {
      "question": "Can I get any NIT with 105 marks in JEE Main?",
      "answer": "For General OS, 105 marks (~90–95%ile) is generally short of NITs, though SC/ST/PwD candidates and select Home-State/CSAB GFTIs remain accessible."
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
