import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-120-out-of-360-marks-rank-prediction",
  "breadcrumbLabel": "120/360 in JEE Advanced Rank",
  "examFocus": "JEE",
  "metaTitle": "120 Out of 360 in JEE Advanced",
  "metaDescription": "Realistic CRL rank and IIT branch expectations for 120/360 (~33.3%) in JEE Advanced across moderate vs tough papers—plus NIT vs lower IIT choices.",
  "keywords": [
    "120 marks in JEE Advanced rank",
    "120 out of 360 JEE Advanced IIT",
    "JEE Advanced marks vs rank 120"
  ],
  "h1": "120 Out of 360 in JEE Advanced: Expected Rank & IIT Options (2027)",
  "readTime": "3 min read",
  "quickSummary": "Scoring 120 out of 360 (33.3%) in JEE Advanced sounds low compared to school exams—yet in JEE Advanced it puts you cleanly inside IIT admission range! Depending on paper difficulty, 120/360 can rank anywhere from ~AIR 6,500 (tough paper like 2022) to ~AIR 16,500–22,000 (higher-scoring paper).",
  "sections": [
    {
      "heading": "120/360 Marks vs Rank Across Tough & Moderate IIT Papers",
      "paragraphs": [
        "Remember: you only qualify for the CRL if ALL THREE individual subjects (Physics, Chemistry, Maths) clear their minimum subject cutoffs too!"
      ],
      "table": {
        "caption": "120/360 Expected Rank & IIT Branch Possibilities (General)",
        "headers": [
          "Paper Difficulty",
          "Approx CRL Rank",
          "Realistic IIT Options (General / Reserved)"
        ],
        "rows": [
          [
            "Very Tough Paper (e.g. 2022)",
            "~AIR 5,800 – 7,500",
            "2nd-Gen IIT Mech/Chem/Civil, Top-7 IIT Meta/Aero/Biotech, New IIT ECE!"
          ],
          [
            "Moderate Balanced Paper",
            "~AIR 11,500 – 15,500",
            "New IIT Mech/Civil/Meta, IIT ISM Dhanbad/BHU lower branches, BS/5-Yr courses"
          ],
          [
            "High-Scoring Paper (e.g. 2024)",
            "~AIR 18,000 – 23,000+",
            "Borderline UR IIT (Female/OBC/EWS/SC/ST unlock solid IITs!); compare vs Top NIT CSE"
          ]
        ]
      },
      "mustRead": {
        "label": "Lower Branch Old IIT vs CSE New IIT",
        "href": "/should-i-take-lower-branch-at-better-iit-or-cse-at-new-iit"
      }
    },
    {
      "heading": "Should You Take a Lower IIT Branch at ~AIR 13,000 or NIT/IIIT CSE?",
      "paragraphs": [
        "At 120/360 in a moderate paper (~AIR 12k–15k), compare IIT Tirupati/Palakkad/Dhanbad core vs NIT/IIIT CSE cleanly: if you want software/AI jobs directly without core labs, Top-10 NIT/IIIT ECE/CSE wins; if you want IIT campus breadth/consulting/MBA, IIT works great."
      ],
      "formulaBox": {
        "label": "Subject-Cutoff Check",
        "formula": "120 Total Marks = 40+40+40 Safe | 60+55+5 Fails Maths Subject Cutoff!",
        "example": "Always balance all three subjects above ~15% in Paper 1 + Paper 2 combined."
      },
      "bullets": [
        {
          "lead": "Check Category & Female Seats",
          "text": "OBC-NCL, EWS, SC, ST, and Female-Only pools unlock much higher IIT branches at 120/360."
        },
        {
          "lead": "Compare JoSAA Offers Objectively",
          "text": "Use our 5-factor scorecard before choosing lower IIT vs NIT CSE."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get an IIT with 120 marks out of 360 in JEE Advanced?",
      "answer": "Yes—in tough or moderate JEE Advanced papers, 120/360 typically lands between AIR 6,000 and AIR 15,500, securing seats across 2nd/3rd-gen IITs and select top-7 IIT branches (especially in reserved/female quotas)."
    },
    {
      "question": "Why does 120/360 give such different ranks in different years?",
      "answer": "Because JEE Advanced does not normalize difficulty across years—120/360 in a brutal paper like 2022 ranks far higher than 120/360 in an easier paper."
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
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
