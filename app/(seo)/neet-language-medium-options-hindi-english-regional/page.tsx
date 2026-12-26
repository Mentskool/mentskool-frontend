import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-language-medium-options-hindi-english-regional",
  "breadcrumbLabel": "NEET Language Medium Options",
  "examFocus": "NEET",
  "metaTitle": "NEET 2027 Language Medium Options",
  "metaDescription": "Complete guide to NTA NEET UG 13 language options: bilingual question booklet rules, center-state availability, and why English finality matters.",
  "keywords": [
    "NEET language medium options 2027",
    "NEET bilingual question paper Hindi English",
    "regional languages in NEET UG"
  ],
  "h1": "NEET 2027 Language Medium Options: English, Hindi & 11 Regional Languages",
  "readTime": "3 min read",
  "quickSummary": "NTA conducts NEET UG in 13 languages—English, Hindi, Urdu, and 10 regional languages—so state-board aspirants can read questions in their comfort language. Best of all, Hindi and regional booklets print BOTH your chosen language AND English side-by-side!",
  "sections": [
    {
      "heading": "1. Language Medium Availability & Bilingual Booklet Rules",
      "paragraphs": [
        "If you select English medium, your printed booklet contains English ONLY. If you select Hindi or a regional language (e.g., Gujarati, Marathi, Bengali, Tamil, Telugu), your booklet is printed bilingually with English right alongside!",
        "Note that regional language booklets are available strictly at exam centers inside their respective home states/UTs."
      ],
      "table": {
        "headers": [
          "Selected Medium",
          "Where Centers Are Offered",
          "Booklet Format",
          "Translation Conflict Rule"
        ],
        "rows": [
          [
            "English",
            "All centers across India & abroad",
            "English ONLY",
            "English is final"
          ],
          [
            "Hindi / Urdu",
            "All centers across India",
            "Bilingual (Hindi/Urdu + English)",
            "English version prevails on dispute"
          ],
          [
            "Gujarati / Marathi / Bengali / Tamil / Telugu / etc.",
            "Respective Home States / UTs only",
            "Bilingual (Regional + English)",
            "English version prevails on dispute"
          ]
        ]
      },
      "mustRead": {
        "label": "Hindi Medium & State Board NEET Guide",
        "href": "/neet-preparation-in-hindi-medium-state-board-background"
      }
    },
    {
      "heading": "2. How Bilingual Booklets Give State-Board Students an Edge",
      "paragraphs": [
        "Whenever a Hindi or regional scientific translation feels unfamiliar (like enzyme names or Physics terms), glance right across the page at the English column in 2 seconds!",
        "Choose your medium carefully during registration—medium selection is normally locked after form close."
      ],
      "formulaBox": {
        "label": "Bilingual Verification Rule",
        "formula": "Confusing Hindi/Regional Term? -> Cross-Check English Column Immediately (English Is Final!)",
        "example": "Learn the 100 core English Biology/Physics terms even if preparing in Hindi or regional medium."
      },
      "bullets": [
        {
          "lead": "Match Center State to Language",
          "text": "Opting for Bengali or Marathi requires choosing an exam center inside WB/Tripura or Maharashtra."
        },
        {
          "lead": "Practice Bilingual PYQs",
          "text": "Solve 5 bilingual mock papers before May so flipping eyes between columns feels natural."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does a Hindi medium NEET question paper also have English questions?",
      "answer": "Yes—candidates who opt for Hindi or any regional language receive a bilingual test booklet containing both their selected language and English."
    },
    {
      "question": "Can I write NEET in Marathi or Gujarati if my exam center is in Delhi?",
      "answer": "No—regional language booklets are generally allotted only at exam centers within their respective states/UTs; English, Hindi, and Urdu are available nationwide."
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
