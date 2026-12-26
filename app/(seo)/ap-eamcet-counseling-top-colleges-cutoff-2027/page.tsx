import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "ap-eamcet-counseling-top-colleges-cutoff-2027",
  "breadcrumbLabel": "AP EAMCET (EAPCET) Guide 2027",
  "examFocus": "JEE",
  "metaTitle": "AP EAMCET (EAPCET) Counseling 2027",
  "metaDescription": "Complete 2027 AP EAPCET counseling guide: certificate verification, web options entry, AU Visakhapatnam, JNTUK Kakinada, JNTUA, and fee reimbursement.",
  "keywords": [
    "AP EAMCET counseling 2027",
    "AP EAPCET web options AU JNTUK",
    "Andhra Pradesh engineering counseling"
  ],
  "h1": "AP EAMCET (EAPCET) Counseling 2027: AU, JNTUK, SVU & Top College Cutoffs",
  "readTime": "3 min read",
  "quickSummary": "APSCHE conducts AP EAPCET (formerly EAMCET) web counseling at eapcet-sche.aptonline.in for Andhra University (AU) Visakhapatnam, JNTU Kakinada, JNTU Anantapur, SVU Tirupati, and top autonomous private campuses like GVP, VRSEC, and RVR&JC.",
  "sections": [
    {
      "heading": "Step-by-Step AP EAPCET 2027 Web Counseling Flow",
      "paragraphs": [
        "Unlike JoSAA, AP EAPCET handles certificate verification first (online or at Help Line Centers for special categories), followed by unlimited Web Options entry before locking."
      ],
      "table": {
        "caption": "AP EAPCET Top Universities & Counseling Steps",
        "headers": [
          "Stage / Institute",
          "What Happens / Highlight",
          "Critical Check"
        ],
        "rows": [
          [
            "1. Fee Payment & Doc Verification",
            "Online verification (HLC only if query/NCC/CAP/Sports)",
            "Check 'Verification Status' before Web Options open"
          ],
          [
            "2. Web Options Entry",
            "Add unlimited College+Branch codes in priority order",
            "Freeze options carefully before cutoff evening"
          ],
          [
            "AU College of Engg (Visakhapatnam)",
            "Top AP state govt campus; low fee + strong legacy",
            "Check Local (AU/SVU) region rules"
          ],
          [
            "JNTUK Kakinada / GVP / VRSEC",
            "Leading CSE/ECE hubs across AP",
            "Check Jagananna Vidya Deevena / fee waiver eligibility"
          ]
        ]
      },
      "mustRead": {
        "label": "TS EAMCET Telangana Counseling 2027",
        "href": "/ts-eamcet-counseling-telangana-engineering-2027"
      }
    },
    {
      "heading": "Local Region (AU vs SVU) & Self-Reporting Rules",
      "paragraphs": [
        "When allotted a seat, you MUST complete BOTH 'Online Self-Reporting' AND physical college reporting within the stipulated window—missing either step cancels your seat automatically!"
      ],
      "formulaBox": {
        "label": "Double Reporting Rule",
        "formula": "Online Self-Reporting Download + Physical College Reporting = Confirmed AP Seat",
        "example": "Even if planning to slide in Final Phase, report as instructed in Phase 1."
      },
      "bullets": [
        {
          "lead": "Save Printable Web Options",
          "text": "Print/save your locked Web Options PDF before the portal freezes."
        },
        {
          "lead": "Verify Category & EWS Certs",
          "text": "Keep valid AP MeeSeva Caste/EWS/Income certificates ready before registration."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How is AP EAPCET rank calculated?",
      "answer": "AP EAPCET rank is determined from your AP EAPCET normalized entrance score (confirm latest 2027 AP govt Inter-weightage policy in the official notification)."
    },
    {
      "question": "Do I have to report physically after AP EAPCET Phase 1 allotment?",
      "answer": "Yes—after online self-reporting, you must submit your joining report at the allotted college within the notified Phase 1 dates."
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
