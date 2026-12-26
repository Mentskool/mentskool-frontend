import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-admit-card-name-mismatch-with-aadhar-fix",
  "breadcrumbLabel": "JEE Name Mismatch With Aadhaar Fix",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Admit Card Name Mismatch With Aadhaar",
  "metaDescription": "Fix spelling, middle-name, or initial mismatches between your JEE Main Admit Card, Class 10 Marksheet, and Aadhaar card without losing your exam.",
  "keywords": [
    "JEE Main name mismatch with Aadhar",
    "spelling mistake JEE Main admit card",
    "Aadhaar Class 10 name mismatch JEE"
  ],
  "h1": "JEE Main Admit Card Name Mismatch With Aadhaar: Instant Exam-Day & Form Fixes",
  "readTime": "3 min read",
  "quickSummary": "A missing middle name on Aadhaar, 'Kr.' vs 'Kumar' on Class 10, or swapped first/last name on your JEE Admit Card triggers unnecessary panic right before test day. Follow this exact protocol depending on whether your exam is 30 days away or tomorrow morning.",
  "sections": [
    {
      "heading": "Step-by-Step Resolution by How Much Time Is Left",
      "paragraphs": [
        "Remember the permanent legal hierarchy: Class 10 Marksheet = Master Record for JEE & JoSAA. Always align Aadhaar to Class 10—not the reverse!"
      ],
      "table": {
        "caption": "Name Mismatch Action Plan (30 Days Out vs Tomorrow)",
        "headers": [
          "Timeline",
          "Best Action",
          "Documents to Keep"
        ],
        "rows": [
          [
            "30+ Days Before Exam / Registration",
            "Update Aadhaar at Aadhaar Seva Kendra using Class 10 Marksheet",
            "Takes 7–15 days; resolves UIDAI & JoSAA permanently"
          ],
          [
            "Correction Window Open",
            "Edit JEE Name (if permitted) to match Class 10 word-for-word",
            "Also carry Aadhaar update slip if still processing"
          ],
          [
            "Exam Is Within 7 Days (Too Late for Aadhaar)",
            "Carry Admit Card + Original Aadhaar + Original Class 10 Marksheet + Notarized Affidavit!",
            "Arrive 90 mins early; request Center Undertaking form if asked"
          ]
        ]
      },
      "mustRead": {
        "label": "Aadhaar-Linked JEE Registration Errors Fix",
        "href": "/aadhar-linked-jee-registration-common-errors-fix"
      }
    },
    {
      "heading": "What Happens at the Exam Center Gate With a Minor Spelling Mismatch?",
      "paragraphs": [
        "NTA provides a standard 'Non-Aadhaar / Discrepancy Undertaking' verification path at exam centers—never skip your exam over a 1-letter typo or middle-name initial! Meet the Center Superintendent politely 90 minutes early with your Class 10 Marksheet, Passport/PAN (if matching), and Aadhaar."
      ],
      "formulaBox": {
        "label": "Exam-Gate Mismatch Kit",
        "formula": "Admit Card + Original Aadhaar + Original Class 10 Marksheet + Affidavit + 2 Photos = Smooth Entry",
        "example": "Fix your Aadhaar permanently right after Session 1 so JoSAA Round 1 stays 100% clean!"
      },
      "bullets": [
        {
          "lead": "Email NTA Before Exam",
          "text": "Send a polite email with Application No + scanned Class 10 + Aadhaar so you have a timestamped record."
        },
        {
          "lead": "Also Fix Before JoSAA",
          "text": "JoSAA officers verify Aadhaar, Class 10, and Category certs together—update Aadhaar immediately after Jan/Apr."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Will I be allowed into the JEE Main exam hall if my name on Aadhaar differs slightly from my Admit Card?",
      "answer": "Usually yes—arrive 75–90 minutes early and carry your original Class 10 Marksheet, another Govt Photo ID (like Passport/PAN/School ID if available), 2 extra photos, and a simple notarized affidavit alongside your Aadhaar for Center Superintendent verification."
    },
    {
      "question": "Should I change my Class 10 marksheet or my Aadhaar to fix a name mismatch?",
      "answer": "Always update your Aadhaar card to match your Class 10 Marksheet—Class 10 is treated as the permanent master record by NTA, IITs, and JoSAA."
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
