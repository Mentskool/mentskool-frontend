import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-state-counseling-process-state-wise-links-2027",
  "breadcrumbLabel": "NEET State Counseling Guide 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET State Counseling Process 2027",
  "metaDescription": "How 85% State Quota MBBS/BDS counseling works across major Indian states (MH, UP, KA, TN, RJ, WB, DL, KL): domicile rules and parallel MCC timelines.",
  "keywords": [
    "NEET state counseling 2027",
    "85% state quota NEET process",
    "state wise NEET counseling websites"
  ],
  "h1": "NEET State Counseling Process 2027: 85% State Quota Rules & Domicile Guide",
  "readTime": "3 min read",
  "quickSummary": "85% of all government medical college seats in each state—and 100% of state private/management seats—are filled through separate state counseling portals, NOT MCC. Missing your home state's registration window can lock you out of your easiest MBBS cutoff!",
  "sections": [
    {
      "heading": "1. Major State Counseling Authorities & Key Domicile Rules",
      "paragraphs": [
        "Unlike MCC, most states open registration shortly after NEET results for a tight 5–7 day window—bookmark your state's official DME/CET portal right after the exam.",
        "Also check whether your state is an 'Open State' (allows non-domicile students for private/management MBBS seats, e.g., Karnataka, UP, Kerala) vs 'Closed State'."
      ],
      "table": {
        "headers": [
          "State",
          "Official Counseling Body / Portal",
          "Key Highlight / Quota Note"
        ],
        "rows": [
          [
            "Maharashtra",
            "CET Cell (cetcell.mahacet.org)",
            "85% GMC + 15%/85% Pvt; strict 10th/12th + domicile"
          ],
          [
            "Uttar Pradesh",
            "UPDGME (upneet.gov.in)",
            "Open state for private MBBS; security deposit required"
          ],
          [
            "Karnataka",
            "KEA (cetonline.karnataka.gov.in)",
            "Open state for private seats; early verification crucial"
          ],
          [
            "Tamil Nadu",
            "TN Medical Selection (tnmedicalselection.net)",
            "7.5% govt-school quota + strict nativity rules"
          ],
          [
            "Rajasthan / MP / WB",
            "RUHS / DME MP / WBMCC",
            "Verify exact state domicile & bond declarations early"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Counseling Document Checklist",
        "href": "/neet-counseling-document-checklist-category-wise"
      }
    },
    {
      "heading": "2. Running MCC AIQ & State Counseling Together Without Clashes",
      "paragraphs": [
        "Both MCC and State Round 1 run nearly side by side. Keep scanned PDFs ready and check Round 2 seat-holding rules carefully—once Round 3 locks in MCC, you generally cannot hold or jump into State rounds.",
        "Remember: Delhi (DU/IPU) central university 85% Delhi quota is actually counseled ON MCC itself, not a separate state website!"
      ],
      "formulaBox": {
        "label": "Open vs Closed State Rule",
        "formula": "Home State (85% Govt + Pvt) + Open States (UP/KA/KL Private) = Maximum Seat Options",
        "example": "If targeting private MBBS on a lower budget, always register in Open States like Karnataka and Kerala early."
      },
      "bullets": [
        {
          "lead": "Check Class 10/12 Domicile Proof",
          "text": "Several states require studying Class 11–12 in the state plus a Tehsildar domicile certificate."
        },
        {
          "lead": "Watch KEA Early Dates",
          "text": "Karnataka KEA often opens basic registration even BEFORE NEET results—track it early!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I apply for both MCC AIQ and my State 85% NEET counseling?",
      "answer": "Yes—nearly all aspirants participate in both MCC 15% AIQ and their home state's 85% quota counseling simultaneously until locking a final seat."
    },
    {
      "question": "Which states allow outside-state students for private MBBS seats?",
      "answer": "Major open states for private/management MBBS seats include Karnataka, Uttar Pradesh, Kerala, and several deemed universities via MCC."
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
