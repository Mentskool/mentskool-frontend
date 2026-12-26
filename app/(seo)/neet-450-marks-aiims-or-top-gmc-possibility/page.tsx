import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-450-marks-aiims-or-top-gmc-possibility",
  "breadcrumbLabel": "450 Marks in NEET: Real Chances",
  "examFocus": "NEET",
  "metaTitle": "450 Marks in NEET: Is AIIMS or Government Medical College",
  "metaDescription": "Truth check for 450/720 NEET scorers: AIIMS possibility by category (SC/ST/PwD vs UR/OBC), 85% state GMCs, Govt BDS/BAMS, and private MBBS.",
  "keywords": [
    "450 marks in NEET AIIMS possible",
    "450 marks in NEET government college",
    "what can I get with 450 marks NEET"
  ],
  "h1": "450 Marks in NEET: Is AIIMS or Government Medical College Possible? (2027)",
  "readTime": "3 min read",
  "quickSummary": "With 450 out of 720, can you get AIIMS or a government medical college? For General, OBC, and EWS candidates, 450 is still well short of AIIMS and GMCs—yet for ST (and SC in lower-cutoff states or tough papers), 450 puts government MBBS and top Govt BDS/BAMS squarely in reach.",
  "sections": [
    {
      "heading": "1. AIIMS vs State GMC Reality at 450/720 (By Category)",
      "paragraphs": [
        "Even the newest peripheral AIIMS campuses typically require much higher marks for UR/OBC/EWS (~AIR 2,500–5,500+ range) and SC (~AIR 20,000–38,000+), so manage expectations honestly.",
        "Here is the exact realistic landscape at 450/720."
      ],
      "table": {
        "headers": [
          "Category",
          "AIIMS Possibility at 450",
          "State GMC (85%) / Other Govt Seats"
        ],
        "rows": [
          [
            "General / OBC-NCL / EWS",
            "Not possible (except PwD horizontal)",
            "No regular GMC; strong Semi-Govt / Pvt MBBS + Govt BAMS/BHMS"
          ],
          [
            "SC Category",
            "Unlikely for AIIMS (need higher AIR)",
            "Borderline/Possible in lower-cutoff 85% states + strong Govt BDS!"
          ],
          [
            "ST Category",
            "Close/Borderline in peripheral AIIMS in tough papers",
            "Strong chance at State Quota GMCs + AIQ Mop-Up/Stray!"
          ],
          [
            "PwD (All Categories)",
            "Possible across several AIIMS & GMCs",
            "Strong 5% horizontal quota chances—verify at MCC center!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Marks Needed for Top 10 AIIMS",
        "href": "/neet-marks-needed-for-top-10-aiims-category-wise"
      }
    },
    {
      "heading": "2. High-Value Choices at 450 If Not Taking a Drop",
      "paragraphs": [
        "At 450/720, General/OBC students often secure affordable semi-government/private state-quota MBBS (e.g., Karnataka KEA / Kerala / MP/MH schemes if eligible), Government BAMS/BHMS, or Govt/Pvt BDS.",
        "If this was your Class 12 attempt and you studied lightly, jumping 450 -> 630+ in one focused drop is highly realistic."
      ],
      "formulaBox": {
        "label": "450 Score Reality Check",
        "formula": "UR/OBC: 150–180 Marks Away From GMC  |  ST / PwD: Active GMC Contender!",
        "example": "Check your exact All-India Rank on result day—ranks matter more than raw 450 marks."
      },
      "bullets": [
        {
          "lead": "Don't Miss State Semi-Govt",
          "text": "Check Gujarat GMERS, Karnataka KEA Pvt, and Maharashtra semi-govt fee slabs."
        },
        {
          "lead": "Evaluate 1 Drop Carefully",
          "text": "If you got 450 in Attempt 1 with weak Physics, a 1-year drop has huge upside."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get into any AIIMS with 450 marks in NEET?",
      "answer": "Only PwD candidates (and occasionally ST candidates in unusually tough-paper years in peripheral AIIMS Stray rounds) reach AIIMS near 450; General, OBC, EWS, and SC require much higher scores."
    },
    {
      "question": "Can I get a government medical college with 450 marks?",
      "answer": "ST candidates in several states (and SC candidates in select lower-cutoff 85% states/tough papers) have realistic GMC chances at 450, while General/OBC/EWS need 560–640+ depending on state and paper difficulty."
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
