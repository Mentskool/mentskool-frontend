import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-ews-obc-sc-st-cutoff-percentile-analysis-2027",
  "breadcrumbLabel": "NEET Category Percentile Analysis",
  "examFocus": "NEET",
  "metaTitle": "NEET EWS, OBC, SC, ST Cutoff & Percentile Analysis 2027 (AIQ",
  "metaDescription": "Complete breakdown of Central 27% OBC-NCL, 10% EWS, 15% SC, and 7.5% ST reservation in MCC AIQ vs how state reservation percentages differ.",
  "keywords": [
    "NEET EWS OBC SC ST cutoff 2027",
    "NEET reservation percentage AIQ",
    "NEET percentile vs cutoff category"
  ],
  "h1": "NEET EWS, OBC, SC, ST Cutoff & Percentile Analysis 2027 (AIQ Reservation)",
  "readTime": "3 min read",
  "quickSummary": "Under Central MCC All-India Quota (15% AIQ, AIIMS, Central Universities), seats follow uniform Central reservation: 27% OBC-NCL, 10% EWS, 15% SC, 7.5% ST, and 5% PwD horizontal. Understanding how Central vs State quotas calculate category cutoffs prevents nasty surprises.",
  "sections": [
    {
      "heading": "1. Central AIQ Reservation Percentages & Realistic Percentile Targets",
      "paragraphs": [
        "In 15% AIQ, OBC-NCL and EWS certificates MUST follow Central List & Central Format—a caste listed only in your State OBC list (not the Central NCBC list) cannot claim 27% OBC-NCL in MCC AIQ!",
        "Check your caste name on the official NCBC Central List before filling 'OBC-NCL' in the NEET application form."
      ],
      "table": {
        "headers": [
          "Category",
          "Central AIQ Share",
          "Target Percentile for Govt MBBS",
          "Critical Certificate Check"
        ],
        "rows": [
          [
            "General (UR)",
            "40.5% (Open to all)",
            "98.8+ %ile (~Top 25k)",
            "None"
          ],
          [
            "GEN-EWS",
            "10.0%",
            "98.5+ %ile (~Top 28k)",
            "Family income < Rs 8L + asset limits (post-Apr 1)"
          ],
          [
            "OBC-NCL",
            "27.0%",
            "98.7+ %ile (~Top 26k)",
            "Must be on CENTRAL NCBC List + Non-Creamy Layer"
          ],
          [
            "SC",
            "15.0%",
            "93.5+ %ile (~Top 1.3L)",
            "Valid Competent Authority SC certificate"
          ],
          [
            "ST",
            "7.5%",
            "91.5+ %ile (~Top 1.7L)",
            "Valid Competent Authority ST certificate"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OBC-NCL Certificate Validity Rules",
        "href": "/neet-obc-ncl-certificate-income-limit-and-validity"
      }
    },
    {
      "heading": "2. State Quota Reservation Can Differ Sharply From Central AIQ",
      "paragraphs": [
        "States like Tamil Nadu (69% reservation structure), Maharashtra (SEBC/NT/VJ/OBC splits), and Karnataka (3A/3B/2A/2B) follow their own state reservation matrices—meaning a student who counts as General in Central AIQ might qualify for state OBC/BC reservation at home, or vice versa.",
        "Remember: top category scorers whose AIR beats the General cutoff take Open seats first, leaving reserved seats for remaining category candidates."
      ],
      "formulaBox": {
        "label": "NCBC Central List Check",
        "formula": "Central NCBC List (MCC AIQ) != State OBC List -> Verify BOTH Before Application!",
        "example": "Applying as OBC-NCL in MCC without being on the Central NCBC list converts/cancels your Round 1 seat."
      },
      "bullets": [
        {
          "lead": "Check Both Apr-1 Renewal",
          "text": "Both OBC-NCL and EWS certificates need fresh post-April 1 issue dates for 2027 counseling."
        },
        {
          "lead": "Aim for Open Merit Margin",
          "text": "Always target Open-tier mock percentiles so category fluctuations never stress you."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What if my caste is OBC in my state, but not in the Central OBC list?",
      "answer": "You must apply as General (UR) in Central MCC AIQ/AIIMS counseling, while still claiming your state BC/OBC reservation in your 85% State Quota counseling as per state rules."
    },
    {
      "question": "What percentile is safe for OBC-NCL or EWS to get a Govt MBBS seat via AIQ?",
      "answer": "With 20+ lakh candidates, aim for 98.6–98.8+ percentile (roughly top 25,000–28,000 AIR) for a safe AIQ Govt MBBS seat."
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
