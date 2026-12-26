import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "upsee-aktu-counseling-top-colleges-cutoff-2027",
  "breadcrumbLabel": "UPTAC / AKTU Counseling 2027",
  "examFocus": "JEE",
  "metaTitle": "UPTAC (UPSEE/AKTU) Counseling 2027",
  "metaDescription": "Complete 2027 UPTAC (AKTU) B.Tech counseling guide using JEE Main rank: IET Lucknow, KNIT Sultanpur, BIET Jhansi, JSS Noida, and HBTU/MMMUT separate portals.",
  "keywords": [
    "UPTAC counseling 2027",
    "AKTU BTech cutoff 2027",
    "IET Lucknow cutoff JEE Main"
  ],
  "h1": "UPTAC (UPSEE/AKTU) Counseling 2027: IET Lucknow, KNIT, BIET & Top Colleges",
  "readTime": "3 min read",
  "quickSummary": "UP engineering admissions (formerly UPSEE, now UPTAC at uptac.admissions.nic.in) use your JEE Main rank to fill seats at IET Lucknow, KNIT Sultanpur, BIET Jhansi, JSS Noida, AKGEC, and KIET Ghaziabad. Important: HBTU Kanpur and MMMUT Gorakhpur run their OWN separate portals!",
  "sections": [
    {
      "heading": "UPTAC 2027 Top Colleges & Separate UP University Portals",
      "paragraphs": [
        "Many UP students miss HBTU Kanpur and MMMUT Gorakhpur because they assume UPTAC covers every UP state college—always register on all three portals if targeting UP govt B.Tech."
      ],
      "table": {
        "caption": "UP Engineering Counseling Portals & Colleges",
        "headers": [
          "Portal / College",
          "Rank Used",
          "Key Highlight"
        ],
        "rows": [
          [
            "UPTAC (uptac.admissions.nic.in)",
            "JEE Main CRL / Category",
            "Covers IET Lucknow, KNIT Sultanpur, BIET Jhansi, JSS, AKGEC, KIET"
          ],
          [
            "HBTU Kanpur (hbtu.admissions.nic.in)",
            "JEE Main Rank (Separate portal!)",
            "Premier UP govt university; 100% separate registration"
          ],
          [
            "MMMUT Gorakhpur (mmmut.ac.in)",
            "JEE Main Rank (Separate portal!)",
            "Top UP govt engineering university; separate counseling"
          ],
          [
            "FW (Fee Waiver) Seats",
            "UP Domicile + Income < Rs 8L",
            "Zero tuition fee seats—mark carefully above regular seats"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Choice Filling Strategy",
        "href": "/josaa-choice-filling-strategy-and-common-mistakes"
      }
    },
    {
      "heading": "Home State vs Outside UP Quota & Spot Round",
      "paragraphs": [
        "85% of govt college seats in UPTAC are reserved for UP Domicile / UP Class 12 students, while 15–20% (and private colleges) allow outside-UP candidates via JEE Main. Watch UPTAC Special/Spot Rounds for late IET/KNIT vacancies."
      ],
      "formulaBox": {
        "label": "UP Portal Trio Check",
        "formula": "Register Separately on: 1) UPTAC + 2) HBTU Kanpur + 3) MMMUT Gorakhpur",
        "example": "Do not rely on UPTAC alone if you want HBTU Kanpur."
      },
      "bullets": [
        {
          "lead": "Prioritize Fee Waiver (FW) First",
          "text": "If family income qualifies (< Rs 8L/yr), put CSE-FW above CSE-Regular in choice filling."
        },
        {
          "lead": "Keep Rs 20,000 SAF Ready",
          "text": "UPTAC Seat Acceptance Fee (Rs 20,000 Gen/OBC; Rs 12,000 SC/ST) is required after Round 1 allotment."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are HBTU Kanpur and MMMUT included in UPTAC AKTU counseling?",
      "answer": "No—both HBTU Kanpur and MMMUT Gorakhpur conduct their own separate B.Tech admissions using JEE Main scores on their independent portals."
    },
    {
      "question": "Does UPTAC conduct an entrance exam or use JEE Main?",
      "answer": "UPTAC B.Tech admissions use your official JEE Main rank directly; there is no separate UPSEE written exam for B.Tech."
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
