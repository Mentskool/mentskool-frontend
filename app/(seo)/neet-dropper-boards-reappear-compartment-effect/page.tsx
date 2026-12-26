import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-boards-reappear-compartment-effect",
  "breadcrumbLabel": "Boards Compartment & NEET Rules",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper With Boards Compartment or Reappear",
  "metaDescription": "Got a compartment or low PCB percentage in Class 12 boards? Check exact NEET 50%/40% PCB aggregate rules, NIOS validity, and reappear guidelines.",
  "keywords": [
    "boards compartment NEET eligibility",
    "NEET 50 percent PCB rule",
    "reappear boards for NEET dropper"
  ],
  "h1": "NEET Dropper With Boards Compartment or Reappear: Exact NMC/NTA Eligibility Rules",
  "readTime": "3 min read",
  "quickSummary": "To enter MBBS/BDS via NEET-UG, you must pass Physics, Chemistry, Biology/Biotech, and English individually AND hit 50% aggregate in PCB (40% for SC/ST/OBC-NCL, 45% Gen-PwD). A pending compartment disqualifies counseling admission.",
  "sections": [
    {
      "heading": "1. Exact Class 12 Board Criteria for NEET-UG Admission",
      "paragraphs": [
        "Even if you score 650/720 in NEET, MCC/State counseling will reject your seat if your Class 12 PCB aggregate is below the minimum threshold or you have an uncleared compartment.",
        "Verify your exact PCB percentage (Physics + Chemistry + Biology theory + practical combined) before starting your drop."
      ],
      "table": {
        "caption": "NMC/NTA Class 12 Eligibility Thresholds for NEET-UG",
        "headers": [
          "Category",
          "Minimum PCB Aggregate",
          "Subject Pass Rule"
        ],
        "rows": [
          [
            "General / EWS",
            "50% in PCB",
            "Must pass P, C, B & English individually"
          ],
          [
            "OBC-NCL / SC / ST",
            "40% in PCB",
            "Must pass P, C, B & English individually"
          ],
          [
            "General-PwD",
            "45% in PCB",
            "Must pass P, C, B & English individually"
          ],
          [
            "Compartment / Improvement",
            "Must clear before counseling",
            "Both original + improvement marksheets kept for verification"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 3rd Attempt: Is It Worth It?",
        "href": "/neet-3rd-attempt-is-it-ever-worth-taking"
      }
    },
    {
      "heading": "2. How to Fix Below-50% PCB or a Compartment Fast",
      "paragraphs": [
        "If you failed one subject (compartment), clear the July/next compartment exam immediately—your NEET prep directly helps you clear PCB.",
        "If you passed all subjects but scored 46% in PCB (General), register for CBSE/State Improvement or NIOS Biology/PCB improvement per current NMC rules."
      ],
      "formulaBox": {
        "label": "NEET Board Check",
        "formula": "Pass P + C + B + English + >=50% PCB (40% Reserved) = 100% Counseling Eligible",
        "example": "Always check PCB aggregate separately from overall 5-subject percentage!"
      },
      "bullets": [
        {
          "lead": "Check Biology as Additional Subject Rules",
          "text": "NMC has updated guidelines allowing Biology/Biotech as an additional subject post-Class 12—verify the latest NTA NEET Information Bulletin."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I appear in NEET while my Class 12 compartment exam is pending?",
      "answer": "You can sit for NEET, but you MUST pass the compartment and meet the 50%/40% PCB aggregate before MCC/state medical counseling document verification."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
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
