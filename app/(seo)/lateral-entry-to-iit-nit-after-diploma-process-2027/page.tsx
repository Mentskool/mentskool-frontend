import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "lateral-entry-to-iit-nit-after-diploma-process-2027",
  "breadcrumbLabel": "Diploma to IIT/NIT Lateral Entry",
  "examFocus": "JEE",
  "metaTitle": "Lateral Entry to IIT & NIT After Diploma",
  "metaDescription": "Honest truth about lateral entry into 2nd year B.Tech at IITs and NITs after a 3-year Polytechnic Diploma—plus top state govt colleges that DO offer lateral entry.",
  "keywords": [
    "lateral entry to IIT NIT after diploma",
    "BTech after diploma IIT NIT",
    "JELET LEET OJEE lateral entry 2027"
  ],
  "h1": "Lateral Entry to IIT & NIT After Diploma: Process, Reality & Options (2027)",
  "readTime": "4 min read",
  "quickSummary": "Many polytechnic students assume they can enter 2nd-year B.Tech at IITs or NITs directly via a lateral entry test—only to find out late that regular 4-year B.Tech seats at IITs and NITs do NOT offer 2nd-year lateral entry! Here is the exact truth and your real pathways.",
  "sections": [
    {
      "heading": "IIT / NIT Lateral Entry Truth vs State Govt Lateral Entry",
      "paragraphs": [
        "While IITs and NITs do not admit diploma holders directly into 2nd-year B.Tech, premier state government colleges (like DTU, Jadavpur University, COEP, VJTI, IET Lucknow) reserve 10% supernumerary seats specifically for 2nd-year Lateral Entry!"
      ],
      "table": {
        "caption": "Where Diploma Holders Can Enter 2nd-Year B.Tech Directly",
        "headers": [
          "Institute Tier",
          "2nd-Year Lateral Entry?",
          "Exact Route / Exam"
        ],
        "rows": [
          [
            "IITs & NITs",
            "NO (Must start in 1st yr via JEE)",
            "Can write JEE Main/Adv for 1st-year B.Tech entry (check rules!)"
          ],
          [
            "IIIT Hyderabad (LEEE)",
            "YES (Special 4-yr Dual Degree)",
            "Via IIIT-H LEEE exam for B.Tech/MS lateral entry"
          ],
          [
            "Delhi (DTU / NSUT / IP)",
            "YES (10% Lateral Quota)",
            "CUET / University Lateral Entry counseling"
          ],
          [
            "WB (JU) / MH (COEP/VJTI) / UP / OD",
            "YES (10% Supernumerary)",
            "JELET (WB), MHT-CET Direct 2nd Year (MH), UPTAC-LE, OJEE-LE"
          ]
        ]
      },
      "mustRead": {
        "label": "Can I Write JEE After Diploma?",
        "href": "/can-i-write-jee-after-diploma-eligibility-rules"
      }
    },
    {
      "heading": "How to Target Top Colleges After a 3-Year Diploma",
      "paragraphs": [
        "Option 1: Ace your state's Lateral Entry exam (JELET for Jadavpur, Direct 2nd-Year CAP for COEP/VJTI, or CUET-LE for DTU) to enter 2nd year directly—saving 1 full year! Option 2: Write JEE Main for 1st-year admission at NITs/IIITs/IITs (note IIT eligibility nuances!)."
      ],
      "formulaBox": {
        "label": "Best Diploma-to-BTech Shortcut",
        "formula": "State Lateral Entry Exam (JELET / MH-DSE / DTU-LE) -> Direct 2nd Year at Tier-1 State Govt",
        "example": "Scoring top 100 in your state lateral entry exam gives IIT/NIT-level placements in just 3 more years."
      },
      "bullets": [
        {
          "lead": "Verify JEE Adv Diploma Rule",
          "text": "AICTE-approved 3-year diploma holders can appear in JEE Main/Advanced for 1st-year IIT/NIT admission—verify exact brochure eligibility."
        },
        {
          "lead": "Check IIIT-H LEEE",
          "text": "IIIT Hyderabad's LEEE is one of India's finest lateral routes for diploma/BSc students."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can diploma students get direct 2nd-year lateral entry into IIT or NIT?",
      "answer": "No—IITs and NITs do not offer 2nd-year lateral entry B.Tech admissions; diploma holders must appear for JEE to enter 1st year, or use state lateral entry exams for premier state govt universities like DTU, Jadavpur, COEP, and VJTI."
    },
    {
      "question": "Which top engineering colleges accept 2nd-year lateral entry after diploma?",
      "answer": "DTU, NSUT, Jadavpur University (via JELET), COEP Pune & VJTI Mumbai (via Maharashtra Direct Second Year CAP), and IET Lucknow (via UPTAC-LE) all admit diploma holders directly into 2nd year."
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
