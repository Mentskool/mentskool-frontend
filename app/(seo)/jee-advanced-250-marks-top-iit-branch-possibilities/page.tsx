import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-250-marks-top-iit-branch-possibilities",
  "breadcrumbLabel": "250/360 in JEE Advanced: Top IIT CSE",
  "examFocus": "JEE",
  "metaTitle": "250 Marks in JEE Advanced",
  "metaDescription": "What 250/360 (~70%) in JEE Advanced unlocks: Top-100 to Top-500 AIR, IIT Bombay/Delhi/Madras/Kanpur CSE, and Electrical/MnC cutoffs.",
  "keywords": [
    "250 marks in JEE Advanced rank",
    "IIT Bombay CSE marks needed",
    "250 out of 360 JEE Advanced"
  ],
  "h1": "250 Marks in JEE Advanced: Is IIT Bombay / Delhi / Madras CSE Possible?",
  "readTime": "3 min read",
  "quickSummary": "Scoring 250 out of 360 (~69.4%) in JEE Advanced puts you in the rarest stratum of Indian engineering talent—typically AIR 50 to AIR 550! In tough-to-moderate papers, 250/360 unlocks IIT Delhi, IIT Madras, IIT Kanpur, and comes right up to IIT Bombay CSE's doorstep.",
  "sections": [
    {
      "heading": "250/360 Marks vs Rank & Top-5 IIT CSE Cutoffs",
      "paragraphs": [
        "IIT Bombay CSE (4-yr B.Tech) historically closes near AIR 65–68 in General—requiring ~265–315+ depending on paper difficulty, while IIT Delhi/Madras/Kanpur/Kharagpur CSE span AIR 115–420."
      ],
      "table": {
        "caption": "250/360 Rank & Top-5 IIT CSE Matrix (General)",
        "headers": [
          "Paper Difficulty",
          "Approx CRL Rank",
          "Top IIT CSE Possibilities"
        ],
        "rows": [
          [
            "Tough Paper",
            "~AIR 30 – 95",
            "IIT Bombay CSE (borderline/in!), IIT Delhi / Madras / Kanpur CSE!"
          ],
          [
            "Moderate Paper",
            "~AIR 180 – 400",
            "IIT Kanpur / Kharagpur / Roorkee CSE, IIT Bombay / Delhi Electrical!"
          ],
          [
            "High-Scoring Paper",
            "~AIR 450 – 850",
            "IIT Roorkee / Guwahati / Hyderabad CSE, IIT Madras / Kanpur Electrical!"
          ]
        ]
      },
      "mustRead": {
        "label": "First Year at IIT Survival Guide",
        "href": "/first-year-at-iit-what-to-expect-and-how-to-prepare"
      }
    },
    {
      "heading": "Choosing Among Top-5 IIT CSE & Electrical Programs",
      "paragraphs": [
        "At AIR 80–450, the difference between IIT Delhi CSE, IIT Madras CSE, IIT Kanpur CSE, and IIT Bombay Electrical comes down to campus culture, research interests, and city preference—all four place graduates straight into top global quant, AI, and HFT roles."
      ],
      "formulaBox": {
        "label": "Top-300 Execution Standard",
        "formula": "68%+ Aggregate in JEE Advanced = Unlocks Top-5 IIT CSE / IITB-IITD Electrical!",
        "example": "Reached purely by rock-solid fundamentals, zero ego traps, and calm Paper-2 endurance."
      },
      "bullets": [
        {
          "lead": "Compare Curriculum Flexibility",
          "text": "IIT Hyderabad, Kanpur, and Madras offer high elective & double-major flexibility."
        },
        {
          "lead": "Check Female / Category Ranks",
          "text": "At 250/360, reserved and female candidates comfortably enter IIT Bombay CSE."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is 250 out of 360 enough for IIT Bombay CSE in General category?",
      "answer": "In tougher JEE Advanced papers, 250/360 can hit Top-70 AIR and enter IIT Bombay CSE; in moderate-to-scoring years, it typically lands around AIR 200–650 (securing IIT Kanpur/KGP/Roorkee CSE or IIT Bombay Electrical)."
    },
    {
      "question": "What rank does 250 marks fetch in JEE Advanced?",
      "answer": "Depending on paper difficulty, 250/360 typically corresponds to AIR 50 through AIR 650 nationwide."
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
