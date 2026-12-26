import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-qualifying-cutoff-for-jee-advanced-category-wise",
  "breadcrumbLabel": "JEE Adv Qualifying Cutoff by Category",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Qualifying Cutoff for JEE Advanced 2027",
  "metaDescription": "Exact category-wise breakdown of JEE Main 2027 qualifying cutoffs for JEE Advanced across General, EWS, OBC-NCL, SC, ST, and PwD.",
  "keywords": [
    "JEE Main qualifying cutoff for JEE Advanced category wise",
    "OBC EWS SC ST cutoff JEE Advanced",
    "JEE Main cutoff 2027 category wise"
  ],
  "h1": "JEE Main Qualifying Cutoff for JEE Advanced 2027 (Category-Wise Percentiles)",
  "readTime": "3 min read",
  "quickSummary": "Only the top ~2,50,000 candidates from JEE Main qualify to write JEE Advanced—split across Central reservation quotas. Knowing your exact category's safe percentile cushion lets you lock IIT eligibility in Session 1 (January) itself.",
  "sections": [
    {
      "heading": "2027 Safe Target Percentiles vs Recent Qualifying Cutoffs",
      "paragraphs": [
        "Notice how PwD candidates across all categories qualify at a minimal ~0.001–0.1 percentile floor whenever seat slots fill—verify valid UDID/PwD Appendix docs early."
      ],
      "table": {
        "caption": "Category-Wise JEE Advanced Qualifying Cutoffs",
        "headers": [
          "Category",
          "Recent Qualifying Band",
          "Safe 2027 Target %ile",
          "Approx Slots in 2.5L Pool"
        ],
        "rows": [
          [
            "General (UR)",
            "~91.0 – 93.5 %ile",
            "94.5+ %ile (~115–135 marks)",
            "~1,01,250"
          ],
          [
            "GEN-EWS",
            "~75.6 – 81.5 %ile",
            "83.0+ %ile",
            "~25,000"
          ],
          [
            "OBC-NCL",
            "~73.6 – 80.0 %ile",
            "82.0+ %ile",
            "~67,500"
          ],
          [
            "SC",
            "~52.0 – 61.5 %ile",
            "64.0+ %ile",
            "~37,500"
          ],
          [
            "ST",
            "~37.2 – 48.0 %ile",
            "50.0+ %ile",
            "~18,750"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Registration Process 2027",
        "href": "/jee-advanced-aab-registration-fee-and-process-2027"
      }
    },
    {
      "heading": "Remember: Category Must Match Central Format Before JoSAA",
      "paragraphs": [
        "If you qualify JEE Advanced using OBC-NCL or EWS reservation at 84%ile (below General's ~93%ile) and later fail to produce a valid post-April 1 Central certificate, you lose BOTH your JEE Advanced seat and General eligibility!"
      ],
      "formulaBox": {
        "label": "Dual-Safety Rule",
        "formula": "Even Reserved Candidates: Aim >= 94%ile So You Qualify Under Open Merit Too!",
        "example": "Never rely narrowly on a 1-percentile margin when shift difficulty fluctuates."
      },
      "bullets": [
        {
          "lead": "Check Both Jan & Apr",
          "text": "Your highest NTA Score across both sessions determines qualification."
        },
        {
          "lead": "Register Within 7 Days",
          "text": "Qualifying doesn't auto-register you—apply on jeeadv.ac.in immediately after April results."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is the JEE Main cutoff for OBC-NCL higher or lower than GEN-EWS?",
      "answer": "In recent JEE Main cycles, GEN-EWS and OBC-NCL qualifying percentiles have sat very close to each other (around 79–81.5 percentile)."
    },
    {
      "question": "Do I need to qualify in Session 2 if I already scored 96 percentile in Session 1?",
      "answer": "No—your higher Session 1 percentile (96%ile) already qualifies you for JEE Advanced, even if Session 2 goes slightly lower."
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
    },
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
