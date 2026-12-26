import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-category-wise-cutoff-trend-2020-to-2027",
  "breadcrumbLabel": "NEET Cutoff Trends 2020–2027",
  "examFocus": "NEET",
  "metaTitle": "NEET Category-Wise Cutoff Trend (2020 to 2027)",
  "metaDescription": "Clear distinction between NEET qualifying cutoff (50th/40th percentile) vs actual government MBBS admission cutoff across General, EWS, OBC, SC, and ST.",
  "keywords": [
    "NEET category wise cutoff trend",
    "NEET qualifying marks vs MBBS cutoff",
    "NEET AIQ cutoff 2020 to 2027"
  ],
  "h1": "NEET Category-Wise Cutoff Trend (2020 to 2027): Qualifying vs AIQ GMC Ranks",
  "readTime": "3 min read",
  "quickSummary": "The biggest confusion among first-time NEET families is thinking 'qualifying NEET' (50th percentile, ~130–160 marks) gets a government medical seat! Here is the multi-year reality comparing Qualifying Cutoffs vs real 15% AIQ Government MBBS Admission Cutoffs.",
  "sections": [
    {
      "heading": "1. Qualifying Percentile vs Actual AIQ Govt MBBS Closing Ranks",
      "paragraphs": [
        "Passing the 50th percentile (~140–164 marks) only makes you eligible to apply for private/deemed/abroad MBBS—to win a 15% AIQ Government MBBS seat, you need top ~1% to 5% rank depending on category.",
        "Good news: MBBS seats across India have crossed 1.15+ lakh, helping AIR cutoffs expand gradually even as competition grows."
      ],
      "table": {
        "headers": [
          "Category",
          "Qualifying Percentile (Eligibility Only)",
          "Actual 15% AIQ Govt MBBS Closing AIR (Approx)"
        ],
        "rows": [
          [
            "General (UR)",
            "50th Percentile",
            "~AIR 23,000 – 26,500"
          ],
          [
            "GEN-EWS",
            "50th Percentile",
            "~AIR 25,000 – 29,000"
          ],
          [
            "OBC-NCL",
            "40th Percentile",
            "~AIR 24,000 – 27,500"
          ],
          [
            "SC",
            "40th Percentile",
            "~AIR 1,25,000 – 1,45,000"
          ],
          [
            "ST",
            "40th Percentile",
            "~AIR 1,60,000 – 1,85,000"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET EWS/OBC/SC/ST Percentile Analysis",
        "href": "/neet-ews-obc-sc-st-cutoff-percentile-analysis-2027"
      }
    },
    {
      "heading": "2. Why OBC-NCL & EWS Closing Ranks Sit Very Close to General in AIQ",
      "paragraphs": [
        "Notice that in 15% AIQ, UR, OBC-NCL, and EWS close within just a few thousand ranks of each other (~AIR 24k–29k) because huge numbers of high-scoring OBC/EWS candidates compete at the top.",
        "Always aim for top-20,000 AIR regardless of category so your seat is 100% cushion-safe."
      ],
      "formulaBox": {
        "label": "Seat-Target Anchor",
        "formula": "Target Top-20,000 AIR (UR/OBC/EWS) or Top-1,10,000 AIR (SC) / 1,45,000 (ST)",
        "example": "Focus on percentile & mock AIR rather than guessing raw marks before seeing May's paper difficulty."
      },
      "bullets": [
        {
          "lead": "Qualifying != Govt Admission",
          "text": "Never stop pushing once you cross 450 in mocks—keep driving toward your category's real admission rank."
        },
        {
          "lead": "Check State-Wise Variations",
          "text": "Your 85% state quota closing rank can be far better (or tighter) than 15% AIQ."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does clearing the NEET qualifying marks get me a government MBBS seat?",
      "answer": "No—the qualifying cutoff (50th percentile for General/EWS, 40th percentile for OBC/SC/ST) only makes you eligible for private/deemed/foreign MBBS counseling; government MBBS seats require much higher ranks."
    },
    {
      "question": "Why are General, OBC, and EWS cutoffs so close in NEET AIQ?",
      "answer": "Because a very large share of top-30,000 NEET scorers belong to OBC-NCL and EWS categories, compressing their closing ranks close to General."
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
