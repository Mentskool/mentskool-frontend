import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-200-marks-percentile-and-iit-nit-chances",
  "breadcrumbLabel": "200 Marks in JEE Main Chances",
  "examFocus": "JEE",
  "metaTitle": "200 Marks in JEE Main: Expected Percentile, Top NITs & IIT",
  "metaDescription": "What 200/300 in JEE Main unlocks in 2027: 98.8–99.6+ percentile, NIT Trichy/Surathkal/Warangal circuital, IIIT Allahabad, DTU/NSUT, and IIT prep.",
  "keywords": [
    "200 marks in JEE Main percentile",
    "200 marks NIT CSE chances",
    "200 marks JEE Main 2027"
  ],
  "h1": "200 Marks in JEE Main: Expected Percentile, Top NITs & IIT Adv Readiness",
  "readTime": "3 min read",
  "quickSummary": "Hitting 200 out of 300 in JEE Main puts you into the elite top 0.4% to 1.2% nationwide (~98.8 to 99.65 percentile)! At 200 marks, your NIT/IIIT seat is 100% locked—freeing you to chase Top-2,000 AIR in JEE Advanced without fear.",
  "sections": [
    {
      "heading": "200 Marks Percentile, Rank & Top College Options",
      "paragraphs": [
        "In a moderate or tough shift, 200 marks easily lands inside AIR 5,000–12,000, opening CSE/ECE at top NITs, IIIT Allahabad, and DTU/NSUT."
      ],
      "table": {
        "caption": "200/300 Marks College & Percentile Outcomes",
        "headers": [
          "Shift Difficulty",
          "Approx Percentile",
          "Approx CRL Rank",
          "Top College Options (General OS)"
        ],
        "rows": [
          [
            "Tough Shift",
            "~99.45 – 99.75 %ile",
            "~3,500 – 7,800",
            "Top-3 NIT ECE / Top-5 NIT CSE, IIIT-H (borderline)/IIIT-A IT"
          ],
          [
            "Moderate Shift",
            "~99.05 – 99.40 %ile",
            "~8,500 – 13,500",
            "Top-10 NIT CSE/ECE, NIT Trichy/Surathkal Mech/EE, DTU/NSUT CSE (HS)"
          ],
          [
            "Very Easy Shift",
            "~98.50 – 98.95 %ile",
            "~15,000 – 21,000",
            "Mid-NIT CSE, Top-5 NIT Core/Chem, IIIT Gwalior/Lucknow CSE"
          ]
        ]
      },
      "mustRead": {
        "label": "What Percentile Guarantees NIT (General)?",
        "href": "/what-percentile-guarantees-nit-admission-general-category"
      }
    },
    {
      "heading": "Pivot Immediately to JEE Advanced Mode Once You Hit 200+ in January!",
      "paragraphs": [
        "If you score 200+ in January Session 1, do NOT burn March grinding easy JEE Main memory formulas—your NIT backup is already secure! Shift 80% of your daily hours straight to JEE Advanced multi-concept papers and Paper 1 + Paper 2 stamina."
      ],
      "formulaBox": {
        "label": "The 200-Mark Pivot Rule",
        "formula": "200+ in Jan -> Top NIT Locked -> Pivot 80% Effort to JEE Advanced (12-Week Sprint!)",
        "example": "Only spend the final 10 days before April lightly refreshing for a 99.7+%ile bonus."
      },
      "bullets": [
        {
          "lead": "Check IIIT Hyderabad / BITSAT",
          "text": "At 200+ JEE Main level, you are also prime competition for BITSAT Pilani CSE and IIIT-H."
        },
        {
          "lead": "Protect Paper 2 Stamina",
          "text": "Start 6-hour Sunday JEE Advanced simulations right away."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get CSE in NIT Trichy or Surathkal with 200 marks in JEE Main?",
      "answer": "In a tough shift (99.6+ percentile), yes—especially with Home State or Female-Only quotas; in moderate/easy shifts (~98.8–99.3%ile), 200 marks secures ECE/EE at top-3 NITs and CSE at mid-to-top-10 NITs/IIITs."
    },
    {
      "question": "Does 200 marks in JEE Main guarantee an IIT seat?",
      "answer": "No—IIT admissions depend solely on your JEE Advanced rank, though scoring 200+ in JEE Main shows strong fundamentals for cracking JEE Advanced."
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
