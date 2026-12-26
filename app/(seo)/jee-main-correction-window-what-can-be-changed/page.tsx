import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-correction-window-what-can-be-changed",
  "breadcrumbLabel": "JEE Correction Window Editable Fields",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Correction Window 2027",
  "metaDescription": "Know before submitting: which fields (Category, City, Photo, 10th/12th) NTA lets you edit in the Correction Window vs locked Mobile/Email/Aadhaar.",
  "keywords": [
    "JEE Main correction window editable fields",
    "what can be changed in JEE correction window",
    "JEE Main form correction 2027"
  ],
  "h1": "JEE Main Correction Window 2027: Exact Fields You Can & Cannot Edit",
  "readTime": "3 min read",
  "quickSummary": "NTA opens a single, strict 2-to-3-day Correction Window after JEE Main registration closes—and once you hit Final Submit inside that window, ZERO further edits are allowed! Check this exact editable-vs-locked table so you don't make an irreversible mistake.",
  "sections": [
    {
      "heading": "Editable vs Locked Fields in NTA JEE Main Correction Window",
      "paragraphs": [
        "Remember that exact editable fields depend on whether you verified via Aadhaar or non-Aadhaar ID—Aadhaar-verified name/DOB/gender are often locked directly to UIDAI records!"
      ],
      "table": {
        "caption": "Typical NTA JEE Main Correction Window Permissions",
        "headers": [
          "Field Category",
          "Usually Editable?",
          "Important Condition"
        ],
        "rows": [
          [
            "Mobile Number, Email ID, Permanent/Present Address",
            "LOCKED (Cannot change!)",
            "Double-check email & phone twice BEFORE initial payment!"
          ],
          [
            "Candidate Name / Father / Mother Name",
            "Any ONE (if non-Aadhaar) or restricted under Aadhaar",
            "Must match Class 10 Marksheet word-for-word"
          ],
          [
            "Category (Gen / EWS / OBC / SC / ST) & PwD",
            "YES (Editable!)",
            "Extra fee charged automatically if moving reserved -> General"
          ],
          [
            "Exam City / Paper (B.Tech / B.Arch) / Medium",
            "YES (Paper & Medium/Cities per address)",
            "Adding Paper 2 charges extra paper fee"
          ],
          [
            "Class 10 / 12 Details, Photo & Signature",
            "YES",
            "Re-upload crisp white-BG photo if needed"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Admit Card & Aadhaar Name Mismatch Fix",
        "href": "/jee-main-admit-card-name-mismatch-with-aadhar-fix"
      }
    },
    {
      "heading": "Never Treat the Correction Window as a Free Pass for Sloppy Filling!",
      "paragraphs": [
        "Correction edits are allowed ONLY ONCE—if you click 'Save & Submit' after fixing your category and notice your signature was wrong 5 minutes later, the portal locks forever! Audit every single field on a checklist before clicking Final Submit."
      ],
      "formulaBox": {
        "label": "One-Shot Correction Rule",
        "formula": "Audit ALL Fields First -> Fix Everything Together -> Click Final Correction Submit ONLY Once!",
        "example": "Download the updated Confirmation Page PDF immediately after paying any differential fee."
      },
      "bullets": [
        {
          "lead": "Differential Fee = Mandatory",
          "text": "If switching SC -> General or adding B.Arch, your correction isn't saved until the extra fee succeeds."
        },
        {
          "lead": "Keep Active Phone & Email",
          "text": "Never use a temporary shopkeeper's email or SIM—they stay locked permanently."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I change my mobile number or email ID in the JEE Main correction window?",
      "answer": "No—NTA strictly locks Mobile Number, Email ID, and Address after initial submission, so always enter your permanent personal/parent contact details."
    },
    {
      "question": "Can I change my category from General to OBC-NCL or EWS in the correction window?",
      "answer": "Yes—historically NTA permits category updates during the 2-day Correction Window (verify the exact 2027 public notice for Aadhaar vs non-Aadhaar field rules)."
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
