import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-state-wise-total-mbbs-seats-government-private",
  "breadcrumbLabel": "State-Wise Total MBBS Seats",
  "examFocus": "NEET",
  "metaTitle": "State-Wise Total MBBS Seats in India (Government vs Private",
  "metaDescription": "Explore how India's 1.15+ lakh MBBS seats are distributed across Karnataka, Maharashtra, Tamil Nadu, UP, Telangana, Gujarat, Rajasthan, and West Bengal.",
  "keywords": [
    "state wise total MBBS seats in India",
    "government vs private MBBS seats by state",
    "which state has highest MBBS seats"
  ],
  "h1": "State-Wise Total MBBS Seats in India (Government vs Private 2027 Guide)",
  "readTime": "3 min read",
  "quickSummary": "Where you hold 85% State Domicile massively shapes your MBBS odds—because India's 1.15+ lakh MBBS seats are NOT evenly distributed! Southern and Western states (Tamil Nadu, Karnataka, Maharashtra, Telangana) hold a huge share of both government and private medical colleges.",
  "sections": [
    {
      "heading": "1. Major States Ranked by MBBS Seat Density (Govt vs Private)",
      "paragraphs": [
        "Before locking counseling choices, notice which states are Govt-heavy (like Tamil Nadu, Maharashtra, UP, Rajasthan, West Bengal) vs Private-heavy (Karnataka, UP, Maharashtra).",
        "Always verify exact seat matrices published by NMC/MCC and state DMEs each July because new colleges are added every summer."
      ],
      "table": {
        "headers": [
          "State",
          "Seat Profile (Indicative Tier)",
          "Key Advantage for Aspirants"
        ],
        "rows": [
          [
            "Karnataka",
            "~11,500–12,500+ total (Heavy Private + strong GMCs)",
            "Top open state for private seats + favorable KEA 85% govt cutoffs"
          ],
          [
            "Maharashtra",
            "~10,500–11,500+ total (Strong GMCs + Semi-Govt/Pvt)",
            "Balanced GMC network + subsidized semi-govt slabs"
          ],
          [
            "Tamil Nadu",
            "~11,000–12,000+ total (Very High Govt + Pvt)",
            "Massive state GMC count keeps 85% SQ accessible"
          ],
          [
            "Uttar Pradesh",
            "~10,500–12,000+ total (Rapidly growing GMCs + Open Pvt)",
            "Dozens of new state GMCs + open private campuses"
          ],
          [
            "Telangana / AP / Gujarat / Rajasthan / WB",
            "~5,000 – 8,500+ seats each",
            "Expanding state GMCs; Gujarat GMERS semi-govt edge"
          ]
        ]
      },
      "mustRead": {
        "label": "Total MBBS & BDS Seats in India 2027",
        "href": "/neet-total-mbbs-bds-seats-in-india-2027-updated"
      }
    },
    {
      "heading": "2. Why Total Seats Keep Growing—Yet Top-GMC Competition Stays Fierce",
      "paragraphs": [
        "Even as total Indian MBBS seats crossed 1.15 lakh (~58k+ Govt & ~57k+ Private/Deemed), total NEET applicants also crossed 22+ lakh—meaning roughly 1 government MBBS seat exists per ~38 test-takers!",
        "That's why disciplined 600+ / Top-25,000 AIR preparation remains essential."
      ],
      "formulaBox": {
        "label": "Seat-to-Applicant Reality",
        "formula": "~1.15L+ Total MBBS Seats (~58k+ Govt) Across ~22L+ Applicants -> Top 2.5% Wins Govt MBBS",
        "example": "Check newly added NMC colleges right before Round 2 & Round 3 counseling for bonus seats."
      },
      "bullets": [
        {
          "lead": "Check Open States Early",
          "text": "Karnataka, UP, and Kerala allow out-of-state students for private/management MBBS."
        },
        {
          "lead": "Track NMC Seat Matrix",
          "text": "Verify official nmc.org.in seat totals before Round 1 locking."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which Indian states have the highest number of MBBS seats?",
      "answer": "Karnataka, Tamil Nadu, Maharashtra, and Uttar Pradesh consistently lead India in total MBBS seat count (each exceeding 10,000–12,000+ seats across government and private colleges)."
    },
    {
      "question": "Are government MBBS seats more or less than private MBBS seats in India?",
      "answer": "They are roughly balanced—around half (~58,000+) of India's 1.15+ lakh MBBS seats are in government/AIIMS/central colleges, and roughly half are in private/deemed colleges."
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
