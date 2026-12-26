import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "josaa-fee-refund-policy-and-seat-withdrawal-rules",
  "breadcrumbLabel": "JoSAA Fee Refund & Withdrawal",
  "examFocus": "JEE",
  "metaTitle": "JoSAA Fee Refund Policy & Seat Withdrawal Rules 2027 (IIT vs",
  "metaDescription": "Avoid losing Rs 30,000–35,000 Seat Acceptance Fee: exact JoSAA 2027 withdrawal deadlines, IIT vs NIT+ round rules, and processing deductions.",
  "keywords": [
    "JoSAA fee refund policy",
    "JoSAA seat withdrawal rules",
    "JoSAA seat acceptance fee refund"
  ],
  "h1": "JoSAA Fee Refund Policy & Seat Withdrawal Rules 2027 (IIT vs NIT+)",
  "readTime": "3 min read",
  "quickSummary": "If you accept a seat in Round 1 and later decide to take BITSAT, IIIT-H, state college, or drop a year, you MUST formally withdraw inside the JoSAA portal before the final withdrawal deadline—otherwise your entire Seat Acceptance Fee is forfeited!",
  "sections": [
    {
      "heading": "IIT vs NIT+ System Withdrawal & Refund Deadlines",
      "paragraphs": [
        "JoSAA treats IIT seats and NIT/IIIT/GFTI seats slightly differently in the final round—know the exact cutoff round so you never miss your refund."
      ],
      "table": {
        "caption": "JoSAA Withdrawal & Fee Refund Rules",
        "headers": [
          "Scenario",
          "Action Required",
          "Refund Outcome (Check 2027 Brochure)"
        ],
        "rows": [
          [
            "Withdraw BEFORE Final IIT/NIT Round Deadline",
            "Login -> Click 'Withdraw' -> Upload OTP + Bank Proof",
            "SAF refunded minus processing charge (~Rs 5,000–7,000)"
          ],
          [
            "IIT Seat: Miss Final Withdrawal Window",
            "IIT seats allow withdrawal only up to Round 4/5 cutoff",
            "No refund if you don't report after final round!"
          ],
          [
            "NIT/IIIT/GFTI Seat: Exit via JoSAA/CSAB",
            "Withdraw before final NIT+ withdrawal window",
            "Refunded minus processing fee to source/bank account"
          ],
          [
            "Seat Cancelled Due to Invalid Docs",
            "Automatic cancellation during verification",
            "Usually refunded minus processing charges"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Complete Guide 2027",
        "href": "/josaa-counseling-complete-guide-2027-step-by-step"
      }
    },
    {
      "heading": "Critical Timing Tip: Refund Timeline & Bank Account Details",
      "paragraphs": [
        "JoSAA refunds usually take 4 to 8 weeks AFTER the entire counseling + CSAB cycle concludes—do not panic if money isn't credited the next day. Always upload a cancelled cheque of an active bank account in the candidate's or parent's name."
      ],
      "formulaBox": {
        "label": "The Withdrawal Deadline Rule",
        "formula": "Never Simply Stop Logging In -> Click Formal 'Withdraw' Before Final Cutoff!",
        "example": "Simply ignoring Round 4/5 without clicking Withdraw forfeits your entire Rs 30,000–35,000 fee."
      },
      "bullets": [
        {
          "lead": "Check IIT Last-Round Rule",
          "text": "Under JoSAA rules, IIT seats often lock permanently in the penultimate/final round with NO withdrawal option in the very last round—verify the 2027 schedule PDF."
        },
        {
          "lead": "Keep Transaction Receipts",
          "text": "Save PDF receipts of SAF and PAF payments until refund clears."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much fee is deducted when withdrawing from JoSAA?",
      "answer": "JoSAA deducts a standard processing charge (historically around Rs 5,000–7,000) from your Seat Acceptance Fee and refunds the remaining balance."
    },
    {
      "question": "Can I withdraw an IIT seat after the final round of JoSAA?",
      "answer": "No—IIT withdrawal windows close before the final round, and failing to join an allotted IIT seat after final allotment can also bar you from future IIT admissions under JoSAA rules."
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
