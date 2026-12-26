import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-central-university-bhu-amu-du-counseling-2027",
  "breadcrumbLabel": "BHU AMU DU NEET Counseling 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET Central University Counseling 2027",
  "metaDescription": "How MCC conducts counseling for BHU (IMS), AMU (JNMC), DU (85% Delhi + 15% AIQ), and IPU (VMMC/ABVIMS): internal PG quotas and eligibility.",
  "keywords": [
    "NEET central university counseling",
    "BHU AMU DU MBBS cutoff",
    "MAMC VMMC internal PG quota"
  ],
  "h1": "NEET Central University Counseling 2027: BHU, AMU, DU (MAMC/UCMS/LHMC) & VMMC",
  "readTime": "3 min read",
  "quickSummary": "India's highest-ROI medical colleges—IMS BHU, JNMC AMU, MAMC, VMMC, UCMS, and Lady Hardinge—are ALL allotted centrally by MCC (mcc.nic.in), NOT state portals. Even more importantly, they carry massive 50% internal NEET PG quotas that make them prized above many peripheral AIIMS.",
  "sections": [
    {
      "heading": "1. Central University & Delhi Seat Quotas Explained",
      "paragraphs": [
        "Don't look for a separate Delhi or BHU MBBS counseling website! All DU (85% Delhi + 15% AIQ), VMMC/ABVIMS (85% Delhi + 15% AIQ), IMS BHU (100% Open), and AMU (50% Internal + 50% Open) seats run inside MCC.",
        "Remember: DU and IPU Delhi 85% quotas require passing Class 11 & 12 from a school in Delhi."
      ],
      "table": {
        "headers": [
          "Institute",
          "Seat Split (via MCC)",
          "Tuition & Bond",
          "Biggest Hidden Advantage"
        ],
        "rows": [
          [
            "MAMC / UCMS / LHMC (DU)",
            "85% Delhi School + 15% AIQ",
            "~Rs 2,500–5,000/yr | 0/1-yr bond check",
            "50% DU Internal NEET PG reservation!"
          ],
          [
            "VMMC & ABVIMS (IPU Delhi)",
            "85% Delhi School + 15% AIQ",
            "~Rs 45,000/yr | Minimal/No rural bond",
            "50% IPU Internal PG quota + Safdarjung/RML load"
          ],
          [
            "IMS BHU (Varanasi)",
            "100% All-India Open (NO HS quota)",
            "~Rs 13,000/yr | Zero bond",
            "50% BHU Internal PG reservation for all grads!"
          ],
          [
            "JNMC AMU (Aligarh)",
            "50% AMU School Internal + 50% Open",
            "~Rs 35,000–50,000/yr | Zero bond",
            "50% AMU Internal PG reservation"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET AIQ Choice Filling Strategy",
        "href": "/neet-aiq-choice-filling-strategy-top-50-colleges"
      }
    },
    {
      "heading": "2. Why Top 2,000 Rankers Often Prefer BHU / DU Over Peripheral AIIMS",
      "paragraphs": [
        "Graduating from IMS BHU or DU/VMMC gives you automatic 50% internal institutional reservation in NEET PG / INI-CET (for BHU/DU) MD/MS seats—turning a 12,000 PG rank into top Radiology or Medicine branches!",
        "Verify the exact 'Delhi School' 11th+12th vs 12th-only eligibility wording in the official 2027 DU/IPU MCC brochure."
      ],
      "formulaBox": {
        "label": "Internal PG Multiplier Rule",
        "formula": "Central Univ / Delhi MBBS -> Unlocks 50% Institutional PG Quota 5.5 Years Later",
        "example": "Even AMU's 50% Open seats grant full AMU Internal PG status upon MBBS graduation."
      },
      "bullets": [
        {
          "lead": "Tick Central Univ Box on MCC",
          "text": "Ensure you select 'Central Universities / DU / IPU / AMU / BHU' during MCC registration."
        },
        {
          "lead": "LHMC Is Women-Only",
          "text": "Lady Hardinge Medical College (DU) admits only female MBBS candidates."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does IMS BHU have a Uttar Pradesh domicile quota for MBBS?",
      "answer": "No—100% of MBBS seats at IMS BHU are open to All-India candidates through MCC without any UP domicile restriction."
    },
    {
      "question": "Where do I apply for 85% Delhi quota seats at MAMC, VMMC, and UCMS?",
      "answer": "You apply directly on the central MCC portal (mcc.nic.in) by selecting DU/IPU Delhi eligibility—there is no separate state portal for Delhi MBBS counseling."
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
