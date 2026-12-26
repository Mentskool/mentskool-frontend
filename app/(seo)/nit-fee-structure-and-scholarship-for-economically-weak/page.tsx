import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "nit-fee-structure-and-scholarship-for-economically-weak",
  "breadcrumbLabel": "NIT Fee & Scholarships 2027",
  "examFocus": "JEE",
  "metaTitle": "NIT Fee Structure & Scholarships for Economically Weak",
  "metaDescription": "Complete 2027 NIT B.Tech fee breakdown (~Rs 62,500/sem tuition) plus 100% (< Rs 1L) & 2/3rd (< Rs 5L) remission rules, NSP, and state scholarships.",
  "keywords": [
    "NIT fee structure 2027",
    "NIT fee waiver income limit",
    "NIT scholarship economically weak"
  ],
  "h1": "NIT Fee Structure & Scholarships for Economically Weak Students (2027)",
  "readTime": "3 min read",
  "quickSummary": "All 31 National Institutes of Technology (NITs) follow the exact same central Ministry of Education tuition remission structure as IITs—making an NIT B.Tech degree even more affordable (~Rs 1.25L/year base tuition, dropping to Rs 0 tuition for < Rs 1L income and SC/ST/PwD).",
  "sections": [
    {
      "heading": "NIT B.Tech Tuition Remission & Total Annual Cost",
      "paragraphs": [
        "Standard NIT tuition is Rs 62,500 per semester (Rs 1,25,000/year), plus roughly Rs 30,000–45,000 per semester for hostel and mess depending on the city."
      ],
      "table": {
        "caption": "NIT 2027 Tuition & Waiver Breakdown",
        "headers": [
          "Income / Category",
          "Tuition Fee / Sem",
          "Hostel + Mess (Approx/Sem)",
          "Annual Total"
        ],
        "rows": [
          [
            "Gen / OBC / EWS (> Rs 5L/yr)",
            "Rs 62,500",
            "Rs 32,000 – 45,000",
            "~Rs 1.9L – 2.15L / year"
          ],
          [
            "Income Rs 1L – Rs 5L / yr",
            "Rs 20,833 (2/3rd Waiver!)",
            "Rs 32,000 – 45,000",
            "~Rs 1.05L – 1.30L / year"
          ],
          [
            "Income < Rs 1L / yr",
            "Rs 0 (100% Waiver!)",
            "Rs 32,000 – 45,000",
            "~Rs 65k – 90k / year"
          ],
          [
            "SC / ST / PwD",
            "Rs 0 (100% Waiver!)",
            "Rs 32,000 – 45,000",
            "~Rs 65k – 90k / year"
          ]
        ]
      },
      "mustRead": {
        "label": "Education Loan for IIT/NIT Comparison",
        "href": "/education-loan-for-iit-nit-sbi-vs-private-bank-comparison"
      }
    },
    {
      "heading": "Top Scholarships Available to NIT Students",
      "paragraphs": [
        "Apply on scholarships.gov.in (NSP) for Central Sector Scheme / Top Class SC-ST scholarships, plus state post-matric schemes (note: usually you can hold ONE major govt scholarship at a time—never double-claim!)."
      ],
      "formulaBox": {
        "label": "Income Remission Timing",
        "formula": "Pay Initial Sem Fee -> Submit Income Affidavit & Tehsildar Cert -> Get Remission Refund / Adjustment",
        "example": "Many NITs adjust or refund the remission amount within 60 days of semester verification."
      },
      "bullets": [
        {
          "lead": "IIITs Have Different Fee Rules",
          "text": "Note: Unlike NITs, many PPP-mode IIITs do NOT offer the Rs 1L/5L central tuition waiver—check each IIIT's fee page!"
        },
        {
          "lead": "Use SBI Scholar Loans",
          "text": "Top NITs qualify for zero-collateral SBI Scholar loans with low interest."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do NITs give 100% tuition fee waiver for income below Rs 1 lakh?",
      "answer": "Yes—all NITs grant 100% tuition fee remission to students with family annual income under Rs 1 lakh, and 2/3rd remission for Rs 1–5 lakh income."
    },
    {
      "question": "Do IIITs give the same fee waiver as NITs?",
      "answer": "Only centrally funded IIITs (like IIIT Allahabad/Gwalior/Jabalpur/Kancheepuram) follow partial central norms; PPP-mode IIITs typically charge full tuition without the 1L/5L remission."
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
