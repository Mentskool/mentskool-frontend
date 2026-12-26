import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-marks-needed-for-home-state-gmc-each-state",
  "breadcrumbLabel": "State-Wise GMC Cutoff Marks",
  "examFocus": "NEET",
  "metaTitle": "NEET Marks Needed for Home-State GMC in Each State (High vs",
  "metaDescription": "Understand why state GMC cutoffs vary by 80+ marks across Delhi, Rajasthan, UP, Bihar vs Maharashtra, Karnataka, West Bengal, and Tamil Nadu.",
  "keywords": [
    "state wise GMC cutoff NEET",
    "marks needed for government medical college by state",
    "low cutoff states NEET MBBS"
  ],
  "h1": "NEET Marks Needed for Home-State GMC in Each State (High vs Low Cutoff States)",
  "readTime": "3 min read",
  "quickSummary": "A NEET score that easily secures a government MBBS seat in Karnataka, West Bengal, or Assam may fall 40 marks short in Delhi, Rajasthan, Bihar, or UP! Knowing your state's specific cutoff tier helps you set realistic weekly mock targets.",
  "sections": [
    {
      "heading": "1. State-Wise 85% Govt MBBS Cutoff Tiers (General Category AIR)",
      "paragraphs": [
        "State cutoffs depend on two numbers: total GMC seats inside that state vs total NEET aspirants from that state.",
        "Always track your target state's closing State Rank / AIR rather than raw marks alone."
      ],
      "table": {
        "headers": [
          "State Cutoff Tier",
          "States Included",
          "Typical UR Closing AIR (85% SQ)",
          "Why This Tier Exists"
        ],
        "rows": [
          [
            "Ultra-High Cutoff",
            "Delhi, Rajasthan, Haryana, Bihar, Kerala",
            "~AIR 5,000 – 19,000",
            "High aspirant density vs limited UR seats"
          ],
          [
            "High Cutoff",
            "Uttar Pradesh, Punjab, Jharkhand, Uttarakhand",
            "~AIR 19,000 – 25,000",
            "Large population; expanding UP GMCs help slightly"
          ],
          [
            "Moderate Cutoff",
            "Maharashtra, Gujarat, MP, Odisha, West Bengal",
            "~AIR 26,000 – 45,000",
            "Balanced GMC seat count vs state applicants"
          ],
          [
            "Favorable / Lower Cutoff",
            "Karnataka, Tamil Nadu, Telangana, AP, Assam/NE",
            "~AIR 45,000 – 75,000+",
            "Very high number of state medical colleges!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Category-Wise Cutoff Trend 2020–2027",
        "href": "/neet-category-wise-cutoff-trend-2020-to-2027"
      }
    },
    {
      "heading": "2. How Students in High-Cutoff States (Delhi/RJ/UP/Bihar) Win",
      "paragraphs": [
        "If you live in Delhi, Rajasthan, UP, or Bihar, your 85% state cutoff is sometimes HIGHER than or equal to the 15% AIQ closing rank (~AIR 24,000–26,000)!",
        "That means high-cutoff state students MUST fill all-India MCC AIQ choices thoroughly—15% AIQ may be your easier ticket to a GMC in Maharashtra, Karnataka, or Tamil Nadu."
      ],
      "formulaBox": {
        "label": "High-Cutoff State Rule",
        "formula": "If Home State Closes Above AIQ (~AIR 25,000) -> Prioritize MCC 15% AIQ Choices Heavily!",
        "example": "Never skip MCC AIQ thinking 'I'll easily get my home state' if you live in Rajasthan, Haryana, or Delhi."
      },
      "bullets": [
        {
          "lead": "Verify State Category Rules",
          "text": "OBC-NCL, EWS, SC, and ST state cutoffs differ sharply by each state's own reservation percentages."
        },
        {
          "lead": "Check Semi-Govt Options",
          "text": "Gujarat and Maharashtra offer subsidized semi-government medical seats right below GMC cutoffs."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which states have the lowest NEET cutoff for government MBBS?",
      "answer": "States with large medical college networks relative to applicants—such as Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and North-Eastern states—generally have lower 85% state quota cutoffs."
    },
    {
      "question": "Why is Rajasthan or Delhi NEET state cutoff higher than All-India Quota?",
      "answer": "Because intense coaching concentration and high average scores in Delhi, Rajasthan, and Haryana push their 85% state closing ranks tighter than the ~AIR 24,000–26,000 15% AIQ closing rank."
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
