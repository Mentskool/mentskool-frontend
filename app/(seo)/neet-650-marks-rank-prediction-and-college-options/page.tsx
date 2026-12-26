import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-650-marks-rank-prediction-and-college-options",
  "breadcrumbLabel": "650 Marks in NEET: Rank & Colleges",
  "examFocus": "NEET",
  "metaTitle": "650 Marks in NEET 2027",
  "metaDescription": "What 650/720 in NEET UG unlocks in 2027: AIR rank band, Top-10 AIIMS chances, BHU/KGMU/KEM/SMS Jaipur/BMC, and AFMC Pune eligibility.",
  "keywords": [
    "650 marks in NEET rank prediction",
    "650 marks NEET which AIIMS",
    "colleges at 650 marks NEET 2027"
  ],
  "h1": "650 Marks in NEET 2027: Expected Rank, AIIMS Campuses & Top State GMCs",
  "readTime": "3 min read",
  "quickSummary": "Scoring 650 out of 720 places you firmly in the national elite across almost every NEET difficulty cycle—unlocking Top-10 AIIMS campuses, IMS BHU, top state apex GMCs (like KEM Mumbai, BMC Bengaluru, SMS Jaipur, KGMU Lucknow), and AFMC Pune.",
  "sections": [
    {
      "heading": "1. 650 Marks Rank Band & Top Medical Colleges Unlocked",
      "paragraphs": [
        "In a standard moderate-difficulty paper, 650 lands around AIR 2,500–6,500; in a tougher paper (like 2025), 650 soars into the Top 200–500 AIR!",
        "Across virtually every normal paper pattern, 650 guarantees a prestigious government MBBS seat."
      ],
      "table": {
        "headers": [
          "College Tier",
          "UR / OBC / EWS at ~650",
          "Key Advantage"
        ],
        "rows": [
          [
            "2012 AIIMS (Jodhpur/Bhubaneswar/Bhopal/Rishikesh/Patna)",
            "Strong Contender (especially in tough-mod years)",
            "Central AIIMS tag, Rs 5,856 total fee, zero bond"
          ],
          [
            "Newer AIIMS (Nagpur/Mangalagiri/Kalyani/Gorakhpur)",
            "Very Safe Lock in Mod-Tough Cycles",
            "Clean central infrastructure & zero rural bond"
          ],
          [
            "Apex State GMCs (KEM, KGMU, SMS, BMC, Madras Med)",
            "Safe via 85% SQ & strong in 15% AIQ",
            "Massive clinical OPD patient load & 50% state PG quota!"
          ],
          [
            "AFMC Pune / IMS BHU",
            "Clears AFMC screening easily; BHU borderline/safe",
            "Zero tuition / Central 50% BHU PG quota"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 700+ Topper College Choices",
        "href": "/neet-700-marks-topper-college-and-branch-choices"
      }
    },
    {
      "heading": "2. Choosing Between Newer AIIMS vs Old State #1 GMC at 650 Marks",
      "paragraphs": [
        "At 650, students often debate 'AIIMS Kalyani/Nagpur vs KEM Mumbai / KGMU Lucknow / BMC Bengaluru'. Check two things: 50% state PG quota (huge in older state GMCs!) vs zero rural service bond (huge at AIIMS!).",
        "Always visit or message current MBBS seniors at both campuses before locking MCC Round 1."
      ],
      "formulaBox": {
        "label": "650-Mark Choice Strategy",
        "formula": "Compare: [50% State PG Quota in Top State GMC] vs [Zero Rural Bond & Central Tag at AIIMS]",
        "example": "In zero-bond states like Delhi or West Bengal, top state GMCs rival 2012 AIIMS campuses cleanly."
      },
      "bullets": [
        {
          "lead": "Target 660+ in April Mocks",
          "text": "Buffer 10–15 marks above 650 so exam-day nerves never pull you below top-tier AIIMS."
        },
        {
          "lead": "Check AFMC Medicals Early",
          "text": "If ranking AFMC Pune high, verify eyesight & medical standards beforehand."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get an AIIMS college with 650 marks in NEET 2027?",
      "answer": "Yes—in moderate-to-tough NEET paper cycles, 650/720 comfortably secures seats in 2012 or 2019–2020 AIIMS campuses across General, OBC, EWS, SC, and ST categories."
    },
    {
      "question": "Should I choose a newer AIIMS or my state's #1 government medical college at 650?",
      "answer": "Choose your state's #1 established GMC if you want massive clinical load and 50% state PG reservation (especially if bond is minimal); choose AIIMS if your state imposes a heavy 2–5 year rural bond."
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
