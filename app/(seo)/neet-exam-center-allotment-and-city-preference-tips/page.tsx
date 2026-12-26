import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-exam-center-allotment-and-city-preference-tips",
  "breadcrumbLabel": "NEET Exam Center & City Tips",
  "examFocus": "NEET",
  "metaTitle": "NEET Exam Center Allotment & City Preference Tips (2027",
  "metaDescription": "How NTA allots NEET UG exam cities and centers: choosing smart city preferences, avoiding outstation travel stress, and City Intimation Slip timelines.",
  "keywords": [
    "NEET exam center allotment",
    "NEET city preference tips 2027",
    "how NTA allots NEET center"
  ],
  "h1": "NEET Exam Center Allotment & City Preference Tips (2027 Registration Guide)",
  "readTime": "3 min read",
  "quickSummary": "Because NEET UG is a single-day pen-and-paper exam for 20+ lakh candidates simultaneously, schools and colleges fill up fast in major hubs. Selecting your exam city preferences smartly during registration prevents exhausting 4-hour highway travel on exam Sunday.",
  "sections": [
    {
      "heading": "1. How NTA Allots Cities & How to Pick Preferences Smartly",
      "paragraphs": [
        "NTA asks you to pick exam city preferences linked to your Present and Permanent Address—and allots centers largely on first-come/capacity availability within your chosen cities.",
        "Register within the first 7–10 days of form opening rather than the final week if you want your #1 home city!"
      ],
      "table": {
        "headers": [
          "City Strategy",
          "Smart Move",
          "Why It Helps"
        ],
        "rows": [
          [
            "Register Early (Week 1)",
            "Submit form & fee early in window",
            "Maximizes chance of getting #1 nearest city"
          ],
          [
            "Verify Present vs Permanent Address",
            "Keep address proof clean for your current city",
            "Kota/coaching students can pick their study city safely"
          ],
          [
            "Pick 2nd Choice Wisely",
            "Select a well-connected neighboring city (< 90 min train/road)",
            "Protects you if #1 city overflows"
          ],
          [
            "City Intimation (~10–14 days prior)",
            "Book hotel/train immediately if allotted outstation",
            "Arrive Saturday afternoon—never travel Sunday morning!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Exam-Day Checklist & Rules",
        "href": "/neet-exam-day-checklist-what-to-carry-and-rules"
      }
    },
    {
      "heading": "2. What to Do If Allotted a Faraway Center on Exam Day",
      "paragraphs": [
        "As soon as the Admit Card drops 3–4 days before Sunday, map the exact school/college PIN code on Google Maps—many Indian cities have two schools with nearly identical names!",
        "If your center is > 90 minutes away, stay at a quiet hotel/relative's place Saturday night so Sunday morning stays zero-panic."
      ],
      "formulaBox": {
        "label": "Early-Bird City Rule",
        "formula": "Apply Week 1 + Match Current City Address + Pick Connected Backup City = Zero Travel Stress",
        "example": "Never travel 3 hours by bus on NEET Sunday morning—fatigue kills 2–5 PM concentration."
      },
      "bullets": [
        {
          "lead": "Verify Exact School Branch",
          "text": "Double-check the exact sector/branch name on your Admit Card (e.g. DPS Sector X vs Sector Y)."
        },
        {
          "lead": "Check Afternoon Heat Plan",
          "text": "May centers can be hot—wear light cotton half-sleeves and carry a transparent water bottle."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I change my NEET exam city after the Admit Card is released?",
      "answer": "No—once NTA releases the City Intimation Slip and Admit Card, exam city and center changes are not permitted (only limited corrections are sometimes allowed during the official correction window earlier)."
    },
    {
      "question": "Can Kota coaching students select Kota as their NEET exam city?",
      "answer": "Yes—by entering Kota as your Present Address (with valid local address proof if requested as per the 2027 bulletin), you can select Kota as your #1 city preference."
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
