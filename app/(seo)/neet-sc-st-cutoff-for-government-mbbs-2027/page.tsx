import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-sc-st-cutoff-for-government-mbbs-2027",
  "breadcrumbLabel": "SC & ST NEET Cutoff 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET SC & ST Cutoff for Government MBBS 2027 (AIQ vs State",
  "metaDescription": "Realistic 2027 All-India Rank & percentile targets for SC (15%) and ST (7.5%) candidates in MCC 15% AIQ, AIIMS, and State GMCs.",
  "keywords": [
    "NEET SC ST cutoff for government MBBS 2027",
    "SC cutoff NEET AIQ rank",
    "ST cutoff NEET MBBS 2027"
  ],
  "h1": "NEET SC & ST Cutoff for Government MBBS 2027 (AIQ vs State Quota Ranks)",
  "readTime": "3 min read",
  "quickSummary": "Under Central MCC reservation (15% SC and 7.5% ST), SC and ST candidates have clear, achievable All-India Rank windows for both AIIMS and state government medical colleges. Anchoring on AIR rank—instead of volatile raw marks—keeps your 2027 preparation accurate.",
  "sections": [
    {
      "heading": "1. SC & ST Realistic Closing AIR Bands (AIQ & AIIMS)",
      "paragraphs": [
        "Notice that in high-cutoff states (Rajasthan, Delhi, Bihar, UP), 85% State SC/ST ranks stay tight—whereas in MP, Maharashtra, West Bengal, Odisha, and North-East states, state-quota SC/ST cutoffs drop much further.",
        "Here are realistic AIR benchmarks to aim for."
      ],
      "table": {
        "headers": [
          "Target Tier",
          "SC Closing AIR Band (Approx)",
          "ST Closing AIR Band (Approx)"
        ],
        "rows": [
          [
            "AIIMS New Delhi",
            "~AIR 650 – 850",
            "~AIR 1,500 – 2,200"
          ],
          [
            "Top-10 AIIMS Campuses",
            "~AIR 5,000 – 18,000",
            "~AIR 12,000 – 35,000"
          ],
          [
            "15% AIQ Govt MBBS (Round 1–3)",
            "~AIR 1,15,000 – 1,45,000",
            "~AIR 1,55,000 – 1,85,000"
          ],
          [
            "85% State Quota GMCs (Favorable States)",
            "~AIR 1,40,000 – 2,20,000+",
            "~AIR 1,90,000 – 3,50,000+"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Marks Needed for Top 10 AIIMS",
        "href": "/neet-marks-needed-for-top-10-aiims-category-wise"
      }
    },
    {
      "heading": "2. Don't Forget State Caste Validity & Central Format Checks",
      "paragraphs": [
        "States like Maharashtra require an additional 'Caste Validity Certificate' (from Scrutiny Committee) alongside your Caste Certificate—apply for it months before June counseling!",
        "Even if targeting SC/ST seats, aim to push Biology above 300+ and Chemistry above 130+ so you comfortably beat Stray-round stress."
      ],
      "formulaBox": {
        "label": "SC/ST Safe Target Rule",
        "formula": "SC Target: Under AIR 1,00,000 (~95%ile)  |  ST Target: Under AIR 1,40,000 (~93%ile)",
        "example": "Hitting these AIR cushions gives you clean choices across AIQ GMCs and even newer AIIMS."
      },
      "bullets": [
        {
          "lead": "Check Tuition Fee Waivers",
          "text": "Many state GMCs and NSP Top-Class schemes waive tuition or reimburse hostel fees for SC/ST students."
        },
        {
          "lead": "Fill 150+ AIQ Choices",
          "text": "Never restrict MCC choices purely to 5 nearby colleges."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What All-India Rank is safe for an SC candidate to get a Govt MBBS seat via AIQ?",
      "answer": "In recent MCC cycles, 15% AIQ government MBBS seats for SC candidates have closed roughly between AIR 1,20,000 and 1,45,000 (aim under 1,10,000 AIR for comfort)."
    },
    {
      "question": "What AIR is needed for ST candidates in 15% AIQ government MBBS?",
      "answer": "15% AIQ ST government MBBS seats typically close around AIR 1,55,000 to 1,85,000, while state quotas in several states extend further."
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
