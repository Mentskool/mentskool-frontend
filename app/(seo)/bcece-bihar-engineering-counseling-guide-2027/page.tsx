import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "bcece-bihar-engineering-counseling-guide-2027",
  "breadcrumbLabel": "BCECE / UGEAC Bihar 2027",
  "examFocus": "JEE",
  "metaTitle": "Bihar Engineering Counseling (UGEAC / BCECE) 2027",
  "metaDescription": "Complete 2027 Bihar UGEAC & BCECE engineering counseling guide: JEE Main rank admissions to MIT Muzaffarpur, BCE Bhagalpur, Bakhtiyarpur, and zero-fee govt ROI.",
  "keywords": [
    "UGEAC Bihar counseling 2027",
    "BCECE engineering admission",
    "MIT Muzaffarpur BCE Bhagalpur cutoff"
  ],
  "h1": "Bihar Engineering Counseling (UGEAC / BCECE) 2027: MIT Muzaffarpur, BCE Bhagalpur",
  "readTime": "3 min read",
  "quickSummary": "Bihar engineering admissions run in two phases through BCECEB (bceceboard.bihar.gov.in): first UGEAC (using JEE Main CRL rank for 38+ Bihar government engineering colleges), followed by BCECE for any remaining seats. With tuition under Rs 5,000–10,000/year, Bihar state govt colleges offer unmatched affordability.",
  "sections": [
    {
      "heading": "UGEAC (JEE Main) vs BCECE Counseling Flow in Bihar",
      "paragraphs": [
        "Always apply for UGEAC right after JEE Main results—UGEAC fills nearly 100% of CSE/ECE/Civil/Mech seats at MIT Muzaffarpur, BCE Bhagalpur, BCE Bakhtiyarpur, and Darbhanga College of Engineering first!"
      ],
      "table": {
        "caption": "Bihar Engineering Admission Phases",
        "headers": [
          "Counseling",
          "Basis of Rank",
          "Top Colleges Covered",
          "Domicile Requirement"
        ],
        "rows": [
          [
            "UGEAC (Phase 1)",
            "JEE Main NTA Percentile / Rank",
            "MIT Muzaffarpur, BCE Bhagalpur, BCE Bakhtiyarpur, Gaya",
            "Permanent resident of Bihar (or parents posted in Bihar)"
          ],
          [
            "BCECE (Phase 2)",
            "BCECE Entrance Exam",
            "Remaining vacant govt engineering seats after UGEAC",
            "Bihar residential certificate mandatory"
          ],
          [
            "33% Girls Reservation",
            "Horizontal State Quota",
            "Applies across all 38 Bihar govt engineering colleges",
            "Huge rank advantage for Bihar female candidates"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Counseling Complete Guide 2027",
        "href": "/josaa-counseling-complete-guide-2027-step-by-step"
      }
    },
    {
      "heading": "Document Verification & Mop-Up Offline Counseling in Patna",
      "paragraphs": [
        "UGEAC requires physical document verification at reporting centers (with original Class 10/12, Bihar Caste/Residential/EWS certificate, and JEE Main scorecard) before final admission confirmation."
      ],
      "formulaBox": {
        "label": "Bihar Girls 33% Quota Edge",
        "formula": "33% Horizontal Girls Reservation Across All 38 Bihar Govt Colleges = Top CSE Access",
        "example": "Female aspirants from Bihar can secure CSE at MIT Muzaffarpur or Bakhtiyarpur at much lower JEE Main percentiles."
      },
      "bullets": [
        {
          "lead": "Keep Bihar Residential Cert Ready",
          "text": "Caste, Income, and Residential certificates issued by Bihar Circle Officer/SDO are strictly checked."
        },
        {
          "lead": "Watch BCECEB Mop-Up",
          "text": "Offline Mop-Up rounds at IAS Bhawan Patna often release late vacant CSE/ECE seats."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I get admission to MIT Muzaffarpur or BCE Bhagalpur?",
      "answer": "Apply for UGEAC counseling conducted by BCECEB using your JEE Main score and valid Bihar residential/domicile documents."
    },
    {
      "question": "What is the annual tuition fee in Bihar government engineering colleges?",
      "answer": "Tuition fees in Bihar state government engineering colleges are nominal—typically just a few thousand rupees per year."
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
      "label": "JoSAA Official Counseling & Cutoff Ranks",
      "url": "https://josaa.nic.in/",
      "note": "Official opening and closing ranks for IITs, NITs, IIITs, and GFTIs."
    },
    {
      "label": "CSAB Special Round Portal",
      "url": "https://csab.nic.in/",
      "note": "Special round schedules and seat vacancy data."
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
