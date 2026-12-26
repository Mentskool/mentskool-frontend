import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-aadhar-number-linking-process-and-errors",
  "breadcrumbLabel": "NEET Aadhaar Linking Errors",
  "examFocus": "NEET",
  "metaTitle": "NEET Aadhaar Linking Process & Authentication Errors Fix",
  "metaDescription": "Fix Aadhaar OTP failures, name/DOB mismatches, and DigiLocker/ABC verification errors during NTA NEET UG 2027 registration.",
  "keywords": [
    "NEET Aadhar number linking errors",
    "Aadhaar authentication failed NEET",
    "NEET registration Aadhar mismatch"
  ],
  "h1": "NEET Aadhaar Linking Process & Authentication Errors Fix (2027 Guide)",
  "readTime": "3 min read",
  "quickSummary": "NTA increasingly uses Aadhaar / DigiLocker / APAAR verification during NEET UG registration to prevent impersonation. If your Aadhaar has a childhood photo, old mobile number, or missing surname compared to Class 10, fix it early before registration week.",
  "sections": [
    {
      "heading": "1. Four Common NEET Aadhaar Errors & Fast Solutions",
      "paragraphs": [
        "UIDAI rejects verification instantly if your Name, Gender, or Date of Birth differs even slightly from your NEET entry.",
        "Remember: Class 10 Marksheet is master—always update Aadhaar to match Class 10."
      ],
      "table": {
        "headers": [
          "Error Message",
          "Why It Happens",
          "Immediate Fix"
        ],
        "rows": [
          [
            "Name / DOB mismatch with UIDAI",
            "Initials vs full surname or wrong birth year in Aadhaar",
            "Visit Aadhaar Seva Kendra with Class 10 cert (takes 7–15 days)"
          ],
          [
            "Aadhaar OTP not received",
            "Linked to parent's old lost SIM",
            "Update mobile number at Aadhaar center immediately"
          ],
          [
            "Server / OTP timeout",
            "Heavy last-week NTA + UIDAI traffic",
            "Try early morning (6–8 AM) or use Passport/PAN/DigiLocker if allowed"
          ],
          [
            "Old childhood photo",
            "15-yr mandatory biometric update skipped",
            "Update biometrics free at Aadhaar center before May"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Registration Common Mistakes",
        "href": "/neet-registration-common-mistakes-and-correction"
      }
    },
    {
      "heading": "2. Alternative ID Options If Aadhaar Update Is Delayed",
      "paragraphs": [
        "If the registration deadline is 3 days away and UIDAI hasn't processed your update yet, check NTA's allowed alternative verification modes (DigiLocker, PAN, Indian Passport, Ration Card with photo, or Class 12 Admit Card) in the 2027 form.",
        "Carry the exact same original ID you selected during registration to the exam center in May!"
      ],
      "formulaBox": {
        "label": "Pre-Registration Aadhaar Check",
        "formula": "Check mAadhaar App Today -> Match Name, DOB & Active Phone Number 30 Days Before Form Opens",
        "example": "Fixing Aadhaar in December/January prevents last-minute February/March form panic."
      },
      "bullets": [
        {
          "lead": "Avoid Cyber-Cafe Typos",
          "text": "Type your 12-digit Aadhaar number and Class 10 details yourself carefully."
        },
        {
          "lead": "Carry Original Aadhaar",
          "text": "Even if verified via DigiLocker, carrying original Aadhaar on exam day simplifies biometrics."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Aadhaar mandatory for NEET UG 2027 registration?",
      "answer": "Aadhaar is the primary recommended verification ID, though NTA typically provides alternative ID options (like Passport, PAN, DigiLocker, or Bank Passbook) in the Information Bulletin—verify exact 2027 options."
    },
    {
      "question": "What if my Aadhaar has my nickname or initials instead of my Class 10 name?",
      "answer": "Get your Aadhaar demographic details updated at an Aadhaar Seva Kendra using your Class 10 marksheet as proof well before NEET registration closes."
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
