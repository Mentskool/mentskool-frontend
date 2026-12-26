import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "education-loan-for-iit-nit-sbi-vs-private-bank-comparison",
  "breadcrumbLabel": "IIT/NIT Education Loan Guide",
  "examFocus": "JEE",
  "metaTitle": "Education Loan for IIT & NIT",
  "metaDescription": "Compare 2027 B.Tech education loans for IIT, NIT, IIIT & BITS: zero-collateral SBI Scholar limits, interest concessions, moratorium, and Vidya Lakshmi.",
  "keywords": [
    "education loan for IIT NIT",
    "SBI scholar loan IIT NIT",
    "best bank for BTech education loan"
  ],
  "h1": "Education Loan for IIT & NIT: SBI Scholar vs Bank of Baroda vs Private Banks",
  "readTime": "3 min read",
  "quickSummary": "If you enter an IIT, NIT, BITS, or top IIIT, banks actively compete to lend to you WITHOUT collateral—often right inside your campus during orientation week! Stick strictly to public sector banks (SBI Scholar / Bank of Baroda / Canara) unless you need a niche NBFC.",
  "sections": [
    {
      "heading": "SBI Scholar vs Bank of Baroda vs Private Banks (2027)",
      "paragraphs": [
        "On-campus PSU bank branches inside IITs and NITs process Scholar loans within 5–10 days using just your Admission Letter and Fee Demand."
      ],
      "table": {
        "caption": "B.Tech Education Loan Comparison",
        "headers": [
          "Lender",
          "Zero-Collateral Limit (IIT/NIT)",
          "Interest Rate Edge",
          "Best For"
        ],
        "rows": [
          [
            "SBI Scholar Loan",
            "Up to Rs 20L–40L (tier-based, zero collateral!)",
            "Lowest floating PSU rates + 0.5% girl concession",
            "#1 choice for IIT/NIT/BITS/IIIT-H"
          ],
          [
            "Bank of Baroda / Canara / PNB",
            "Up to Rs 7.5L universal; higher for List-AA institutes",
            "Competitive PSU rates via Vidya Lakshmi",
            "Great backup or home-branch convenience"
          ],
          [
            "Private Banks / NBFCs (Axis/ICICI/Credila)",
            "Higher unsecured on select private colleges",
            "1.5%–3.5% higher APR + processing fees",
            "Only if college isn't on PSU Scholar list"
          ]
        ]
      },
      "mustRead": {
        "label": "IIT Fee Structure & Scholarships 2027",
        "href": "/iit-fee-structure-scholarship-and-loan-options-2027"
      }
    },
    {
      "heading": "Smart Repayment & Simple Interest Strategy",
      "paragraphs": [
        "Every PSU Scholar loan gives a full 4-year course moratorium + 6–12 months grace period. Because B.Tech students land jobs immediately in Year 4, paying off your Rs 8–10L loan within 18–24 months of graduating saves massive compounding interest!"
      ],
      "formulaBox": {
        "label": "Campus-Branch Shortcut",
        "formula": "Apply at On-Campus SBI Branch During Orientation Week -> Fastest Approval & Zero Middlemen",
        "example": "Carry parent PAN, Aadhaar, 6-month bank statement, ITR/income proof, and JoSAA Allotment Letter."
      },
      "bullets": [
        {
          "lead": "Check PM-Vidyalaxmi Portal",
          "text": "Apply digitally through PM-Vidyalaxmi / JanSamarth to check government interest-subsidy eligibility."
        },
        {
          "lead": "Claim Section 80E Tax Benefit",
          "text": "Full interest paid is tax-deductible for 8 years under Section 80E (old tax regime)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do I need property collateral for an IIT or NIT education loan?",
      "answer": "No—under SBI Scholar and similar PSU premier-institute schemes, IITs and top NITs/BITS qualify for collateral-free education loans up to Rs 20–40 lakhs."
    },
    {
      "question": "Can an education loan cover hostel, mess, and a laptop too?",
      "answer": "Yes—banks include tuition, hostel/mess bills, and a reasonable laptop allowance inside the sanctioned B.Tech loan limit."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Main Maths Weightage 2027",
      "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027",
      "tag": "Maths"
    },
    {
      "label": "JEE Main Physics Weightage",
      "href": "/jee-main-physics-chapter-wise-weightage-last-3-years",
      "tag": "Physics"
    },
    {
      "label": "JEE Main Chemistry Weightage",
      "href": "/jee-main-chemistry-chapter-wise-weightage-analysis",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 IITian Call (₹0)",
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
