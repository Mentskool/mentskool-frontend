import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mbbs-vs-engineering-salary-comparison-10-year-view",
  "breadcrumbLabel": "MBBS vs Engineering 10-Year ROI",
  "examFocus": "NEET",
  "metaTitle": "MBBS vs Engineering Salary Comparison (10-Year View)",
  "metaDescription": "Doctor vs Engineer in India: compare total study years, private vs govt fees, starting pay at age 22 vs 27, and 10-year cumulative earnings.",
  "keywords": [
    "MBBS vs engineering salary comparison",
    "doctor vs engineer 10 year ROI India",
    "MBBS vs BTech income"
  ],
  "h1": "MBBS vs Engineering Salary Comparison (10-Year View): Honest Income, Stress & ROI",
  "readTime": "3 min read",
  "quickSummary": "Engineering pays much earlier (at age 21–22 after a 4-year B.Tech), while Medicine takes 9–11 years (MBBS + MD/MS) before peak consultant earnings kick in around age 30–32—but offers unmatched late-career stability and social autonomy.",
  "sections": [
    {
      "heading": "1. Age-by-Age Timeline: B.Tech (Tier-1/Good) vs Govt MBBS + MD",
      "paragraphs": [
        "Comparing 'fresher salary' at age 22 is misleading because an MBBS graduate at 23 is still entering residency/NEET-PG prep while an engineer already has 1–2 years of corporate salary.",
        "Look at the full 10-year arc from age 18 to age 28–32."
      ],
      "table": {
        "caption": "10-Year Financial & Lifestyle Comparison (Govt/Tier-1 Benchmarks)",
        "headers": [
          "Age / Year",
          "B.Tech (Good College + Tech)",
          "MBBS (Govt) -> MD/MS"
        ],
        "rows": [
          [
            "Age 18–22 (Years 1–4)",
            "4-yr B.Tech; starts earning ₹8L–₹20L+ at 22",
            "Still in MBBS Years 1–4 (stipend starts Year 5)"
          ],
          [
            "Age 23–25 (Years 5–7)",
            "₹14L–₹32L+ LPA (or MBA/MS abroad)",
            "Internship (₹15k–₹30k/mo) + NEET-PG + MD Yr 1"
          ],
          [
            "Age 26–28 (Years 8–10)",
            "₹22L–₹45L+ LPA (high savings compounding)",
            "MD/MS Residency (₹75k–₹1.1L/mo stipend)"
          ],
          [
            "Age 30+ (Long Term)",
            "High income, but layoff/upskilling pressure",
            "Consultant / Specialist: ₹18L–₹50L+ & recession-proof"
          ]
        ]
      },
      "mustRead": {
        "label": "IIT vs AIIMS: Which Is Harder?",
        "href": "/iit-vs-aiims-which-is-harder-to-crack-analysis"
      }
    },
    {
      "heading": "2. The Private College Cost Trap Changes the Math",
      "paragraphs": [
        "Spending ₹80 Lakh–₹1.1 Crore on a private MBBS makes 10-year financial ROI very tough unless your family already owns a hospital/clinic or pays easily without debt.",
        "By contrast, a ₹5 Lakh Govt MBBS or ₹8–12 Lakh Tier-1/2 B.Tech both deliver strong lifetime wealth."
      ],
      "formulaBox": {
        "label": "10-Year Career Choice Rule",
        "formula": "Engineering = Fast Early Cashflow + Continuous Tech Upskilling | Medicine = Delayed Peak + Lifetime Clinical Autonomy",
        "example": "Never pick Medicine just for money—pick it only if you can handle 9 years of exams, night duties, and patient care."
      },
      "bullets": [
        {
          "lead": "Pick Based on 30-Year Daily Work",
          "text": "Ask yourself: would you rather debug systems/products in an office or treat patients in a hospital for the next 30 years?"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Who earns more in 10 years after Class 12: an IIT/NIT engineer or an MBBS doctor?",
      "answer": "In the first 10 years (age 18–28), a strong software/product engineer earns significantly more cumulative income because they start full-time work 5–6 years earlier; post-age 32, specialist doctors catch up strongly with lifelong job security."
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
