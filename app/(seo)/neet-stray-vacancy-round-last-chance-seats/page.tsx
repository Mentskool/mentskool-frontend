import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-stray-vacancy-round-last-chance-seats",
  "breadcrumbLabel": "NEET Stray Vacancy Round",
  "examFocus": "NEET",
  "metaTitle": "NEET Stray Vacancy Round 2027",
  "metaDescription": "How MCC and State Stray Vacancy rounds work: who is eligible, why 1–2 AIIMS/GMC seats shockingly drop here, and the 1-year NEET debarment warning.",
  "keywords": [
    "NEET stray vacancy round 2027",
    "stray vacancy round eligibility NEET",
    "NEET stray round debarment penalty"
  ],
  "h1": "NEET Stray Vacancy Round 2027: Last-Chance MBBS Seats & Debarment Rules",
  "readTime": "3 min read",
  "quickSummary": "The Stray Vacancy Round is the final stage of NEET counseling—designed strictly for candidates holding ZERO seats anywhere across AIQ and State quotas. Occasionally, even top GMCs or AIIMS seats appear here, yet breaking the Stray joining rule triggers severe debarment penalties.",
  "sections": [
    {
      "heading": "1. Strict Eligibility & Debarment Rules in Stray Vacancy",
      "paragraphs": [
        "Before registering for MCC or State Stray Vacancy, read the penalty clause carefully: MCC's Stray Vacancy allotment is binding!",
        "If you are allotted a seat in Stray Vacancy and refuse to join, MCC forfeits your security deposit AND can bar you from appearing in next year's NEET counseling/exam under current anti-seat-blocking rules."
      ],
      "table": {
        "headers": [
          "Stray Round Rule",
          "Official Policy (Verify 2027 Notice)",
          "Why It Matters"
        ],
        "rows": [
          [
            "Who Is Eligible?",
            "Candidates with ZERO allotted/joined seats in R1–R3 & State",
            "Seat-holders are automatically filtered out"
          ],
          [
            "Fresh Registration & Choices",
            "Check MCC online Stray Vacancy fresh choice window",
            "Fill ONLY colleges you will 100% physically join!"
          ],
          [
            "Refusal Penalty",
            "Deposit forfeited + debarment risk from next NEET",
            "Never put random expensive Deemed/faraway colleges!"
          ],
          [
            "Offline College Stray (Pvt)",
            "Some states allow physical reporting for leftover Pvt/BDS",
            "Check state DME notices for final Special Stray rounds"
          ]
        ]
      },
      "mustRead": {
        "label": "Private MBBS vs Drop Decision",
        "href": "/neet-should-i-join-private-college-or-take-drop"
      }
    },
    {
      "heading": "2. How Borderline Students Play Stray Vacancy Safely",
      "paragraphs": [
        "Keep your choice list 100% honest: if you only want Govt MBBS anywhere in India and refuse Rs 20L/yr Deemed, ONLY fill Govt MBBS colleges in Stray Vacancy! Leaving Deemed out keeps you zero-risk if unallotted.",
        "Watch MCC's final 'Vacant Seat Matrix' PDF carefully before locking Stray choices."
      ],
      "formulaBox": {
        "label": "Stray Safety Filter",
        "formula": "Hold Zero Seats + Fill ONLY 100%-Acceptable Colleges = Zero-Risk Final Shot at MBBS",
        "example": "If nothing is allotted, your record stays clean and you can immediately resume drop prep or join BSc/BDS."
      },
      "bullets": [
        {
          "lead": "Check Special Stray Rounds",
          "text": "In recent years NMC/MCC ran a Special Stray Vacancy round when a few seats remained after regular Stray."
        },
        {
          "lead": "Have DD/Funds Ready",
          "text": "Reporting times in Stray are short (2–4 days)—keep documents and initial fee ready."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I participate in NEET Stray Vacancy if I already joined a state BDS or private MBBS seat?",
      "answer": "No—candidates holding any seat in AIQ or State rounds are generally ineligible for MCC's Stray Vacancy round."
    },
    {
      "question": "What happens if I don't join a seat allotted in MCC Stray Vacancy?",
      "answer": "Your security deposit is forfeited and MCC enforces strict debarment penalties (barring participation in subsequent NEET exams/counseling as notified in the brochure)."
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
