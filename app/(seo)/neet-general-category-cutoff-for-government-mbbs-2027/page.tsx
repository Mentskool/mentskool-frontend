import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-general-category-cutoff-for-government-mbbs-2027",
  "breadcrumbLabel": "General Category GMC Cutoff 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET 2027 General Category Cutoff for Government MBBS (15%",
  "metaDescription": "Realistic 2027 General (UR) NEET cutoff ranks & safe mock targets for 15% AIQ and State Quota GMCs—plus why AIR ~25,000 is the true anchor.",
  "keywords": [
    "NEET general category cutoff government MBBS 2027",
    "UR NEET cutoff marks AIQ",
    "safe score for general category MBBS NEET"
  ],
  "h1": "NEET 2027 General Category Cutoff for Government MBBS (15% AIQ vs 85% SQ)",
  "readTime": "4 min read",
  "quickSummary": "For General (Unreserved) NEET aspirants, raw marks fluctuate every May depending on Physics and Biology difficulty—yet the 15% All-India Quota (AIQ) Government MBBS closing rank consistently settles around AIR 23,500 to 26,500. Targeting Top-20,000 AIR guarantees safety.",
  "sections": [
    {
      "heading": "1. 15% AIQ vs State Quota General MBBS Closing Ranks",
      "paragraphs": [
        "In tougher papers (like 2025), AIR 25,000 sits far lower in raw marks (~525–545) than in high-inflation papers (~640–655 in 2024).",
        "In your 2026–2027 full-syllabus mocks, aim for >= 98.8+ percentile (Top 1.2%) rather than obsessing over a single fixed mark."
      ],
      "table": {
        "headers": [
          "Quota / College Level",
          "Typical UR Closing AIR",
          "Safe Mock Percentile Target"
        ],
        "rows": [
          [
            "AIIMS New Delhi",
            "~AIR 45 – 55",
            "99.997+ %ile"
          ],
          [
            "Top-10 AIIMS / Delhi MAMC-VMMC",
            "~AIR 100 – 2,600",
            "99.88+ %ile"
          ],
          [
            "Top State Apex GMCs (15% AIQ)",
            "~AIR 3,000 – 12,000",
            "99.45+ %ile"
          ],
          [
            "Final 15% AIQ Govt MBBS (Round 3 / Stray)",
            "~AIR 23,500 – 26,500",
            "98.80+ %ile (Safe Cushion: Top 20k!)"
          ],
          [
            "Lower-Cutoff State 85% GMCs (KA/TN/WB/MH/Assam)",
            "~AIR 28,000 – 65,000+",
            "97.2+ – 98.6+ %ile (varies by state)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OBC State-Wise Cutoff Guide",
        "href": "/neet-obc-cutoff-for-government-mbbs-state-wise"
      }
    },
    {
      "heading": "2. How General Category Students Bridge the Final 30 Marks to Top 20k AIR",
      "paragraphs": [
        "At the 97.5 -> 98.9 percentile jump, nearly every General aspirant already knows Biology—the separator is cutting negative marks under 8 and banking 140+ in Physics cleanly.",
        "Remember: if you live in Rajasthan, Delhi, UP, Haryana, or Bihar, your 85% state cutoff is often AS TIGHT as 15% AIQ, so treat Top-22,000 AIR as mandatory!"
      ],
      "formulaBox": {
        "label": "General Category Safety Rule",
        "formula": "Target Top-20,000 AIR (>= 98.9%ile in All-India Mocks) -> 100% Safe Govt MBBS Seat!",
        "example": "Never stop at 'qualifying' 50th percentile—that is purely for private/abroad eligibility."
      },
      "bullets": [
        {
          "lead": "Check GEN-EWS Eligibility",
          "text": "If family income < Rs 8L/yr and assets qualify, GEN-EWS extends AIQ cutoff slightly to ~AIR 26k–29k."
        },
        {
          "lead": "Fill All 15% AIQ Choices",
          "text": "Even high-cutoff state students win GMC seats in South/West/East India via 15% AIQ."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What rank is safe for General category government MBBS in NEET 2027?",
      "answer": "An All-India Rank under 23,000–25,000 is generally safe for a government MBBS seat through 15% AIQ, while lower-cutoff states (Karnataka, Tamil Nadu, Maharashtra, West Bengal, Assam) extend further under 85% State Quota."
    },
    {
      "question": "How many marks out of 720 are needed for General MBBS in NEET 2027?",
      "answer": "Marks depend directly on May 2027 paper difficulty—in tougher papers ~535–565 suffices for AIR 24,000, whereas easier papers push AIR 24,000 above 620–650; always benchmark your mock percentile (~98.8%ile+)."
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
