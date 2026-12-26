import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-180-marks-rank-and-iit-branch-options",
  "breadcrumbLabel": "180/360 in JEE Advanced Rank & IITs",
  "examFocus": "JEE",
  "metaTitle": "180 Marks in JEE Advanced (50%)",
  "metaDescription": "What 180/360 (50% score) in JEE Advanced gets you across Top 7 IITs and 2nd-gen IITs: Electrical, Mechanical, Economics, and New-IIT CSE.",
  "keywords": [
    "180 marks in JEE Advanced rank",
    "180 marks IIT branch options",
    "50 percent marks in JEE Advanced rank"
  ],
  "h1": "180 Marks in JEE Advanced (50%): Expected Rank & IIT Branch Options (2027)",
  "readTime": "3 min read",
  "quickSummary": "Hitting 50% (180 out of 360) in JEE Advanced is an elite national achievement—putting you inside Top 1,200 to Top 4,200 AIR across virtually every paper difficulty! At 180/360, Top-7 IIT Electrical/Mechanical/Economics and 2nd-gen IIT CSE/MnC open right up.",
  "sections": [
    {
      "heading": "180/360 Marks vs Rank & Realistic Top IIT Branches (General)",
      "paragraphs": [
        "Even in a high-scoring JEE Advanced paper, 50% score lands firmly in the upper tier of all IIT admissions."
      ],
      "table": {
        "caption": "180/360 (50%) Rank & IIT Branch Matrix",
        "headers": [
          "Paper Difficulty",
          "Approx CRL Rank",
          "Top IIT Branches Unlocked (General)"
        ],
        "rows": [
          [
            "Tough Paper",
            "~AIR 900 – 1,500",
            "IIT Roorkee/Guwahati CSE/ECE, IIT Bombay/Delhi EE/Mech, IIT Kanpur/KGP ECE/MnC"
          ],
          [
            "Moderate Balanced Paper",
            "~AIR 2,200 – 3,600",
            "IIT Bombay/Delhi/Madras Mech/Chem/Aerospace, IIT BHU/Hyderabad/Indore ECE/MnC"
          ],
          [
            "High-Scoring Paper",
            "~AIR 3,800 – 5,500",
            "IIT Kanpur/KGP/Roorkee Mech/Chem/Econ, IIT Patna/Ropar/Mandi CSE"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced 250 Marks Possibilities",
        "href": "/jee-advanced-250-marks-top-iit-branch-possibilities"
      }
    },
    {
      "heading": "Smart Choice Ordering Around AIR 2,000–4,000",
      "paragraphs": [
        "Around AIR 2,500–4,000, weigh IIT Hyderabad/BHU/Indore Mathematics & Computing (MnC) or ECE against IIT Bombay/Delhi Mechanical/Aerospace/BS Economics—all offer phenomenal software, quant, and consulting placements."
      ],
      "formulaBox": {
        "label": "50% Score Reality",
        "formula": "Scoring 90/180 in Paper 1 + 90/180 in Paper 2 = 180/360 -> Top-3,500 IIT Rank!",
        "example": "Skipping the toughest 35% of questions while hitting 85%+ accuracy on solvable ones reaches 180 cleanly."
      },
      "bullets": [
        {
          "lead": "Check BS Economics / MnC",
          "text": "IIT Kanpur BS Economics and IIT BHU/Guwahati MnC rival CSE placements at lower closing ranks."
        },
        {
          "lead": "Keep Paper 2 Sharp",
          "text": "Half of 180-mark scorers drop off in Paper 2 afternoon fatigue—stay steady after lunch!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which IIT branches can I get with 180 marks in JEE Advanced?",
      "answer": "At 180/360 (~AIR 1,200–4,500 depending on paper difficulty), General candidates regularly unlock Mechanical, Aerospace, Chemical, and Economics at Top-7 IITs, plus CSE/ECE/MnC at IIT BHU, Hyderabad, Indore, and Ropar."
    },
    {
      "question": "Can I get CSE in a Top-7 IIT at 180 marks?",
      "answer": "Only in unusually tough papers (~AIR 1,000 for Roorkee/Guwahati) or under reserved/female quotas; in moderate years, 180 gets CSE in 2nd-gen IITs like Patna, Ropar, and Mandi."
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
