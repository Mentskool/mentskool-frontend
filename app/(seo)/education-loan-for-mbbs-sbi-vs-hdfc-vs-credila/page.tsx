import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "education-loan-for-mbbs-sbi-vs-hdfc-vs-credila",
  "breadcrumbLabel": "MBBS Education Loan Comparison",
  "examFocus": "NEET",
  "metaTitle": "Education Loan for MBBS in India",
  "metaDescription": "Compare MBBS education loans in India: SBI Scholar/Global Ed-Vantage, Bank of Baroda, Vidya Lakshmi, collateral rules above Rs 7.5L, and moratorium periods.",
  "keywords": [
    "education loan for MBBS in India",
    "SBI education loan for MBBS",
    "HDFC Credila vs SBI MBBS loan"
  ],
  "h1": "Education Loan for MBBS in India: SBI vs Bank of Baroda vs HDFC Credila (2027)",
  "readTime": "4 min read",
  "quickSummary": "Whether you need Rs 3–5 lakh for a government MBBS hostel/laptop or Rs 40–70 lakh for a semi-government/private MBBS seat, choosing the right bank saves lakhs in interest. Public sector banks (SBI, Bank of Baroda, Canara) beat private NBFCs sharply on interest rates and moratorium fairness.",
  "sections": [
    {
      "heading": "1. SBI vs Bank of Baroda vs HDFC Credila for MBBS (2027)",
      "paragraphs": [
        "Note that collateral-free limits up to Rs 7.5 lakh (or higher under PM-Vidyalaxmi / premier institute Scholar lists like AIIMS & top GMCs) make government MBBS funding fast and cheap.",
        "For loans above Rs 7.5–10 lakh at private medical colleges, banks almost always require residential/FD collateral equal to 100–115% of loan value."
      ],
      "table": {
        "headers": [
          "Lender",
          "Collateral-Free Limit",
          "Interest Rate Band (Check 2027)",
          "Key Highlight"
        ],
        "rows": [
          [
            "SBI (Scholar / Student Loan)",
            "Up to Rs 7.5L (higher up to Rs 20–40L for top AIIMS/list)",
            "Lower PSU floating rates (~8.5%–10.5% check)",
            "0.5% girl student concession; fair simple interest during study"
          ],
          [
            "Bank of Baroda / Canara / PNB",
            "Up to Rs 7.5L (plus Vidya Lakshmi / PM-Vidyalaxmi)",
            "Competitive PSU rates (~8.5%–10.8%)",
            "Fast processing via Vidya Lakshmi / JanSamarth portal"
          ],
          [
            "HDFC Credila / Auxilo (NBFC)",
            "Can offer higher unsecured limits for select profiles",
            "Higher rates (~10.5%–13.5%+) + fees",
            "Faster approval if lacking collateral, but much higher EMI cost"
          ]
        ]
      },
      "mustRead": {
        "label": "Private MBBS vs Drop Decision",
        "href": "/neet-should-i-join-private-college-or-take-drop"
      }
    },
    {
      "heading": "2. How MBBS Moratorium & Section 80E Tax Deduction Work",
      "paragraphs": [
        "MBBS takes 5.5 years (4.5 yrs study + 1 yr internship) plus a standard 6–12 month grace moratorium—meaning full EMIs start ~6.5 years after admission. Paying just simple interest during MBBS slashes total debt significantly!",
        "Under Section 80E of the Income Tax Act (old regime check), 100% of education loan interest paid is tax-deductible for up to 8 years."
      ],
      "formulaBox": {
        "label": "PSU-First Loan Rule",
        "formula": "Apply First via Vidya Lakshmi / PM-Vidyalaxmi to SBI / BoB -> Avoid High-APR NBFCs Unless Necessary",
        "example": "Even a 2% lower interest rate on a Rs 40 lakh MBBS loan saves over Rs 7–10 lakhs over repayment."
      },
      "bullets": [
        {
          "lead": "Check PM-Vidyalaxmi / CSIS Subsidy",
          "text": "Families with annual income under Rs 4.5–8 lakh qualify for government interest-subsidy schemes during the moratorium!"
        },
        {
          "lead": "Keep Allotment & Fee Letter Ready",
          "text": "Banks sanction education loans immediately upon showing MCC/State Allotment Letter + official college fee demand."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get a collateral-free education loan for government MBBS / AIIMS?",
      "answer": "Yes—PSU banks offer up to Rs 7.5 lakh without collateral universally, and up to Rs 20–40+ lakh without collateral under premier institute lists (like AIIMS and top GMCs) or PM-Vidyalaxmi guarantee schemes."
    },
    {
      "question": "When do MBBS education loan EMIs start?",
      "answer": "Standard education loans include a moratorium covering the full 5.5-year MBBS course (including internship) plus 6 to 12 months afterward before full EMIs begin."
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
