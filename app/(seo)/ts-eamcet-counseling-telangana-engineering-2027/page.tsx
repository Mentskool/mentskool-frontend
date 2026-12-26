import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "ts-eamcet-counseling-telangana-engineering-2027",
  "breadcrumbLabel": "TS EAMCET (TG EAPCET) Guide 2027",
  "examFocus": "JEE",
  "metaTitle": "TS EAMCET (TG EAPCET) Counseling 2027",
  "metaDescription": "Complete 2027 Telangana TG EAPCET counseling guide: slot booking, certificate verification, web options, JNTUH, Osmania Univ, CBIT, and Vasavi cutoffs.",
  "keywords": [
    "TS EAMCET counseling 2027",
    "TG EAPCET web options JNTUH CBIT",
    "Telangana engineering counseling"
  ],
  "h1": "TS EAMCET (TG EAPCET) Counseling 2027: JNTUH, OU, CBIT & VNRVJIET Guide",
  "readTime": "3 min read",
  "quickSummary": "TSCHE conducts TG EAPCET (formerly TS EAMCET) counseling at tgeapcet.nic.in for Telangana's premier campuses—JNTU Hyderabad, Osmania University (OUCE), CBIT, VNR VJIET, Vasavi, and GRIET. Follow the slot-booking and self-reporting sequence carefully to protect your seat.",
  "sections": [
    {
      "heading": "TG EAPCET 2027 Phases & Top Hyderabad Campuses",
      "paragraphs": [
        "Telangana uses physical Help Line Center (HLC) slot verification in Phase 1 for most candidates—book your nearest HLC date on Day 1 before morning slots fill up."
      ],
      "table": {
        "caption": "TG EAPCET 2027 Phases & Flagship Colleges",
        "headers": [
          "Phase / College",
          "Key Detail",
          "What to Watch"
        ],
        "rows": [
          [
            "Slot Booking & HLC Verification",
            "Book date/time -> bring originals to HLC",
            "Complete BEFORE Web Options window opens"
          ],
          [
            "Phase 1, Phase 2 & Final Phase",
            "Can modify Web Options freshly in Phase 2/Final",
            "Pay tuition + Self-Report online to keep Phase 1 seat"
          ],
          [
            "JNTUH & OUCE (Hyderabad)",
            "Top state govt campuses; ultra-low tuition",
            "Strong core & tech alumni network"
          ],
          [
            "CBIT, VNR VJIET & Vasavi",
            "Top private autonomous Hyderabad campuses",
            "High Hyderabad IT placement ecosystem"
          ]
        ]
      },
      "mustRead": {
        "label": "AP EAMCET Counseling Guide 2027",
        "href": "/ap-eamcet-counseling-top-colleges-cutoff-2027"
      }
    },
    {
      "heading": "Phase 1 Self-Reporting vs Sliding to Final Phase",
      "paragraphs": [
        "If you want to participate in Phase 2 or Final Phase while keeping your Phase 1 seat safe, pay the displayed tuition fee online and download the Joining Report within the Phase 1 deadline!"
      ],
      "formulaBox": {
        "label": "Telangana 85% Local Rule",
        "formula": "4 Years Study in Local Region (OU/AU/SVU rules) -> Check Latest 2027 GO",
        "example": "Keep Class 6–12 Bonafide / Study Certificates organized in order for HLC verification."
      },
      "bullets": [
        {
          "lead": "Compare CBIT/VNR vs NIT Core",
          "text": "Hyderabad CSE at CBIT/VNR often beats distant lower-NIT non-core branches for pure software placements."
        },
        {
          "lead": "Internal Sliding Option",
          "text": "After Final Phase, watch internal branch sliding inside your allotted college."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I change my Web Options in TG EAPCET Phase 2?",
      "answer": "Yes—TG EAPCET allows you to exercise fresh Web Options in Phase 2 and Final Phase to upgrade your Phase 1 seat."
    },
    {
      "question": "Which are the best private colleges under TS EAMCET?",
      "answer": "CBIT, VNR VJIET, Vasavi College of Engineering, and GRIET in Hyderabad consistently lead placements under TG EAPCET."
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
