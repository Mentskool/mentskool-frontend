import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mht-cet-counseling-cap-round-explained-2027",
  "breadcrumbLabel": "MHT-CET CAP Rounds 2027",
  "examFocus": "JEE",
  "metaTitle": "MHT-CET Counseling CAP Rounds Explained 2027",
  "metaDescription": "Master Maharashtra MHT-CET 2027 CAP Rounds 1, 2 & 3: Scrutiny/e-SC verification, Auto-Freeze vs Betterment rules, All-India JEE Main quota, and TFWS.",
  "keywords": [
    "MHT CET counseling CAP round 2027",
    "COEP VJTI cutoff MHT CET",
    "Auto Freeze vs Betterment MHT CET"
  ],
  "h1": "MHT-CET Counseling CAP Rounds Explained 2027: COEP, VJTI, SPIT & PICT",
  "readTime": "3 min read",
  "quickSummary": "Maharashtra CET Cell conducts Centralized Admission Process (CAP) Rounds 1, 2, and 3 for COEP Tech Pune, VJTI Mumbai, ICT Mumbai, SPIT, PICT, and Walchand Sangli. Understanding Auto-Freeze vs Self-Freeze vs Betterment prevents accidental seat lockouts.",
  "sections": [
    {
      "heading": "MHT-CET 2027 CAP Round Rules & Seat Types",
      "paragraphs": [
        "CAP seats are split into Home University (70%), Other Than Home University (30%), and All-India Quota (15% of unaided private seats via JEE Main / MHT-CET)."
      ],
      "table": {
        "caption": "MHT-CET CAP Willingness Rules",
        "headers": [
          "Allotment Status",
          "CAP Rule",
          "What You Must Do"
        ],
        "rows": [
          [
            "Choice #1 Allotted (Round 1/2)",
            "AUTO-FREEZE automatically!",
            "Cannot go to next CAP round—must accept & report to college"
          ],
          [
            "Choice #2 or Lower (Round 1/2)",
            "Choose FREEZE or BETTERMENT (Not Freeze)",
            "Pay Rs 1,000 seat acceptance fee & opt Betterment to upgrade"
          ],
          [
            "Round 3 Allotment",
            "Final CAP Round",
            "Report to allotted college or target Institutional/ACAP Spot Rounds"
          ],
          [
            "All-India Seats (Private/Autonomous)",
            "Uses JEE Main CRL (often preferred over CET)",
            "Register with BOTH JEE Main & MHT-CET scorecards if eligible"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Freeze vs Float vs Slide Explained",
        "href": "/josaa-seat-allotment-freeze-float-slide-explained"
      }
    },
    {
      "heading": "Critical Trap: The Choice #1 Auto-Freeze Rule",
      "paragraphs": [
        "If you put a safe college at #1 and get it in Round 1, CET Cell AUTO-FREEZES your seat immediately—you lose all access to CAP Round 2 and Round 3! Always order true top dream branches (COEP/VJTI CSE) at #1–#10."
      ],
      "formulaBox": {
        "label": "E-Scrutiny vs Physical Scrutiny",
        "formula": "Complete FC Document Verification First -> Only Then Can You Fill CAP Option Form",
        "example": "Missing the 7-day FC verification window disqualifies you from all CAP rounds."
      },
      "bullets": [
        {
          "lead": "Check Non-Creamy Layer Validity",
          "text": "Maharashtra OBC/SBC/NT/VJ candidates need valid Non-Creamy Layer (NCL) certificate up to March 31 of the next year."
        },
        {
          "lead": "Apply for Institute ACAP Rounds",
          "text": "SPIT, PICT, and DJ Sanghvi run separate merit-based Institutional & Vacancy rounds after CAP 3."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What does Auto-Freeze mean in MHT-CET CAP Round 1?",
      "answer": "If you are allotted your #1 preference choice in Round 1 or Round 2, the system automatically freezes your seat and removes you from subsequent CAP upgrade rounds."
    },
    {
      "question": "Can outside-Maharashtra students apply for COEP or VJTI via MHT-CET?",
      "answer": "COEP and VJTI are government-aided state institutes where seats go to Maharashtra state candidates; outside-Maharashtra students can target private/unaided colleges under All-India (15%) seats via JEE Main."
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
