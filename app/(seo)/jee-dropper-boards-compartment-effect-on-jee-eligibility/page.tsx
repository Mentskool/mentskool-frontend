import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-boards-compartment-effect-on-jee-eligibility",
  "breadcrumbLabel": "Boards Compartment & JEE Eligibility",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper With Boards Compartment or Below 75%",
  "metaDescription": "Got a compartment or under 75% in Class 12 boards? Know the exact rules for JEE Main, NIT/IIIT 75% criteria, NIOS, and CBSE Improvement exams.",
  "keywords": [
    "boards compartment JEE eligibility",
    "below 75 percent in 12th JEE dropper",
    "CBSE improvement exam JEE 75 criteria"
  ],
  "h1": "JEE Dropper With Boards Compartment or Below 75%: Exact JoSAA & NTA Eligibility Rules",
  "readTime": "3 min read",
  "quickSummary": "Passing a compartment makes you eligible to write JEE Main, but entering NITs, IIITs, or IITs still requires meeting the 75% aggregate (or top-20 percentile) rule. Check whether you need 1-subject Improvement or all-5-subject Improvement.",
  "sections": [
    {
      "heading": "1. Compartment vs Under-75%: What Each Exam Allows",
      "paragraphs": [
        "First, you must pass all Class 12 subjects before JoSAA counseling—a pending compartment disqualifies you from NIT/IIIT/IIT admission.",
        "Second, for the 75% aggregate criteria (65% for SC/ST), check whether your board allows a single-subject improvement or requires all 5 subjects (for CBSE/NIOS rules, verify the latest JoSAA Information Brochure)."
      ],
      "table": {
        "caption": "Board Situation & Your Exact JEE Action Plan",
        "headers": [
          "Your Board Status",
          "Can You Give JEE Main?",
          "Can You Enter NIT / IIT?",
          "Action Required"
        ],
        "rows": [
          [
            "Compartment cleared + >=75% total",
            "Yes",
            "Yes",
            "Keep both marksheets safe for JoSAA verification"
          ],
          [
            "Passed all, but 68–74% (Gen/OBC/EWS)",
            "Yes",
            "Not via 75% unless Top-20%ile or Improved",
            "Appear for CBSE/State Improvement / NIOS On-Demand"
          ],
          [
            "Unresolved Compartment in May",
            "Can write exam, cannot take seat",
            "No",
            "Clear compartment before JoSAA seat reporting"
          ],
          [
            "SC / ST with >=65% aggregate",
            "Yes",
            "Yes",
            "65% threshold applies instead of 75%"
          ]
        ]
      },
      "mustRead": {
        "label": "CBSE Improvement Exam & JEE 75%",
        "href": "/jee-main-cbse-improvement-exam-eligibility-impact"
      }
    },
    {
      "heading": "2. Balancing Improvement Prep With JEE Drop Prep",
      "paragraphs": [
        "If you are appearing for CBSE/State Improvement in Physics, Chemistry, and Maths, your JEE prep already covers 85% of the concepts—just add 3 weeks of NCERT derivations and previous board papers in February.",
        "Also remember: colleges like DTU, NSUT, IIIT-Delhi, and state counseling colleges often require 60%–65% in PCM rather than 75% overall—always check their latest brochures as strong backups."
      ],
      "formulaBox": {
        "label": "75% Protection Check",
        "formula": "Clear All 5 Subjects + Meet 75% (or Top-20%ile / 65% SC-ST) = Full IIT/NIT Eligibility",
        "example": "Never ignore board registration deadlines in September–October of your drop year."
      },
      "bullets": [
        {
          "lead": "Check Top-20 Percentile List",
          "text": "Several state boards have a top-20 percentile cutoff below 75%—check JoSAA's official table for your passing year."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I appear for improvement in only 1–2 subjects for the 75% JEE criteria?",
      "answer": "CBSE allows improvement in one or more subjects as a private candidate, and JoSAA generally accepts updated marksheets from the same board—always verify the exact current-year JoSAA Business Rules PDF."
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
