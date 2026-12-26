import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-admit-card-download-and-exam-center-tips",
  "breadcrumbLabel": "JEE Admit Card & Center Tips",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Admit Card Download Issues & Exam-Center Tips (2027",
  "metaDescription": "Fix JEE Main 2027 admit card download errors, blurry photo/signature issues, City Intimation vs Admit Card confusion, and center-day logistics.",
  "keywords": [
    "JEE Main admit card download error",
    "JEE Main city intimation slip vs admit card",
    "JEE exam center tips 2027"
  ],
  "h1": "JEE Main Admit Card Download Issues & Exam-Center Tips (2027 Guide)",
  "readTime": "3 min read",
  "quickSummary": "Around 10 days before JEE Main, NTA releases the Advance City Intimation Slip—followed 3 days before the exam by the actual Admit Card. Knowing how to fix login/download glitches, missing barcodes, and center-visit logistics removes last-minute panic.",
  "sections": [
    {
      "heading": "City Intimation Slip vs Admit Card & Download Fixes",
      "paragraphs": [
        "Do NOT confuse the Advance City Intimation Slip with your Admit Card—exam centers will NOT let you inside with the City Slip!"
      ],
      "table": {
        "caption": "Admit Card Troubleshooting & Center Logistics",
        "headers": [
          "Issue",
          "What It Means",
          "Immediate Solution"
        ],
        "rows": [
          [
            "'Admit Card Not Allotted Yet'",
            "NTA releases admit cards in date-wise batches",
            "Wait 12–24 hrs; check your exact exam date batch on jeemain.nta.nic.in"
          ],
          [
            "Blank Photo / Missing Barcode",
            "Browser cache or pop-up blocker glitch",
            "Open in Incognito Chrome/Edge; save as PDF cleanly (not screenshot)"
          ],
          [
            "Wrong Photo / Signature / PwD Detail",
            "Portal mismatch or upload error",
            "Email/call NTA Helpline immediately with Application No + screenshot"
          ],
          [
            "Center 40+ km Away",
            "Outskirts iON Digital / CBT exam hubs",
            "Visit or map route 1 day prior; leave 2 hrs early on exam day"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Reporting Time & What to Carry",
        "href": "/jee-main-reporting-time-and-exam-center-what-to-carry"
      }
    },
    {
      "heading": "Self-Declaration (Undertaking) & Printing Rules",
      "paragraphs": [
        "Print 2 clean color/laser copies of ALL pages of the Admit Card on A4 paper. Fill the Self-Declaration / candidate photo / left-hand thumb impression cleanly as instructed—leave the candidate signature box blank to sign ONLY in front of the invigilator inside the lab!"
      ],
      "formulaBox": {
        "label": "Admit Card Signing Rule",
        "formula": "Paste Same Passport Photo + Left Thumb Print at Home -> Sign ONLY Inside Exam Hall!",
        "example": "Signing early in front of the wrong box is one of the most common invigilator objections."
      },
      "bullets": [
        {
          "lead": "Check Both Shifts Separately",
          "text": "Session 1 (January) and Session 2 (April) issue separate admit cards—download fresh each time."
        },
        {
          "lead": "Save PDF Locally + WhatsApp/Drive",
          "text": "Keep a backup PDF accessible in case you need an emergency print near the center."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is the JEE Main City Intimation Slip valid for exam entry?",
      "answer": "No—the City Intimation Slip only informs you of your exam city and date in advance. You must carry the official downloaded Admit Card with barcode/center address."
    },
    {
      "question": "Should I sign my JEE Main admit card before going to the center?",
      "answer": "No—only paste your passport photo and put your left-hand thumb impression (if instructed), and sign the admit card strictly in the presence of the invigilator inside the exam room."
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
