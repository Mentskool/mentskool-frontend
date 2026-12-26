import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-cbse-improvement-exam-eligibility-impact",
  "breadcrumbLabel": "CBSE Improvement Exam & JEE 75%",
  "examFocus": "JEE",
  "metaTitle": "CBSE Improvement Exam for JEE 2027",
  "metaDescription": "Fell short of 75% in CBSE Class 12 boards? Complete guide to CBSE Improvement exams in 1 subject vs all subjects, JoSAA 2027 acceptance, and 2-marksheet rules.",
  "keywords": [
    "CBSE improvement exam JEE 75 percent",
    "two marksheets JoSAA improvement exam",
    "CBSE improvement exam IIT NIT eligibility"
  ],
  "h1": "CBSE Improvement Exam for JEE 2027: 75% Rule, JoSAA & Attempt Impact",
  "readTime": "3 min read",
  "quickSummary": "Scoring 98.5 percentile in JEE Main while landing at 72.4% in CBSE Class 12 boards is heartbreaking—unless you use the CBSE Improvement Exam cleanly! Know the crucial difference between July single-subject compartment/improvement vs next-year private improvement for JoSAA.",
  "sections": [
    {
      "heading": "CBSE Single-Subject vs Full-Improvement Rules for JoSAA 2027",
      "paragraphs": [
        "For IITs (JEE Advanced) and NITs/IIITs (JoSAA), you need >= 75% aggregate (65% for SC/ST) across 5 subjects (Physics, Chemistry, Maths, 1 Language, 1 other)—OR be in the Top 20 percentile of your board!"
      ],
      "table": {
        "caption": "CBSE Improvement Pathways & JoSAA Acceptance",
        "headers": [
          "Improvement Type",
          "When It Happens",
          "JoSAA / IIT Acceptance Rule (Verify 2027 Business Rules)"
        ],
        "rows": [
          [
            "CBSE July Single-Subject Improvement",
            "July of same passing year (1 subject only!)",
            "Accepted by JoSAA if updated result releases before reporting/deadlines (often tight—watch dates!)"
          ],
          [
            "Next-Year Private Improvement (1 or more subjects)",
            "Feb–March of following year (Drop Year)",
            "JoSAA accepts higher marks across original + improvement marksheet (check IIT vs NIT exact rule!)"
          ],
          [
            "Top-20 Percentile Route",
            "Same year result",
            "If your board's Top-20%ile cutoff is < 75% (common in some state boards), you qualify automatically!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Attempts & Age Limit 2027",
        "href": "/jee-main-number-of-attempts-allowed-age-limit-2027"
      }
    },
    {
      "heading": "Does Taking a CBSE Improvement Exam Reset Your JEE Attempt Count?",
      "paragraphs": [
        "NO! Your 3-year JEE Main and 2-year JEE Advanced eligibility clock is ALWAYS locked to the calendar year you FIRST passed Class 12—taking an improvement exam in 2027 does NOT give an extra 2029 JEE Advanced attempt."
      ],
      "formulaBox": {
        "label": "75% Aggregate Formula",
        "formula": "Aggregate % = (Physics + Chemistry + Maths + Best 1 Language + 1 Highest 5th Subject) / 5 >= 75%",
        "example": "If you had 6 subjects in CBSE, check whether replacing your lowest 5th subject with your 6th subject already crosses 75%!"
      },
      "bullets": [
        {
          "lead": "Check 6th-Subject Rule First!",
          "text": "JoSAA counts 5 subjects (P, C, M, 1 Lang, 1 Other)—sometimes your 6th subject pushes you over 75% automatically!"
        },
        {
          "lead": "Keep Both Original Marksheets Safe",
          "text": "Upload both original and improvement marksheets cleanly during JoSAA Round 1 verification."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does JoSAA accept two marksheets if I give CBSE improvement in 1 or 2 subjects?",
      "answer": "Historically JoSAA has allowed candidates who reappear in one or more subjects for improvement, taking the better marks in the reappeared subjects—always confirm the exact clause in the 2027 JoSAA Business Rules and JEE Advanced brochure."
    },
    {
      "question": "Does CBSE improvement exam reset my JEE Advanced 2 attempts?",
      "answer": "No—JEE attempt eligibility counts strictly from the year you first appeared and passed Class 12."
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
