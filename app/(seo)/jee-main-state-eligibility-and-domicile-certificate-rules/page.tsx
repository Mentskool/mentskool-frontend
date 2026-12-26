import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-state-eligibility-and-domicile-certificate-rules",
  "breadcrumbLabel": "JEE State Eligibility Rules",
  "examFocus": "JEE",
  "metaTitle": "JEE Main State of Eligibility & Domicile Rules",
  "metaDescription": "Clear up the #1 JEE Main form confusion: your State of Eligibility for NIT 50% Home State quota depends on your Class 12 school—NOT your birth state or Aadhaar.",
  "keywords": [
    "JEE Main state of eligibility",
    "NIT home state quota rules",
    "domicile vs state of eligibility JEE"
  ],
  "h1": "JEE Main State of Eligibility & Domicile Rules: Avoid Losing NIT 50% HS Quota",
  "readTime": "3 min read",
  "quickSummary": "Every year, thousands of JEE aspirants accidentally select their birth state or parents' hometown instead of their Class 12 school state in the JEE Main application form—triggering document rejection during JoSAA Round 1! Here is the exact rule.",
  "sections": [
    {
      "heading": "State of Eligibility (Class 12 School) vs Domicile Certificate",
      "paragraphs": [
        "For all 31 NITs (except specific special-territory exceptions), 50% of seats are reserved under Home State (HS) quota—and HS is locked strictly by where you PASSED Class 12."
      ],
      "table": {
        "caption": "Common State of Eligibility Scenarios in JEE Main / JoSAA",
        "headers": [
          "Your Situation",
          "Official State of Eligibility",
          "Common Mistake to Avoid"
        ],
        "rows": [
          [
            "Born in Bihar, studied Class 12 in Kota (Rajasthan)",
            "RAJASTHAN (NIT Jaipur HS quota)",
            "Do NOT enter Bihar! Your 12th school state decides"
          ],
          [
            "Studied 12th in Delhi, parents live in Noida (UP)",
            "DELHI (NIT Delhi + JAC 85% HS quota)",
            "Do NOT enter UP—12th school address controls it"
          ],
          [
            "Improvement / Private Candidate in same state",
            "State where you originally passed Class 12",
            "Keep original passing marksheet state"
          ],
          [
            "NIOS Open Schooling Class 12",
            "State where your NIOS Exam Center was located",
            "Verify study/exam center state on NIOS certificate"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Document Verification Checklist 2027",
        "href": "/josaa-document-verification-checklist-2027"
      }
    },
    {
      "heading": "Do You Need a State Domicile Certificate for NIT Home State Quota?",
      "paragraphs": [
        "No separate Tehsildar Domicile Certificate is required for NIT Home State quota in JoSAA—your Class 12 Marksheet showing school name & state serves as official proof! (State counselings like MHT-CET, WBJEE, or OJEE DO require domicile separately.)"
      ],
      "formulaBox": {
        "label": "The Class-12 School Rule",
        "formula": "NIT 50% Home State Quota = State Where Your Class 12 School Is Physically Located",
        "example": "Note: Only exception is certain UT/special cases (e.g., Ladakh/Daman/Andaman)—check JoSAA Business Rules."
      },
      "bullets": [
        {
          "lead": "Double-Check Before Locking Form",
          "text": "Correcting State of Eligibility after JEE Main closes requires formal JoSAA Round 1 verification queries."
        },
        {
          "lead": "Kota Students Benefit",
          "text": "Studying Class 12 in Kota gives you Rajasthan HS quota (MNIT Jaipur), not your birth state."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which state is my State of Eligibility if I studied Class 12 in Kota?",
      "answer": "Rajasthan—your JEE Main State of Eligibility (and NIT Home State quota) is strictly the state from which you passed your Class 12 qualifying examination."
    },
    {
      "question": "Does JoSAA require a Domicile Certificate for NIT Home State quota?",
      "answer": "No—your Class 12 passing certificate/marksheet mentioning the school state is sufficient proof for JoSAA Home State quota."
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
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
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
