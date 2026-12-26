import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-registration-common-mistakes-and-correction",
  "breadcrumbLabel": "NEET Form Mistakes & Correction",
  "examFocus": "NEET",
  "metaTitle": "NEET Registration 2027",
  "metaDescription": "Avoid fatal NEET UG 2027 application errors: Qualification Code (01–07), photo/postcard specs, category selection, and NTA correction window rules.",
  "keywords": [
    "NEET registration common mistakes",
    "NEET qualification code 01 to 07",
    "NEET correction window 2027"
  ],
  "h1": "NEET Registration 2027: 8 Common Form-Filling Mistakes & Correction Window",
  "readTime": "3 min read",
  "quickSummary": "Every year, thousands of NEET aspirants panic over selecting the wrong Qualification Code (Code 01 vs Code 02 for droppers!), blurry thumbprints, or wrong category entries. Check every field against this guide before hitting Final Submit.",
  "sections": [
    {
      "heading": "1. NEET Qualification Codes (01–07) & Top Form Errors",
      "paragraphs": [
        "The #1 question during NEET registration is Qualification Code: Class 12 appearing students select Code 01, while 12th-pass droppers select Code 02 (or Code 05/06 if enrolled in BSc PCB)!",
        "Even if you pick a slightly off code between 02 and 05, don't panic—verify if editable in the Correction Window, and remember colleges verify actual Class 12 marksheets at admission."
      ],
      "table": {
        "headers": [
          "Form Field",
          "Common Mistake",
          "Exact Correct Entry"
        ],
        "rows": [
          [
            "Qualification Code",
            "Dropper picking Code 01 by mistake",
            "Code 01 = Appearing 12th | Code 02 = 12th-Pass Dropper | Code 05/06 = BSc pursuing/pass"
          ],
          [
            "Passport & Postcard Photo",
            "Selfie/dark background or wrong 4x6 size",
            "White background, 80% face, name+date if specified; 10–200 KB JPG"
          ],
          [
            "Signature & Fingerprints",
            "Capital-letter signature or smudged ink",
            "Running-hand signature on white paper; clean left & right thumb/fingers"
          ],
          [
            "Category (OBC-NCL vs State)",
            "Picking OBC-NCL when caste isn't on Central List",
            "Verify Central NCBC list first before selecting OBC-NCL"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Aadhaar Linking & Errors Fix",
        "href": "/neet-aadhar-number-linking-process-and-errors"
      }
    },
    {
      "heading": "2. How NTA's One-Time Correction Window Works",
      "paragraphs": [
        "NTA opens a brief 2–3 day Correction Window after registration closes—allowing edits to selective fields (often Name/DOB/Category/Exam City/Qualification, while Mobile/Email remain locked).",
        "Never pay a cyber cafe operator and walk away—sit beside the screen and check every single character on the Confirmation Page before paying!"
      ],
      "formulaBox": {
        "label": "Zero-Error Form Rule",
        "formula": "Class 10 Marksheet (Name/DOB) + Correct Code (01 Appearing / 02 Dropper) + Crisp White-BG Photos",
        "example": "Download the final Confirmation Page PDF immediately after payment succeeds."
      },
      "bullets": [
        {
          "lead": "Never Submit Multiple Forms",
          "text": "Submitting two separate NEET applications violates NTA rules and risks cancellation of both!"
        },
        {
          "lead": "Keep Active Email & Phone",
          "text": "Use your own/parent's permanent mobile number and email until MBBS admission finishes."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which qualification code should a NEET dropper select?",
      "answer": "A 12th-pass dropper (not enrolled in a BSc degree) should select Qualification Code 02, whereas a Class 12 appearing student selects Code 01."
    },
    {
      "question": "Can I change my category during the NEET correction window?",
      "answer": "In most cycles NTA allows category and photo/signature updates during the official 2–3 day Correction Window (paying any differential fee if switching from reserved to General)—check the 2027 public notice for exact editable fields."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET 650+ Marks Strategy",
      "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
    },
    {
      "label": "NCERT Line-by-Line Habit",
      "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
    },
    {
      "label": "Book Free 1:1 Mentor Call",
      "href": "/book-call"
    },
    {
      "label": "Join NEET Mentor Cohort",
      "href": "/mentors"
    }
  ],
  "officialResources": [
    {
      "label": "Download Free NEET Error Log Template (CSV)",
      "url": "/downloads/neet-error-log-template.csv",
      "note": "Track NCERT lines, statement traps, and OMR slips.",
      "download": true
    },
    {
      "label": "Download Free NEET Mock Test Tracker (CSV)",
      "url": "/downloads/neet-mock-test-tracker-template.csv",
      "note": "Track Bio/Chem/Physics scores, time split, and OMR errors.",
      "download": true
    },
    {
      "label": "NTA NEET-UG Official Portal (Bulletin & Admit Card)",
      "url": "https://neet.nta.nic.in/",
      "note": "Official NEET-UG information bulletin, application portal, and scorecards."
    },
    {
      "label": "National Medical Commission (NMC) Official Website",
      "url": "https://www.nmc.org.in/",
      "note": "Official NEET-UG syllabus notifications and medical college rules."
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
