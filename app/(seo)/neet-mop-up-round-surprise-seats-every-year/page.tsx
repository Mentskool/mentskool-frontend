import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-mop-up-round-surprise-seats-every-year",
  "breadcrumbLabel": "NEET Mop-Up (Round 3) Strategy",
  "examFocus": "NEET",
  "metaTitle": "NEET Mop-Up (Round 3) Surprise Seats",
  "metaDescription": "Why MCC Round 3 (Mop-Up) and State Mop-Up rounds drop surprise MBBS seats every year—eligibility rules, fresh choice filling, and pitfalls.",
  "keywords": [
    "NEET mop up round seats",
    "MCC Round 3 MBBS cutoff",
    "surprise seats in NEET mop up"
  ],
  "h1": "NEET Mop-Up (Round 3) Surprise Seats: How Borderline Rankers Get MBBS",
  "readTime": "3 min read",
  "quickSummary": "Every year, students just 3 to 8 marks below the Round 2 cutoff snag government MBBS seats in MCC Round 3 (Mop-Up) or State Mop-Up rounds—due to newly permitted NMC colleges, AIIMS/JIPMER upgrades, and late resignations.",
  "sections": [
    {
      "heading": "1. Where Surprise Round 3 / Mop-Up Seats Come From",
      "paragraphs": [
        "Note that MCC merged the traditional 'Mop-Up' into an upgraded Round 3 where both upgradation candidates and unallotted candidates compete—while states still run Round 3 / Mop-Up rounds.",
        "Always refill your choice list freshly in Round 3 / Mop-Up! Don't assume Round 1 choices carry over automatically."
      ],
      "table": {
        "headers": [
          "Source of Surprise Seats",
          "Why It Happens Late",
          "Who Benefits Most"
        ],
        "rows": [
          [
            "Newly Approved NMC Colleges",
            "Late NMC LoP approvals arrive after Round 1/2",
            "Borderline AIR 22,000–27,000+ candidates"
          ],
          [
            "State-to-AIQ / AIIMS Shifts",
            "Candidates upgrading to AIIMS/BHU vacate state seats",
            "State-quota borderline rankers in State Mop-Up"
          ],
          [
            "Unreported Round 2 Seats",
            "Students taking a drop or Deemed/Pvt seats",
            "Active Round 3 participants with 150+ choices filled"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Stray Vacancy Round Guide",
        "href": "/neet-stray-vacancy-round-last-chance-seats"
      }
    },
    {
      "heading": "2. Crucial Lock Rule: Don't Fill Unwanted Seats in Round 3",
      "paragraphs": [
        "Under strict MCC rules, once you are allotted/joined in Round 3, you CANNOT resign or sit for Stray Vacancy or State rounds—and non-joining forfeits your deposit!",
        "Fill EVERY acceptable GMC cleanly, and strip out anything you'd refuse to attend."
      ],
      "formulaBox": {
        "label": "Fresh Choice-Entry Alert",
        "formula": "Round 3 / Mop-Up Usually Requires FRESH Choice Filling -> Never Skip Login!",
        "example": "Check MCC & State schedules daily in August/September so you don't miss the 3-day choice window."
      },
      "bullets": [
        {
          "lead": "Watch Deemed & Pvt Mop-Up Too",
          "text": "Sometimes semi-govt or lower-fee private vacancies pop up in state Mop-Up rounds."
        },
        {
          "lead": "Keep Originals Ready",
          "text": "Reporting windows after Round 3/Mop-Up are tight (often just 3–5 days)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do my Round 1/2 choices automatically carry forward to MCC Round 3?",
      "answer": "No—MCC typically requires candidates to submit fresh choices for Round 3 (Mop-Up) and Stray Vacancy rounds."
    },
    {
      "question": "Can I resign a seat allotted in MCC Round 3?",
      "answer": "No—MCC strictly prohibits resigning a Round 3 allotted seat and bars you from further Stray/State counseling if allotted."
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
