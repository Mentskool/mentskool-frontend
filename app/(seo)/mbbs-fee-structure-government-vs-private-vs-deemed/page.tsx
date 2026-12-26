import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mbbs-fee-structure-government-vs-private-vs-deemed",
  "breadcrumbLabel": "MBBS Fee Structure Comparison",
  "examFocus": "NEET",
  "metaTitle": "MBBS Fee Structure in India 2027",
  "metaDescription": "Complete 2027 MBBS fee comparison across AIIMS (Rs 5,856), State GMCs, Semi-Govt, State Private, Deemed Universities, and NRI quotas.",
  "keywords": [
    "MBBS fee structure India 2027",
    "government vs private vs deemed MBBS fee",
    "cheapest MBBS college India"
  ],
  "h1": "MBBS Fee Structure in India 2027: Government vs Semi-Govt vs Private vs Deemed",
  "readTime": "3 min read",
  "quickSummary": "The gap between a government MBBS seat and a private/deemed MBBS seat in India is staggering—ranging from under Rs 6,000 for the entire degree at AIIMS to Rs 1.3 crore+ at top deemed campuses. Compare every college tier transparently before counseling.",
  "sections": [
    {
      "heading": "1. Complete MBBS Tuition & Total Cost Table (2027)",
      "paragraphs": [
        "Remember to compare total 4.5-year tuition + 5.5-year hostel/mess—not just 'per-year' marketing numbers, since some deemed campuses charge 4.5 years while others charge 5 full years.",
        "Also check compulsory state rural service bonds on ultra-cheap state GMCs."
      ],
      "table": {
        "headers": [
          "College Tier",
          "Annual Tuition (Approx)",
          "Full 5.5-Yr Total (w/ Hostel)",
          "Key Note"
        ],
        "rows": [
          [
            "AIIMS / Central Univ (Delhi/BHU)",
            "Rs 1,600 – Rs 13,000 / yr",
            "~Rs 2.5L – 4.5L total",
            "Zero rural bond; unbeatable ROI"
          ],
          [
            "State Govt Medical Colleges (GMCs)",
            "Rs 15,000 – Rs 1.25L / yr",
            "~Rs 4.5L – 9.5L total",
            "Check state bond (0–5 yrs) & tuition waivers"
          ],
          [
            "Semi-Govt / State Govt-Quota Pvt",
            "Rs 4.5L – Rs 10L / yr",
            "~Rs 28L – 55L total",
            "Available in MH, GJ, KA, KL, etc."
          ],
          [
            "State Private (Management Quota)",
            "Rs 11L – Rs 18L / yr",
            "~Rs 60L – 90L total",
            "Open states: KA, UP, KL, MP, etc."
          ],
          [
            "Deemed Universities (General / NRI)",
            "Rs 14.5L – Rs 28L / yr (NRI $45k+)",
            "~Rs 75L – 1.4 Cr+ total",
            "Zero domicile; Rs 2L MCC deposit"
          ]
        ]
      },
      "mustRead": {
        "label": "Private MBBS vs NEET Drop Decision",
        "href": "/neet-should-i-join-private-college-or-take-drop"
      }
    },
    {
      "heading": "2. How to Spot Hidden Fees in Private & Deemed Campuses",
      "paragraphs": [
        "Before signing admission at any private or deemed medical college, verify mandatory hostel + mess charges (often Rs 2–3.5L/year extra!), annual 5–10% fee escalation clauses, and university exam fees.",
        "Compare total out-of-pocket cost against taking one clean drop if your NEET score was 540–595."
      ],
      "formulaBox": {
        "label": "Total MBBS Budget Formula",
        "formula": "Total Outlay = (Annual Tuition x 4.5 yrs) + (Hostel/Mess x 5 yrs) + Misc/Books (~Rs 2.5L)",
        "example": "Always check whether a private college bills 4.5 years or 5 full years of tuition."
      },
      "bullets": [
        {
          "lead": "Check State Scholarships",
          "text": "States like MP (MMVY), Maharashtra (EBC/OBC), and UP offer major tuition reimbursements even in select seats."
        },
        {
          "lead": "Compare Against Education Loans",
          "text": "See SBI vs BoB vs NBFC loan math before taking > Rs 35L debt."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which medical college has the lowest MBBS fee in India?",
      "answer": "AIIMS campuses (under Rs 6,000 total academic fee for the entire MBBS) and Delhi University colleges like MAMC (~Rs 2,500/year tuition) have the lowest MBBS fees in India."
    },
    {
      "question": "What is the average total cost of private MBBS in India?",
      "answer": "State-private management seats typically total Rs 60 to 90 lakhs, while Deemed Universities range from Rs 75 lakhs to 1.3+ crores including hostel and mess."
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
