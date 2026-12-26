import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-ews-cutoff-for-government-mbbs-2027-analysis",
  "breadcrumbLabel": "GEN-EWS NEET Cutoff 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET GEN-EWS Cutoff for Government MBBS 2027",
  "metaDescription": "Complete 2027 GEN-EWS NEET cutoff analysis: 15% AIQ closing ranks (~AIR 25k–29k), state EWS seat additions, and post-April 1 EWS certificate rules.",
  "keywords": [
    "NEET EWS cutoff for government MBBS 2027",
    "GEN EWS NEET AIQ cutoff rank",
    "EWS vs General cutoff NEET"
  ],
  "h1": "NEET GEN-EWS Cutoff for Government MBBS 2027: AIQ vs State Analysis",
  "readTime": "3 min read",
  "quickSummary": "The 10% GEN-EWS quota in NEET UG gives General-category students from < Rs 8 lakh income households a modest 2,000 to 4,500 rank cushion in 15% AIQ—and sometimes a wider cushion in specific states where NMC added dedicated EWS MBBS seats.",
  "sections": [
    {
      "heading": "1. GEN-EWS vs General (UR) Closing Ranks (AIQ & State Quota)",
      "paragraphs": [
        "In 15% AIQ, GEN-EWS typically closes ~2,500–4,000 ranks behind General (~AIR 25,500–29,000 vs ~24,500 UR).",
        "Remember: GEN-EWS applies to Government, Central, and AIIMS seats—most Private Management MBBS seats do NOT have an EWS quota!"
      ],
      "table": {
        "headers": [
          "Tier",
          "General (UR) Closing AIR",
          "GEN-EWS Closing AIR",
          "Rank Cushion"
        ],
        "rows": [
          [
            "AIIMS New Delhi",
            "~AIR 45 – 55",
            "~AIR 190 – 230",
            "~150 ranks"
          ],
          [
            "Top-10 AIIMS Campuses",
            "~AIR 400 – 2,600",
            "~AIR 1,100 – 3,600",
            "~700–1,000 ranks"
          ],
          [
            "15% AIQ Govt MBBS (Final Round)",
            "~AIR 23,500 – 26,500",
            "~AIR 25,500 – 29,500",
            "~2,500–3,500 ranks"
          ],
          [
            "State 85% Govt MBBS (varies)",
            "State dependent",
            "State dependent (UP/RJ/MH have 10% EWS)",
            "Varies by state EWS uptake"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET EWS Certificate Criteria 2027",
        "href": "/neet-ews-certificate-income-and-asset-criteria-2027"
      }
    },
    {
      "heading": "2. Three EWS Rules That Protect Your Seat During Counseling",
      "paragraphs": [
        "1) Renew your EWS Income & Asset Certificate on or after April 1, 2027 so it is valid for FY 2027–28. 2) Verify all 5 asset caps (< Rs 8L ALL-source income, < 5 acres agri land, < 1000 sq ft flat, < 100/200 sq yd plot). 3) Remember EWS does NOT apply to Deemed Universities.",
        "Still train for Top-23,000 AIR in mocks so you clear both Open and EWS cutoffs cleanly."
      ],
      "formulaBox": {
        "label": "EWS Safety Benchmark",
        "formula": "Target Top-24,000 AIR + Fresh Post-April 1 EWS Certificate = Safe AIQ Govt MBBS!",
        "example": "An expired February/March EWS certificate triggers immediate category cancellation in MCC Round 1."
      },
      "bullets": [
        {
          "lead": "All Income Sources Count",
          "text": "Unlike OBC-NCL, EWS includes salary and agricultural income inside the Rs 8 lakh cap."
        },
        {
          "lead": "Apply in April Week 1",
          "text": "Give your Tehsildar/SDM office 2–3 weeks before counseling rushes."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much lower is the NEET EWS cutoff compared to General category?",
      "answer": "In 15% AIQ government MBBS seats, GEN-EWS typically closes about 2,500 to 4,000 ranks below General (~AIR 25,500–29,500 vs ~23,500–26,500)."
    },
    {
      "question": "Is EWS reservation applicable in Deemed or Private Medical Colleges?",
      "answer": "No—the 10% GEN-EWS reservation generally applies to Government Medical Colleges, AIIMS, Central Universities, and ESIC seats, not Deemed or Private Management seats."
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
