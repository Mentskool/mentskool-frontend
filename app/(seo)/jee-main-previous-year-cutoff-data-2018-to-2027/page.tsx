import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-previous-year-cutoff-data-2018-to-2027",
  "breadcrumbLabel": "JEE Main Cutoff Trends 2018–2027",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Previous Year Qualifying Cutoff Data (2018 to 2027",
  "metaDescription": "Complete historical JEE Main qualifying percentile trends from 2018 to 2026–2027 across General, EWS, OBC-NCL, SC, ST, and PwD categories.",
  "keywords": [
    "JEE Main previous year cutoff data",
    "JEE Main qualifying cutoff 2018 to 2027",
    "JEE Main percentile cutoff trend"
  ],
  "h1": "JEE Main Previous Year Qualifying Cutoff Data (2018 to 2027 Category-Wise)",
  "readTime": "3 min read",
  "quickSummary": "Tracking multi-year JEE Main qualifying cutoffs shows one clear trend: as unique candidate numbers surged past 13–14 lakh, General (Open) qualifying percentiles climbed from ~87.9 in 2021 to ~93.1–93.2 in 2024–2025! Always aim at least 3 percentile points above last year's cutoff for safety.",
  "sections": [
    {
      "heading": "Historical JEE Main Qualifying Cutoffs for JEE Advanced",
      "paragraphs": [
        "Note that 2018 used raw marks (/360) before NTA introduced normalized percentiles (/100) from 2019 onward—and remember these percentiles ONLY qualify you to write JEE Advanced, NOT to get an NIT CSE seat!"
      ],
      "table": {
        "caption": "Historical JEE Main Qualifying Percentile Trends",
        "headers": [
          "Year",
          "General (UR)",
          "GEN-EWS",
          "OBC-NCL",
          "SC / ST"
        ],
        "rows": [
          [
            "2019",
            "89.75 %ile",
            "78.21 %ile",
            "74.31 %ile",
            "54.01 / 44.33"
          ],
          [
            "2020",
            "90.37 %ile",
            "70.24 %ile",
            "72.88 %ile",
            "50.17 / 39.06"
          ],
          [
            "2021 – 2022",
            "87.90 – 88.41 %ile",
            "63.11 – 66.22 %ile",
            "67.00 – 68.02 %ile",
            "43.08–46.88 / 26.77–34.67"
          ],
          [
            "2023",
            "90.77 %ile",
            "75.62 %ile",
            "73.61 %ile",
            "51.97 / 37.23"
          ],
          [
            "2024 – 2025",
            "93.10 – 93.23 %ile",
            "80.38 – 81.32 %ile",
            "79.43 – 79.67 %ile",
            "60.09–61.15 / 46.69–47.90"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Top 2.5 Lakh Cutoff Explained",
        "href": "/jee-advanced-eligibility-top-250000-cutoff-meaning"
      }
    },
    {
      "heading": "Qualifying Cutoff vs Actual NIT Admission Percentile",
      "paragraphs": [
        "Qualifying at 93.2 percentile only lets you appear for JEE Advanced—to actually enter an NIT/IIIT in General category, you typically need 96.5–99+ percentile depending on branch and Home State quota."
      ],
      "formulaBox": {
        "label": "2027 Safe Target Rule",
        "formula": "Aim >= 94.5 %ile (Adv Eligibility Safe) and >= 98.5 %ile (Strong NIT/IIIT Cushion)",
        "example": "Rising aspirant volume pushes qualifying percentiles up slightly whenever total unique test-takers grow."
      },
      "bullets": [
        {
          "lead": "Check Both Sessions",
          "text": "Your highest Total NTA Score across Jan & Apr decides qualification."
        },
        {
          "lead": "Verify April-1 EWS/OBC Docs",
          "text": "Qualifying under EWS/OBC requires valid Central-format certificates at JoSAA."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why did the JEE Main General qualifying cutoff jump above 93 percentile?",
      "answer": "Because NTA selects a fixed top ~2,50,000 candidates (40.5% Open = ~1,01,250 seats) regardless of applicant growth—as total unique applicants climbed past 13–14 lakh, 1,01,250/14,00,000 shifted the cutoff above 93%ile."
    },
    {
      "question": "Does clearing 93.2 percentile guarantee an NIT seat in General category?",
      "answer": "No—93.2 percentile only qualifies you to write JEE Advanced; General-category NIT admissions generally require 96.5 to 99+ percentile (except select lower home-state/NE quotas or CSAB late rounds)."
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
