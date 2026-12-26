import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "bpt-physiotherapy-career-and-salary-after-neet",
  "breadcrumbLabel": "BPT Physiotherapy Scope & Salary",
  "examFocus": "NEET",
  "metaTitle": "BPT (Physiotherapy) Career & Salary After NEET",
  "metaDescription": "Thinking about Bachelor of Physiotherapy (BPT) after NEET? Complete guide to 4.5-year curriculum, hospital vs clinic earnings, and sports physio.",
  "keywords": [
    "BPT physiotherapy salary in India",
    "physiotherapy career after NEET",
    "is BPT good career option"
  ],
  "h1": "BPT (Physiotherapy) Career & Salary After NEET: Clinical Scope, MPT & Sports Rehab",
  "readTime": "3 min read",
  "quickSummary": "Bachelor of Physiotherapy (BPT) is a 4.5-year clinical degree (4 years study + 6 months internship) with growing demand in orthopedics, neuro-rehab, sports franchises, and independent clinic practice.",
  "sections": [
    {
      "heading": "1. BPT Career Tracks & Realistic Earnings",
      "paragraphs": [
        "Initial hospital salaries right after BPT are modest (₹22k–₹35k/month), so long-term income depends heavily on specialization (MPT in Ortho/Sports/Neuro) and building your own patient base.",
        "Physiotherapists working with sports academies, corporate ergonomics, or owning multi-bed clinics earn well into ₹8L–₹20L+/year."
      ],
      "table": {
        "caption": "BPT Career & Earning Progression",
        "headers": [
          "Stage / Track",
          "Requirement",
          "Typical Earning Range"
        ],
        "rows": [
          [
            "Fresher Hospital Physio",
            "BPT + 6-month internship",
            "₹22,000 – ₹35,000/month"
          ],
          [
            "Senior / MPT Specialist",
            "2-Year MPT (Ortho/Sports/Neuro)",
            "₹45,000 – ₹85,000/month"
          ],
          [
            "Independent Clinic / Home Rehab",
            "3–5 yrs clinical skill + trust",
            "₹8L – ₹20L+/year"
          ],
          [
            "Abroad (Canada / Australia / UK)",
            "Licensing exams + bridging",
            "High global demand; ₹35L–₹65L+ equiv"
          ]
        ]
      },
      "mustRead": {
        "label": "Alternative Careers After NEET",
        "href": "/neet-failed-alternative-career-options-2027"
      }
    },
    {
      "heading": "2. How to Choose a Good BPT College",
      "paragraphs": [
        "Always pick a BPT college attached to a busy multi-specialty hospital (Govt or reputed deemed university) so your clinical exposure to real post-op ortho and neuro cases is strong.",
        "Avoid standalone colleges with zero patient footfall."
      ],
      "formulaBox": {
        "label": "BPT Success Formula",
        "formula": "High-Patient-Load Hospital College + MPT Specialization + Own Clinic/Sports Niche = Strong Practice",
        "example": "Hands-on manual therapy skill and patient communication matter more than college brand name."
      },
      "bullets": [
        {
          "lead": "Can BPT Graduates Use 'Dr.'?",
          "text": "Yes, physiotherapists commonly use 'Dr. [Name] (PT)' suffix per professional practice norms, though they are rehabilitation specialists, not medical/surgical prescribers."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does BPT require NEET-UG?",
      "answer": "Many state and deemed universities use NEET-UG scores for BPT admissions, while several universities accept CUET or state paramedical entrance exams."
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
