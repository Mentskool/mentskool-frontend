import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "tnea-counseling-anna-university-cutoff-guide-2027",
  "breadcrumbLabel": "TNEA Counseling 2027 Guide",
  "examFocus": "JEE",
  "metaTitle": "TNEA Counseling 2027: Anna University, CEG, MIT & Cutoffs",
  "metaDescription": "Complete Tamil Nadu TNEA 2027 admission guide: 200-mark PCM cutoff calculation, CEG Guindy, MIT Chromepet, SSN, PSG Tech, and Tentative Allotment rules.",
  "keywords": [
    "TNEA counseling 2027",
    "Anna University CEG cutoff",
    "TNEA 200 cutoff calculation"
  ],
  "h1": "TNEA Counseling 2027: Anna University, CEG, MIT & Cutoffs (Out of 200)",
  "readTime": "3 min read",
  "quickSummary": "Unlike entrance-test states, Tamil Nadu Engineering Admissions (TNEA at tneaonline.org) admits students purely on Class 12 PCM marks scaled out of 200—unlocking CEG Guindy, MIT Chromepet, PSG Tech Coimbatore, and SSN without needing JEE Main.",
  "sections": [
    {
      "heading": "How the TNEA 200-Mark Cutoff Formula & Rounds Work",
      "paragraphs": [
        "Your TNEA Rank is built strictly from Class 12 Maths (100) + Physics/2 (50) + Chemistry/2 (50) = 200. Even 0.5 marks shifts thousands of ranks near the 190–199 top tier!"
      ],
      "table": {
        "caption": "TNEA 2027 Cutoff Formula & Top Institutes",
        "headers": [
          "Institute",
          "Typical OC/General Cutoff Band (/200)",
          "Key Highlights"
        ],
        "rows": [
          [
            "CEG Guindy (Anna Univ)",
            "195 – 199.5 (CSE/ECE)",
            "Flagship Tamil Nadu campus; ultra-low govt fee"
          ],
          [
            "MIT Chromepet (Anna Univ)",
            "193 – 198.5 (CSE/ECE/Aero)",
            "Strong Aero, ECE & IT placements"
          ],
          [
            "PSG Tech Coimbatore",
            "194 – 199 (CSE/ECE/Mech)",
            "Top autonomous aided/self-supporting industry links"
          ],
          [
            "SSN College of Engineering",
            "194 – 198.5 (CSE/IT/ECE)",
            "Top private autonomous campus (plus separate management test)"
          ]
        ]
      },
      "mustRead": {
        "label": "Anna University CEG Cutoff Guide",
        "href": "/anna-university-ceg-cutoff-tnea-counseling-guide"
      }
    },
    {
      "heading": "Tentative Allotment Options: Accept vs Upward Movement",
      "paragraphs": [
        "When TNEA gives you a Tentative Allotment in your rank round, you must choose 'Accept and Join' OR 'Accept and Upward' before 5 PM the next day—ignoring the portal forfeits your seat immediately!"
      ],
      "formulaBox": {
        "label": "TNEA Cutoff Score Formula",
        "formula": "TNEA Cutoff (/200) = Maths Marks (/100) + [Physics (/100) + Chemistry (/100)] / 2",
        "example": "Example: Maths 96, Physics 94, Chemistry 92 -> 96 + (94+92)/2 = 189.0 / 200."
      },
      "bullets": [
        {
          "lead": "Check 7.5% Govt School Quota",
          "text": "Students who studied Class 6–12 in Tamil Nadu government schools get dedicated 7.5% horizontal seats with full fee waiver."
        },
        {
          "lead": "Fill 50+ Choices in Your Round",
          "text": "TNEA separates candidates into 3–4 rank rounds—never fill just 5 choices in your 3-day choice window."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How is TNEA cutoff calculated out of 200?",
      "answer": "Add your Class 12 Mathematics mark out of 100 to the average of your Physics and Chemistry marks (Physics/2 + Chemistry/2 = 100), giving a total out of 200."
    },
    {
      "question": "Is JEE Main score required for TNEA Anna University?",
      "answer": "No—TNEA admissions to CEG, MIT, PSG Tech, and affiliated colleges are based purely on Class 12 PCM marks."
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
