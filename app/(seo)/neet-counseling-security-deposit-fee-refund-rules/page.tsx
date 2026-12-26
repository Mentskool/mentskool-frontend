import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-counseling-security-deposit-fee-refund-rules",
  "breadcrumbLabel": "NEET Security Deposit Refund",
  "examFocus": "NEET",
  "metaTitle": "NEET Counseling Security Deposit & Fee Refund Rules 2027 (MCC",
  "metaDescription": "Protect Rs 10,000 to Rs 2,00,000 in NEET counseling deposits: exact MCC & state forfeiture triggers, refund timeline, and card/bank rules.",
  "keywords": [
    "NEET counseling security deposit refund",
    "MCC security deposit forfeiture",
    "when does MCC refund security deposit"
  ],
  "h1": "NEET Counseling Security Deposit & Fee Refund Rules 2027 (MCC & State)",
  "readTime": "3 min read",
  "quickSummary": "MCC and state counseling portals collect refundable security deposits ranging from Rs 10,000 (AIQ Govt) to Rs 2,00,000 (Deemed Universities) to prevent seat blocking. Knowing the exact triggers that forfeit your deposit saves families lakhs.",
  "sections": [
    {
      "heading": "1. MCC Security Deposit Amounts, Forfeiture & Refund Timeline",
      "paragraphs": [
        "Always pay the MCC security deposit using YOUR OWN or your parent's bank account / debit card / netbanking—NEVER a cyber cafe operator's account! MCC refunds strictly back to the original source account.",
        "If you don't get any seat OR take Round 1 Free Exit, your deposit stays 100% refundable."
      ],
      "table": {
        "headers": [
          "Seat Type (MCC)",
          "Security Deposit",
          "When Is It Forfeited?",
          "When Is It Refunded?"
        ],
        "rows": [
          [
            "15% AIQ / Central Univ (UR)",
            "Rs 10,000",
            "Allotted in Round 2/3 & NOT joined",
            "After all counseling + Stray rounds end"
          ],
          [
            "15% AIQ / Central Univ (SC/ST/OBC/PwD)",
            "Rs 5,000",
            "Allotted in Round 2/3 & NOT joined",
            "Refunded to exact source bank/card"
          ],
          [
            "Deemed Universities (All Categories)",
            "Rs 2,00,000",
            "Allotted in Round 2/3 & NOT joined",
            "Takes 1–3 months post-counseling close"
          ],
          [
            "Joined & Completed Admission",
            "Adjusted / Refunded",
            "Resigning after Round 2/3 cutoff",
            "Adjusted in college fee or refunded to source"
          ]
        ]
      },
      "mustRead": {
        "label": "MCC AIQ Round-Wise Process 2027",
        "href": "/mcc-neet-counseling-aiq-round-wise-process-2027"
      }
    },
    {
      "heading": "2. Four Rules to Never Lose Rs 2,00,000 by Mistake",
      "paragraphs": [
        "Never use a cyber cafe owner's UPI or credit card—tracking down a Rs 2 lakh refund from a stranger's account months later is a nightmare.",
        "Never add Deemed Universities in Round 2 or Round 3 'just to see what I get'—if allotted and not joined, all Rs 2,00,000 is forfeited immediately!"
      ],
      "formulaBox": {
        "label": "Source-Account Protection Rule",
        "formula": "Pay ONLY From Parent/Student Bank Account + Keep Cyber Cafe Cards Zero",
        "example": "Save the bank transaction ID and PDF receipt until the refund lands in your statement (typically 4–10 weeks after Stray round)."
      },
      "bullets": [
        {
          "lead": "Keep Source Account Open",
          "text": "Do not close the bank account or cancel the card used for deposit payment until refund arrives."
        },
        {
          "lead": "Check State Refund Portals",
          "text": "States like UP and Bihar follow similar forfeiture rules—verify before Round 2 choice locking."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How long does MCC take to refund the NEET counseling security deposit?",
      "answer": "MCC typically initiates security deposit refunds 4 to 10 weeks after the entire counseling cycle (including Stray Vacancy rounds) concludes."
    },
    {
      "question": "Why should I never pay NEET security deposit through a cyber cafe account?",
      "answer": "Because MCC refunds automatically to the exact source bank account or card used for payment, not to a newly entered account."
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
      "label": "MCC NEET-UG Official Counseling Portal",
      "url": "https://mcc.nic.in/",
      "note": "Official AIQ 15%, AIIMS, JIPMER, BHU, AMU, and Deemed counseling notices."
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
