import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-280-marks-am-i-safe-for-jee-advanced-cutoff",
  "breadcrumbLabel": "280 Marks in JEE Main Reality",
  "examFocus": "JEE",
  "metaTitle": "280 Marks in JEE Main: Am I Safe for JEE Advanced & AIR",
  "metaDescription": "What 280/300 in JEE Main means in 2027: 99.99+ percentile, Top-150 CRL rank, 100% safety for JEE Advanced cutoff, and avoiding April burnout.",
  "keywords": [
    "280 marks in JEE Main rank",
    "280 marks JEE Main percentile",
    "top 100 rank JEE Main marks"
  ],
  "h1": "280 Marks in JEE Main: Am I Safe for JEE Advanced & AIR Top-100? (2027)",
  "readTime": "3 min read",
  "quickSummary": "At 280 out of 300 in JEE Main (losing barely 4–5 questions across all 75), you are not merely 'safe' for the JEE Advanced qualifying cutoff—you are competing for Top-50 to Top-200 All-India Rank! Your entire focus now shifts to converting speed into Top-100 JEE Advanced mastery.",
  "sections": [
    {
      "heading": "280/300 Score Breakdown & What It Secures Instantly",
      "paragraphs": [
        "280/300 corresponds to ~99.985–100.00 percentile in virtually every NTA shift, qualifying you ~7 full percentile points above General's ~93.2%ile JEE Advanced threshold."
      ],
      "table": {
        "caption": "280 Marks Benchmark Across Categories & Goals",
        "headers": [
          "Goal",
          "Status at 280/300",
          "Next Smart Move"
        ],
        "rows": [
          [
            "JEE Advanced Qualifying Cutoff",
            "100% Locked (~Top 0.01%)",
            "Zero need to worry about April JEE Main cutoff"
          ],
          [
            "IIIT-H / NIT Trichy CSE / DTU",
            "100% Locked (Top 200 CRL)",
            "Submit IIIT-H separate form on time"
          ],
          [
            "JEE Advanced AIR < 100 / 300",
            "Strong Foundation—Not Automatic!",
            "Shift 100% to 6-hr multi-concept Adv papers + Physics/Maths depth"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced 250 Marks Top IIT Branches",
        "href": "/jee-advanced-250-marks-top-iit-branch-possibilities"
      }
    },
    {
      "heading": "Why Some 280+ JEE Main Scorers Dip Slightly in JEE Advanced (And How to Prevent It)",
      "paragraphs": [
        "JEE Main rewards fast recall and routine pattern execution; JEE Advanced rewards sitting calmly for 6 minutes on an unfamiliar problem without panicking. Keep solving tough Olympiad/Adv-level problems in Rotational Motion, Electrochemistry, and Definite Integration."
      ],
      "formulaBox": {
        "label": "Top-100 Conversion Rule",
        "formula": "280+ in Jan -> Skip Main Formula Drudgery -> 16 Weeks of Pure JEE Adv Depth & Paper-2 Stamina",
        "example": "Protect 7.5 hours of sleep and keep weekly 6-hour CBT simulations sharp."
      },
      "bullets": [
        {
          "lead": "Check Class 12 75% Board Safety",
          "text": "Don't overlook CBSE/State Board English & practicals—75% aggregate remains mandatory for IITs!"
        },
        {
          "lead": "Master Partial-Marking Discipline",
          "text": "In JEE Adv Multiple-Correct, never guess a doubtful 3rd option for -2."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is 280 marks safe for JEE Advanced cutoff in General category?",
      "answer": "Yes, overwhelmingly—the General qualifying cutoff is ~93.2 percentile (~115–135 marks), whereas 280/300 scores ~99.985–100 percentile."
    },
    {
      "question": "What rank does 280 marks get in JEE Main?",
      "answer": "Depending on shift difficulty, 280/300 typically lands inside AIR 20 to AIR 250 nationwide."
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
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
    },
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
