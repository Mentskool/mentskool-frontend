import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-financial-burden-low-cost-preparation",
  "breadcrumbLabel": "Low-Cost NEET Drop Prep",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Financial Burden",
  "metaDescription": "Can't spend ₹1.5L+ on Kota/Allen/Aakash for a NEET drop? Crack 640+ under ₹6,000 using NCERT, free lectures, PYQs, and a test series.",
  "keywords": [
    "low cost NEET preparation dropper",
    "crack NEET without expensive coaching",
    "free NEET dropper resources"
  ],
  "h1": "NEET Dropper Financial Burden: Complete Low-Cost Preparation Plan (Under ₹6,000)",
  "readTime": "3 min read",
  "quickSummary": "NEET is the single most textbook-faithful exam in India: ~85% of Biology and Chemistry comes straight from ₹700 NCERT books. You can build a 640+ ranker stack for under ₹6,000 without taking loans for offline coaching.",
  "sections": [
    {
      "heading": "1. Complete Under-₹6,000 NEET Dropper Stack",
      "paragraphs": [
        "Unlike exams requiring obscure reference volumes, NEET punishes students who ignore NCERT to chase expensive coaching modules.",
        "Invest only in fresh unmarked NCERTs (to highlight cleanly), a 15-year NEET PYQ book, and one offline/OMR test series."
      ],
      "table": {
        "caption": "Budget NEET Dropper Resource Stack (~₹4,500–₹6,000 Total)",
        "headers": [
          "Resource",
          "Exact Recommendation",
          "Approx Cost"
        ],
        "rows": [
          [
            "Core Textbooks",
            "NCERT Bio, Chem, Physics (Class 11 & 12)",
            "₹1,200"
          ],
          [
            "Concept Lectures",
            "Structured free YouTube NEET playlists (1 teacher/subject)",
            "₹0"
          ],
          [
            "MCQ & PYQ Bank",
            "NCERT Exemplar + 15-Yr Chapterwise NEET PYQs (PCB)",
            "₹1,400–₹1,800"
          ],
          [
            "OMR Test Series",
            "National Offline/Printable OMR Test Series",
            "₹1,500–₹2,800"
          ]
        ]
      },
      "mustRead": {
        "label": "Weekly Parent Progress Report",
        "href": "/neet-dropper-parent-weekly-progress-report-template"
      }
    },
    {
      "heading": "2. Why Cracking a Govt MBBS Seat Eliminates Financial Stress",
      "paragraphs": [
        "Winning a government MBBS seat (₹10k–₹60k/year fees vs ₹15L–₹25L/year private MBBS) saves your family ₹60–90+ Lakhs.",
        "Use that motivation to protect every study hour without feeling guilty about skipping pricey coaching."
      ],
      "formulaBox": {
        "label": "Zero-Bloat NEET Formula",
        "formula": "Fresh NCERTs + 15-Yr PYQs + Printable OMR Mocks = Identical Paper Readiness at <5% Cost",
        "example": "Print free blank 200-bubble OMR sheets and practice bubbling at 2:00–5:20 PM every Sunday."
      },
      "bullets": [
        {
          "lead": "Check State/National Scholarships",
          "text": "Once you enter a GMC, multiple central/state merit-cum-means scholarships cover hostel and mess costs."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I crack AIIMS or GMC from home without joining Allen or Aakash?",
      "answer": "Yes—if you master NCERT line-by-line, solve 15 years of PYQs + NCERT Exemplar, and take 25+ timed OMR mock tests under strict 2:00–5:00/5:20 PM conditions."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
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
