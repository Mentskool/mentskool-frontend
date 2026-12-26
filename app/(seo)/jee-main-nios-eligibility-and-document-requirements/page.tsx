import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-nios-eligibility-and-document-requirements",
  "breadcrumbLabel": "NIOS Students JEE Eligibility",
  "examFocus": "JEE",
  "metaTitle": "NIOS Students JEE Main & Advanced Eligibility, State Quota ",
  "metaDescription": "Complete 2027 JEE eligibility guide for NIOS (National Institute of Open Schooling) students: IIT/NIT acceptance, State of Eligibility rule, and documents.",
  "keywords": [
    "NIOS eligibility for JEE Main 2027",
    "can NIOS students get admission in IIT NIT",
    "NIOS state of eligibility JoSAA"
  ],
  "h1": "NIOS Students JEE Main & Advanced Eligibility, State Quota & Document Guide (2027)",
  "readTime": "3 min read",
  "quickSummary": "Yes—students who pass Class 12 from NIOS (National Institute of Open Schooling) with Physics, Chemistry, and Mathematics are 100% eligible for JEE Main, JEE Advanced, IITs, NITs, and IIITs under JoSAA! Just pay careful attention to NIOS's unique State of Eligibility rule and 75% criteria.",
  "sections": [
    {
      "heading": "NIOS Rules for JEE Main, JEE Advanced & NIT Home State Quota",
      "paragraphs": [
        "NIOS is a recognized national board under the Ministry of Education—accepted equally alongside CBSE and ICSE by NTA and IITs."
      ],
      "table": {
        "caption": "NIOS JEE & JoSAA Key Rules (2027)",
        "headers": [
          "Rule Area",
          "NIOS Requirement",
          "Common Mistake to Avoid"
        ],
        "rows": [
          [
            "JEE Main & Advanced Eligibility",
            "Pass Class 12 NIOS with 5 subjects (P, C, M, 1 Lang, 1 Other)",
            "Ensure all 5 subjects are on a valid single/recognized pass cert"
          ],
          [
            "75% Board Criteria (JoSAA/IIT)",
            "Need >= 75% aggregate (65% SC/ST) or Top-20%ile",
            "Watch NIOS Top-20%ile cutoff carefully if < 75%"
          ],
          [
            "NIT 50% Home State Quota",
            "Decided by the State where your NIOS STUDY / EXAM CENTER is located!",
            "Do NOT pick your home state if your NIOS center was in another state!"
          ],
          [
            "Mandatory Documents at JoSAA",
            "NIOS Passing Cert + Migration + Marksheet + Study Center Proof",
            "Keep NIOS Hall Ticket / Study Center ID card safe for HS proof!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE State of Eligibility & Domicile Rules",
        "href": "/jee-main-state-eligibility-and-domicile-certificate-rules"
      }
    },
    {
      "heading": "Avoid Mixing Two Separate Boards Unnecessarily",
      "paragraphs": [
        "While NIOS On-Demand exams allow Transfer of Credit (TOC) in select scenarios, JoSAA verifying officers prefer clean single-board 5-subject NIOS marksheets—confirm TOC/dual-board acceptance in the 2027 JoSAA Business Rules before registering."
      ],
      "formulaBox": {
        "label": "NIOS Home-State Rule",
        "formula": "NIT 50% HS Quota = State of Your NIOS Study / Examination Center (Keep Admit Card Safe!)",
        "example": "Download and print your NIOS Exam Center details so Round 1 officers verify HS smoothly."
      },
      "bullets": [
        {
          "lead": "Keep 5 Valid Subjects",
          "text": "Verify you passed Physics, Chemistry, Maths, English/Language, and a 5th subject cleanly."
        },
        {
          "lead": "Prepare Practical Marks Early",
          "text": "Don't miss NIOS TMA (Tutor Marked Assignments) & Practical exams—they boost 75% aggregate easily!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are NIOS students eligible for IITs and NITs through JEE?",
      "answer": "Yes—NIOS is a government-recognized national board, and NIOS Class 12 PCM graduates meeting the 75% (or Top-20%ile) rule are fully eligible for IITs, NITs, IIITs, and GFTIs."
    },
    {
      "question": "Which state counts as Home State for NIOS students in JoSAA?",
      "answer": "For NIOS candidates, the State of Eligibility for NIT Home State quota is determined by the state in which their NIOS Study/Examination Center was located."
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
