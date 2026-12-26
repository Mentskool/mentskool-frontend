import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "merchant-navy-career-after-12th-pcm-salary-and-life",
  "breadcrumbLabel": "Merchant Navy Career Guide",
  "examFocus": "JEE",
  "metaTitle": "Merchant Navy Career After 12th PCM",
  "metaDescription": "Want a tax-free international salary after 12th PCM? Complete guide to IMU-CET, DNS vs B.Tech Marine Engineering, sponsorship scams to avoid, and ship life.",
  "keywords": [
    "merchant navy after 12th PCM",
    "IMU CET DNS sponsorship",
    "merchant navy salary India"
  ],
  "h1": "Merchant Navy Career After 12th PCM: IMU-CET, DNS Sponsorship, Salary & Honest Ship Life",
  "readTime": "3 min read",
  "quickSummary": "Merchant Navy offers rapid financial growth (tax-free NRI earnings once you complete sea-time thresholds) via IMU-CET + company sponsorship—but ONLY join DG Shipping-approved institutes with verified company sponsorship to avoid placement traps.",
  "sections": [
    {
      "heading": "1. Deck Side (DNS/B.Sc) vs Engine Side (B.Tech Marine) & Pay",
      "paragraphs": [
        "There are two main officer routes after 12th PCM (>=60% PCM & >=50% English): the Navigation/Deck track (1-year DNS or 3-year B.Sc Nautical Science) and the Engineering track (4-year B.Tech Marine Engineering).",
        "DNS (Diploma in Nautical Science) is the fastest, lowest-fee route IF you secure a Shipping Company Sponsorship BEFORE admission."
      ],
      "table": {
        "caption": "Merchant Navy Officer Tracks & Realistic Monthly Pay (At Sea)",
        "headers": [
          "Rank / Stage",
          "Qualification / Exam",
          "Typical Monthly Pay (While Sailing)"
        ],
        "rows": [
          [
            "Deck / Engine Cadet",
            "IMU-CET + Company Sponsorship (DNS / B.Tech)",
            "₹35,000 – ₹65,000/mo stipend"
          ],
          [
            "3rd Officer / 4th Engineer",
            "CoC Exam after 12–18m sea time",
            "₹1.8L – ₹2.8L/month (tax-free if NRI days met)"
          ],
          [
            "2nd Officer / 3rd Engineer",
            "Sea-time + CoC upgrades",
            "₹3.5L – ₹5L/month"
          ],
          [
            "Captain / Chief Engineer",
            "Master / Class 1 CoC (~7–10 yrs)",
            "₹8L – ₹12L+/month while on contract"
          ]
        ]
      },
      "mustRead": {
        "label": "Pilot Training After 12th PCM",
        "href": "/pilot-training-career-after-12th-pcm-cost-and-process"
      }
    },
    {
      "heading": "2. The #1 Rule: Never Join Without Company Sponsorship (For DNS)",
      "paragraphs": [
        "Unscrupulous agents charge ₹10–15L for un-sponsored DNS seats, leaving cadets jobless without a ship to complete sea-time.",
        "Apply directly to legitimate shipping sponsorships (Anglo-Eastern, Fleet Management, Synergy, MSC, Great Eastern, TORM) alongside IMU-CET."
      ],
      "formulaBox": {
        "label": "Safe Merchant Navy Formula",
        "formula": "60%+ PCM + IMU-CET Rank + Direct Shipping Company Sponsorship = Guaranteed Cadetship",
        "example": "Be honest about ship life: 4–6 months away from home on ocean vessels requires high mental resilience."
      },
      "bullets": [
        {
          "lead": "Check DG Shipping Eyesight Rules",
          "text": "Deck side requires 6/6 unaided vision (no color blindness); Marine Engineering permits minor corrective glasses within limits."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the minimum PCM percentage for Merchant Navy after 12th?",
      "answer": "60% aggregate in Physics, Chemistry, and Mathematics (PCM) and at least 50% in English in Class 12, plus qualifying IMU-CET."
    }
  ],
  "relatedGuides": [
    {
      "label": "Alternative Careers After JEE",
      "href": "/jee-failed-alternative-career-options-2027",
      "tag": "JEE Guide"
    },
    {
      "label": "Alternative Careers After NEET",
      "href": "/neet-failed-alternative-career-options-2027",
      "tag": "NEET Guide"
    },
    {
      "label": "MBBS vs Engineering 10-Yr ROI",
      "href": "/mbbs-vs-engineering-salary-comparison-10-year-view",
      "tag": "Comparison"
    },
    {
      "label": "Book 1:1 Mentor Call (₹0)",
      "href": "/book-call",
      "tag": "1:1 Call"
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
