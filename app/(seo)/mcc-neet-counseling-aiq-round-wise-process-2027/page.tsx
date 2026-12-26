import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mcc-neet-counseling-aiq-round-wise-process-2027",
  "breadcrumbLabel": "MCC AIQ NEET Counseling 2027",
  "examFocus": "NEET",
  "metaTitle": "MCC NEET Counseling 2027",
  "metaDescription": "Complete 2027 MCC All India Quota (15% AIQ, AIIMS, JIPMER, BHU, AMU, Deemed) NEET counseling walkthrough: Round 1, 2, 3, and Stray rules.",
  "keywords": [
    "MCC NEET counseling 2027",
    "15% AIQ counseling process",
    "MCC round wise rules NEET"
  ],
  "h1": "MCC NEET Counseling 2027: 15% AIQ Round-Wise Process Step-by-Step",
  "readTime": "3 min read",
  "quickSummary": "MCC conducts centralized online counseling at mcc.nic.in for 15% All India Quota seats in state GMCs plus 100% seats in AIIMS, JIPMER, BHU, AMU, ESIC, and Deemed Universities. Understanding Free Exit vs Forfeiture rules across Rounds 1, 2, and 3 saves lakhs in deposits and protects your state seat.",
  "sections": [
    {
      "heading": "1. Round-by-Round MCC AIQ Rules (Rounds 1, 2, 3 & Stray)",
      "paragraphs": [
        "Remember: MCC runs 15% AIQ / Central / Deemed seats, while your home state authority (e.g. KEA, DMER, UPDGME) runs the remaining 85% State Quota separately—you can participate in BOTH!",
        "Always verify the latest 2027 MCC Information Bulletin for updated upgrade and resignation rules."
      ],
      "table": {
        "headers": [
          "MCC Round",
          "Fresh Registration?",
          "Exit / Upgradation Rule",
          "Security Deposit Risk"
        ],
        "rows": [
          [
            "Round 1",
            "Yes (Pay Reg + Security Deposit)",
            "FREE EXIT allowed if you don't report; or join & opt upgrade",
            "Zero forfeiture on Round 1 Free Exit"
          ],
          [
            "Round 2",
            "Yes (for new/unregistered)",
            "Join & opt upgrade to Round 3; leaving allotted seat forfeits deposit",
            "Deposit forfeited if allotted & not joined"
          ],
          [
            "Round 3 (Mop-Up)",
            "Yes (for eligible unallotted)",
            "Once joined in Round 3, NO exit/resignation allowed (check 2027 rules)",
            "Strict lock—blocks Stray/State seats if joined"
          ],
          [
            "Stray Vacancy",
            "Check fresh registration rule",
            "Strictly for candidates holding ZERO seats anywhere",
            "Heavy debarment penalty if allotted & not joined!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET AIQ Choice Filling Strategy",
        "href": "/neet-aiq-choice-filling-strategy-top-50-colleges"
      }
    },
    {
      "heading": "2. Balancing 15% AIQ (MCC) vs 85% State Quota Simultaneously",
      "paragraphs": [
        "In Round 1, you can join an AIQ seat or keep Free Exit while waiting for your 85% State Round 1 result—just keep original documents' photocopy/acknowledgement receipts clean if switching.",
        "Never fill random Deemed Universities (Rs 20L+/yr) in choice filling unless you are 100% willing to pay their tuition!"
      ],
      "formulaBox": {
        "label": "Round 1 Free Exit Safety",
        "formula": "MCC Round 1 Allotted + Not Joined = FREE EXIT (Deposit Safe + Eligible for Round 2)",
        "example": "Never waste Round 1 Free Exit anxiety—Round 2 upward rules are where deposit penalties start."
      },
      "bullets": [
        {
          "lead": "Deemed vs AIQ Deposit",
          "text": "AIQ govt security deposit is Rs 10,000 (Rs 5,000 SC/ST/OBC), whereas Deemed is Rs 2,00,000—double-check which checkboxes you tick!"
        },
        {
          "lead": "Track Both Portals Daily",
          "text": "Follow both mcc.nic.in and your state counseling portal side by side."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does MCC handle 85% state quota MBBS seats?",
      "answer": "No—MCC only conducts counseling for 15% AIQ state GMC seats plus 100% seats in AIIMS, JIPMER, Central Universities, ESIC, and Deemed Universities. Each state runs its own 85% quota counseling."
    },
    {
      "question": "What is Free Exit in MCC Round 1?",
      "answer": "If you are allotted a seat in MCC Round 1 and choose not to report/join, your security deposit stays safe and you remain eligible for Round 2."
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
