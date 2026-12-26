import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-150-marks-what-percentile-and-college-options",
  "breadcrumbLabel": "150 Marks in JEE Main Percentile & Colleges",
  "examFocus": "JEE",
  "metaTitle": "150 Marks in JEE Main: Expected Percentile, Rank & Best",
  "metaDescription": "Realistic 2027 breakdown for 150/300 in JEE Main: 96.5–98.5+ percentile range, NIT/IIIT branches, JAC/State colleges, and JEE Advanced readiness.",
  "keywords": [
    "150 marks in JEE Main percentile",
    "150 marks colleges JEE Main 2027",
    "which NIT can I get at 150 marks"
  ],
  "h1": "150 Marks in JEE Main: Expected Percentile, Rank & Best Colleges (2027)",
  "readTime": "3 min read",
  "quickSummary": "Scoring 150 out of 300 in JEE Main puts you squarely in the top 2% to 4% of Indian engineering aspirants (~96.5 to 98.6 percentile depending on shift difficulty). At 150 marks, you comfortably qualify for JEE Advanced AND unlock solid NITs, IIITs, and premier state campuses.",
  "sections": [
    {
      "heading": "150 Marks Percentile, Rank & Realistic College Matrix",
      "paragraphs": [
        "Notice how shift difficulty swings 150 marks from ~96.3%ile (very easy shift) up to ~98.6%ile (tough shift)—both comfortably strong positions for counseling."
      ],
      "table": {
        "caption": "150/300 Marks Outcomes Across Shifts (2027)",
        "headers": [
          "Shift Difficulty",
          "Approx Percentile",
          "Approx CRL Rank",
          "Realistic Colleges (General OS)"
        ],
        "rows": [
          [
            "Tough Shift",
            "~98.0 – 98.7 %ile",
            "~18,000 – 28,000",
            "Top-10 NIT Core (Mech/Chem/EE), Mid-NIT ECE, Top IIITs"
          ],
          [
            "Moderate Shift",
            "~96.8 – 97.9 %ile",
            "~30,000 – 45,000",
            "Mid/New NIT Core, IIITs (CSE/ECE in CSAB), PEC/BIT Mesra"
          ],
          [
            "Easy Shift",
            "~95.5 – 96.6 %ile",
            "~48,000 – 63,000",
            "CSAB New NITs/GFTIs, State Flagships (IET/OUTR/DTU HS)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main 200 Marks Percentile & Chances",
        "href": "/jee-main-200-marks-percentile-and-iit-nit-chances"
      }
    },
    {
      "heading": "Jumping From 150 to 200 Marks (99+ Percentile) in 45 Days",
      "paragraphs": [
        "You are just 12–13 net correct questions away from 200/300! Focus on finishing Chemistry under 38 minutes so Maths gets 75 minutes and cutting negative marks below 5."
      ],
      "formulaBox": {
        "label": "150 -> 200 Target Split",
        "formula": "Chem (55 -> 76) + Phy (58 -> 74) + Maths (37 -> 50) = 200 / 300 (99+%ile!)",
        "example": "Notice you don't need miracles—just +5 Chemistry, +4 Physics, and +3 Maths questions!"
      },
      "bullets": [
        {
          "lead": "Apply to JAC / State Portals",
          "text": "At 97–98%ile, combine JoSAA + CSAB with state flagships for maximum branch choice."
        },
        {
          "lead": "Keep JEE Advanced Active",
          "text": "150 clears JEE Advanced cutoff cleanly across every category."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get NIT CSE with 150 marks in JEE Main?",
      "answer": "In General Other State, 150 marks (~96.8–98.5%ile) generally gets CSE in newer NITs/IIITs (especially in CSAB) or core/circuital branches in mid-to-top NITs; Home State or reserved categories unlock higher NIT CSE options."
    },
    {
      "question": "Is 150 marks enough to qualify for JEE Advanced?",
      "answer": "Yes—150/300 clears the General JEE Advanced qualifying cutoff comfortably in virtually every shift difficulty."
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
