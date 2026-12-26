import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "josaa-document-verification-checklist-2027",
  "breadcrumbLabel": "JoSAA Document Checklist 2027",
  "examFocus": "JEE",
  "metaTitle": "JoSAA Document Verification Checklist 2027 (All Categories ",
  "metaDescription": "Complete 2027 JoSAA document checklist for General, EWS, OBC-NCL, SC/ST, and PwD candidates—including crucial April-1 certificate date rules.",
  "keywords": [
    "JoSAA document verification checklist 2027",
    "JoSAA OBC NCL certificate date",
    "documents required for JoSAA counseling"
  ],
  "h1": "JoSAA Document Verification Checklist 2027 (All Categories & Format Rules)",
  "readTime": "3 min read",
  "quickSummary": "Every year, hundreds of top-rankers lose their reserved-category seat or face panic during Round 1 simply because their OBC-NCL or GEN-EWS certificate was issued before April 1 or lacked the central government format. Prepare every document below weeks before counseling opens.",
  "sections": [
    {
      "heading": "Complete Mandatory Document Checklist for JoSAA 2027",
      "paragraphs": [
        "Documents are verified online first after Round 1 seat allotment, and again physically during final institute reporting."
      ],
      "table": {
        "caption": "JoSAA 2027 Document Verification Checklist",
        "headers": [
          "Document",
          "Who Needs It",
          "Critical Format / Date Rule"
        ],
        "rows": [
          [
            "Class 10 Marksheet / Birth Cert",
            "All Candidates",
            "Proves Date of Birth cleanly"
          ],
          [
            "Class 12 Marksheet + Passing Cert",
            "All Candidates",
            "Must meet 75% (65% SC/ST) or Top-20%ile criteria"
          ],
          [
            "JEE Main / Adv Admit Card + Rank Card",
            "All Candidates",
            "Keep original downloaded PDFs"
          ],
          [
            "Medical Certificate (JoSAA Format)",
            "All Candidates",
            "Must be signed by registered medical practitioner on official JoSAA Annexure"
          ],
          [
            "OBC-NCL / GEN-EWS Certificate",
            "OBC-NCL / EWS only",
            "MUST be issued on/after April 1, 2027 in Central Govt format!"
          ],
          [
            "SC / ST / PwD Certificate",
            "SC / ST / PwD only",
            "Valid competent authority format; UDID/Appendix for PwD"
          ],
          [
            "Cancelled Cheque / Bank Passbook",
            "All Candidates",
            "Needed in case of fee refund during withdrawal"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Fee Refund & Seat Withdrawal Rules",
        "href": "/josaa-fee-refund-policy-and-seat-withdrawal-rules"
      }
    },
    {
      "heading": "The April-1 Certificate Rule (Don't Lose Your Category Seat!)",
      "paragraphs": [
        "State-only caste certificates or old previous-year OBC-NCL/EWS certificates are rejected by JoSAA verifying officers! Apply for your renewed Central-format certificate right after April 1 so it is ready before June."
      ],
      "formulaBox": {
        "label": "Medical & Photo Check",
        "formula": "Upload Clear Color Scans (PDF) -> Check Portal Daily for Officer Queries",
        "example": "Blur scans or missing stamp signatures are the #1 reason for Round 1 verification queries."
      },
      "bullets": [
        {
          "lead": "Name Mismatch Affidavit",
          "text": "If Aadhaar, Class 10, and JEE Admit Card have slight spelling differences, keep a gazette/affidavit ready."
        },
        {
          "lead": "Keep Physical Originals Safe",
          "text": "Carry 2 sets of self-attested photocopies plus all originals when reporting to campus."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What happens if my OBC-NCL certificate is older than April 1?",
      "answer": "JoSAA rejects OBC-NCL and GEN-EWS certificates issued before April 1 of the admission year; if you cannot upload a valid renewed one by the query deadline, your seat is cancelled or moved to General if eligible."
    },
    {
      "question": "Does the JoSAA Medical Certificate require a government doctor?",
      "answer": "Any registered medical practitioner (with valid registration number and stamp) can sign the official JoSAA medical fitness proforma."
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
