import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-sc-st-cutoff-percentile-category-analysis",
  "breadcrumbLabel": "SC & ST JEE Main Cutoff Analysis",
  "examFocus": "JEE",
  "metaTitle": "JEE Main SC & ST Cutoff Percentile Analysis 2027",
  "metaDescription": "Realistic 2027 JEE Main percentile & rank benchmarks for SC (15%) and ST (7.5%) candidates—from JEE Advanced qualifying to Top-5 NIT CSE & core branches.",
  "keywords": [
    "JEE Main SC ST cutoff percentile 2027",
    "SC ST percentile for NIT CSE",
    "JEE Main SC ST cutoff marks"
  ],
  "h1": "JEE Main SC & ST Cutoff Percentile Analysis 2027: Qualifying vs NIT Seats",
  "readTime": "3 min read",
  "quickSummary": "Under Central 15% SC and 7.5% ST quotas in JEE Main and JoSAA, clearing the qualifying percentile (~60%ile SC / ~47%ile ST) opens JEE Advanced eligibility—yet securing strong NIT CSE/ECE branches still demands focused 88–97+ percentile preparation.",
  "sections": [
    {
      "heading": "SC & ST Realistic Percentile Targets: Qualifying vs Top NITs",
      "paragraphs": [
        "Notice how huge the gap is between simply qualifying JEE Advanced vs winning a Top-10 NIT CSE seat—set your mock target on the NIT/IIT admission column!"
      ],
      "table": {
        "caption": "2027 SC & ST Percentile Benchmarks (Other State)",
        "headers": [
          "Target Milestone",
          "SC (15% Quota)",
          "ST (7.5% Quota)"
        ],
        "rows": [
          [
            "Qualify JEE Advanced",
            "~52 – 62 %ile (~65+ safe)",
            "~40 – 48 %ile (~52+ safe)"
          ],
          [
            "Any NIT Core Branch (OS / CSAB)",
            "~83 – 88 %ile",
            "~75 – 83 %ile"
          ],
          [
            "Mid-NIT CSE / Top-10 NIT ECE",
            "~91 – 95 %ile",
            "~86 – 92 %ile"
          ],
          [
            "Top-5 NIT CSE (Trichy/Surathkal/Warangal)",
            "~96.5 – 98.5+ %ile",
            "~94.0 – 97.2+ %ile"
          ]
        ]
      },
      "mustRead": {
        "label": "IIT Fee Structure & Waivers 2027",
        "href": "/iit-fee-structure-scholarship-and-loan-options-2027"
      }
    },
    {
      "heading": "Why Mastering Chemistry + High-ROI Physics Unlocks 94+%ile Easily",
      "paragraphs": [
        "Just scoring 110–130 marks out of 300 (~92–95 percentile) puts SC/ST aspirants into elite NIT CSE/ECE seats AND gives 100% IIT tuition waivers! Lock NCERT Chemistry + 15 high-weightage Physics/Maths chapters cleanly."
      ],
      "formulaBox": {
        "label": "SC/ST Excellence Target",
        "formula": "Aim >= 92–95%ile (~110–135 Marks) -> Unlocks Top-10 NIT CSE/Circuital + Full 100% IIT/NIT Tuition Waiver!",
        "example": "Never settle for just clearing the ~50–60%ile qualifying line."
      },
      "bullets": [
        {
          "lead": "65% Board Criteria",
          "text": "SC/ST candidates need 65% (instead of 75%) in Class 12 boards for IITs/NITs under JoSAA."
        },
        {
          "lead": "100% Tuition Waiver",
          "text": "All SC/ST students receive 100% academic tuition waiver at every IIT and NIT regardless of income."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What percentile does an SC student need for CSE in a top NIT?",
      "answer": "For Top-10 NIT CSE under Other State Gender-Neutral quota, SC candidates generally need roughly 94.5 to 98.5+ percentile depending on the specific NIT."
    },
    {
      "question": "What is the Class 12 board percentage requirement for SC/ST in JoSAA?",
      "answer": "SC and ST candidates require 65% aggregate marks in Class 12 (compared to 75% for General/OBC/EWS) or to be in their board's Top 20 percentile."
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
