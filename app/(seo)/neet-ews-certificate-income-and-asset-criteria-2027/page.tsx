import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-ews-certificate-income-and-asset-criteria-2027",
  "breadcrumbLabel": "NEET EWS Certificate Criteria 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET GEN-EWS Certificate 2027",
  "metaDescription": "Check all 4 mandatory GEN-EWS eligibility rules for NEET UG 2027: < Rs 8L family income, agricultural land, residential flat/plot caps, and financial-year validity.",
  "keywords": [
    "NEET EWS certificate criteria 2027",
    "GEN EWS income asset limit NEET",
    "EWS certificate validity NEET counseling"
  ],
  "h1": "NEET GEN-EWS Certificate 2027: Income, Land/Flat Asset Limits & Validity",
  "readTime": "3 min read",
  "quickSummary": "Claiming 10% GEN-EWS reservation requires satisfying BOTH the Rs 8 lakh family gross annual income cap AND all four property/asset limits across your entire family unit (parents, siblings under 18, spouse). Missing any single asset limit voids the certificate.",
  "sections": [
    {
      "heading": "1. Complete GEN-EWS Income & Asset Eligibility Checklist",
      "paragraphs": [
        "Unlike OBC-NCL, GEN-EWS counts ALL sources of gross family income (salary + agriculture + business + profession) for the prior financial year (FY 2026–27 for 2027–28 admission).",
        "Your EWS certificate MUST be issued on or after April 1, 2027 (valid for FY 2027–28) by a Tehsildar/SDM/DM."
      ],
      "table": {
        "headers": [
          "EWS Criterion",
          "Strict Upper Limit (Must Satisfy ALL 5)",
          "Who Counts as 'Family'?"
        ],
        "rows": [
          [
            "Gross Annual Family Income",
            "Below Rs 8,00,000 (ALL sources included)",
            "Candidate + Parents + Siblings < 18 + Spouse"
          ],
          [
            "Agricultural Land",
            "Below 5 Acres",
            "Combined family holdings across India"
          ],
          [
            "Residential Flat",
            "Below 1,000 sq. ft.",
            "Combined family residential flats"
          ],
          [
            "Residential Plot (Notified Municipality)",
            "Below 100 sq. yards",
            "In notified municipal areas"
          ],
          [
            "Residential Plot (Non-Notified Area)",
            "Below 200 sq. yards",
            "In areas other than notified municipalities"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OBC-NCL Certificate Validity Rules",
        "href": "/neet-obc-ncl-certificate-income-limit-and-validity"
      }
    },
    {
      "heading": "2. Crucial Financial-Year Rule (Post-April 1 Issue)",
      "paragraphs": [
        "An EWS certificate issued in January or March 2027 belongs to FY 2026–27 and EXPIRES on March 31, 2027! Always get your fresh FY 2027–28 EWS certificate issued in April/May 2027.",
        "Remember: only General category candidates (not covered under SC/ST/OBC) can apply for GEN-EWS."
      ],
      "formulaBox": {
        "label": "EWS Validity Golden Rule",
        "formula": "Must Be Issued ON/AFTER April 1, 2027 (Valid for 2027–28) + All 5 Limits Satisfied",
        "example": "Keep Form-16 / ITRs / Revenue Patwari land records ready in March so April renewal takes under 10 days."
      },
      "bullets": [
        {
          "lead": "Not Covered Under SC/ST/OBC",
          "text": "Only General-category candidates outside SC/ST/OBC lists are eligible for GEN-EWS."
        },
        {
          "lead": "Check Central Annexure Format",
          "text": "Verify that the wording matches the standard DoPT EWS Income & Asset Certificate proforma."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is agricultural and salary income included in the Rs 8 lakh EWS limit?",
      "answer": "Yes—unlike OBC-NCL, GEN-EWS counts gross annual family income from ALL sources including salary, agriculture, business, and profession for the previous financial year."
    },
    {
      "question": "Why did my February EWS certificate get rejected in July NEET counseling?",
      "answer": "EWS certificates are valid for a single financial year (April 1 to March 31), so counseling in June–August requires a fresh EWS certificate issued on or after April 1 of that admission year."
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
