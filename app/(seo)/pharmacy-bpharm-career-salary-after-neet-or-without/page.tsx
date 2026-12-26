import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "pharmacy-bpharm-career-salary-after-neet-or-without",
  "breadcrumbLabel": "B.Pharm Scope & Salary",
  "examFocus": "NEET",
  "metaTitle": "B.Pharm (Pharmacy) Career & Salary After NEET or Without NEET",
  "metaDescription": "Considering B.Pharm after NEET or PCM/PCB? Explore NIPER via GPAT, Pharma MBA (NMIMS/NIPER), Clinical Research, and realistic salary growth.",
  "keywords": [
    "BPharm career scope and salary",
    "pharmacy after NEET",
    "GPAT NIPER salary India"
  ],
  "h1": "B.Pharm (Pharmacy) Career & Salary After NEET or Without NEET: R&D, GPAT & Pharma MBA",
  "readTime": "3 min read",
  "quickSummary": "B.Pharm is a versatile 4-year degree open to both PCB and PCM students (no NEET required in most states). While starting QA/production salaries are modest (₹3–4.5 LPA), pairing B.Pharm with GPAT (NIPER M.Pharm) or a Pharma MBA pushes packages to ₹10–22+ LPA.",
  "sections": [
    {
      "heading": "1. B.Pharm Career Tracks & Salary Progression",
      "paragraphs": [
        "India is the 'Pharmacy of the World'—Sun Pharma, Cipla, Dr. Reddy's, Novartis, IQVIA, and AstraZeneca recruit thousands of pharma graduates in R&D, Clinical Trials, Pharmacovigilance, and Regulatory Affairs.",
        "Do not stop at a plain B.Pharm from an average college; target ICT Mumbai, Jamia Hamdard, NIPER (for Masters), Manipal, or top state govt colleges."
      ],
      "table": {
        "caption": "B.Pharm Career Paths & Compensation",
        "headers": [
          "Track",
          "Next Step After B.Pharm",
          "Typical Package"
        ],
        "rows": [
          [
            "Clinical Research / Pharmacovigilance",
            "Direct / PG Diploma (IQVIA, Parexel)",
            "₹4L – ₹9L LPA (grows fast with 3 yrs exp)"
          ],
          [
            "M.Pharm / MS Pharm (R&D, Formulation)",
            "GPAT -> NIPER / ICT Mumbai",
            "₹7L – ₹12L LPA starting"
          ],
          [
            "Pharma MBA / Healthcare Mgmt",
            "CAT / NMAT / NIPER-MBA",
            "₹12L – ₹22L+ LPA (Product Mgmt / Consulting)"
          ],
          [
            "Govt Drug Inspector / Pharmacist",
            "State PSC / SSC / UPSC",
            "₹55k – ₹85k/mo Govt stability"
          ]
        ]
      },
      "mustRead": {
        "label": "Alternative Careers After NEET",
        "href": "/neet-failed-alternative-career-options-2027"
      }
    },
    {
      "heading": "2. B.Pharm vs Pharm.D (6 Years): Which Should You Pick?",
      "paragraphs": [
        "Choose 4-year B.Pharm if you want industry R&D, Pharma MBA, regulatory affairs, or faster entry into corporate jobs.",
        "Choose 6-year Pharm.D mainly if you plan to move abroad (US/Canada/Middle East clinical pharmacy) or want hospital clinical-pharmacy practice."
      ],
      "formulaBox": {
        "label": "Pharma Growth Formula",
        "formula": "B.Pharm (Govt/Top College) + GPAT (NIPER) or Pharma MBA = High-Growth Corporate Healthcare Career",
        "example": "Pharmacovigilance and Regulatory Affairs offer great work-life balance and hybrid corporate roles."
      },
      "bullets": [
        {
          "lead": "Check PCI Approval",
          "text": "Ensure any B.Pharm college you join is approved by the Pharmacy Council of India (PCI)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is NEET required for B.Pharm admission in India?",
      "answer": "Mostly no—B.Pharm admissions typically happen through state CETs (MHT-CET, KCET, WBJEE, AP/TS EAMCET), CUET, or university tests, though a few institutes accept NEET."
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
