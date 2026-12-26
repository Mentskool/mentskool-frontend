import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "iit-fee-structure-scholarship-and-loan-options-2027",
  "breadcrumbLabel": "IIT Fee Structure & Scholarships 2027",
  "examFocus": "JEE",
  "metaTitle": "IIT Fee Structure, Fee Waivers & Scholarships 2027 (Complete",
  "metaDescription": "Exact 2027 IIT B.Tech fee breakdown: Rs 1L/semester tuition, 100% SC/ST/PwD & < Rs 1L income waiver, 2/3rd waiver (< Rs 5L), and MCM scholarships.",
  "keywords": [
    "IIT fee structure 2027",
    "IIT tuition fee waiver income limit",
    "IIT scholarship merit cum means"
  ],
  "h1": "IIT Fee Structure, Fee Waivers & Scholarships 2027 (Complete Breakdown)",
  "readTime": "3 min read",
  "quickSummary": "No student who cracks JEE Advanced is ever forced to skip an IIT because of money. Across all 23 IITs, central government fee-waiver slabs cut tuition by 66.7% to 100% for economically weaker and reserved-category families—and zero-collateral Vidyalaxmi loans cover hostel/mess easily.",
  "sections": [
    {
      "heading": "IIT B.Tech Fee Structure & Official Tuition Waiver Slabs",
      "paragraphs": [
        "Standard IIT tuition is ~Rs 1,00,000 per semester (Rs 2L/year), plus ~Rs 35,000–50,000 per semester for hostel, mess, and campus charges."
      ],
      "table": {
        "caption": "2027 IIT Tuition Fee & Waiver Matrix",
        "headers": [
          "Student Category / Family Income",
          "Tuition Fee Per Semester",
          "Hostel + Mess (Approx/Sem)",
          "Total Annual Out-of-Pocket"
        ],
        "rows": [
          [
            "General / OBC / EWS (Income > Rs 5L/yr)",
            "Rs 1,00,000 (Full tuition)",
            "Rs 40,000 – 50,000",
            "~Rs 2.8L – 3.0L / year"
          ],
          [
            "Family Income Rs 1L – Rs 5L / yr",
            "Rs 33,333 (2/3rd Tuition Waiver!)",
            "Rs 40,000 – 50,000",
            "~Rs 1.45L – 1.65L / year"
          ],
          [
            "Family Income < Rs 1L / yr (All Categories)",
            "Rs 0 (100% Tuition Waiver!)",
            "Rs 40,000 – 50,000",
            "~Rs 80k – 1.0L / year"
          ],
          [
            "SC / ST / PwD (All Income Levels)",
            "Rs 0 (100% Tuition Waiver!)",
            "Rs 40,000 – 50,000",
            "~Rs 80k – 1.0L / year"
          ]
        ]
      },
      "mustRead": {
        "label": "NIT Fee Structure & Scholarships",
        "href": "/nit-fee-structure-and-scholarship-for-economically-weak"
      }
    },
    {
      "heading": "Merit-cum-Means (MCM), FFE & Alumni Scholarships",
      "paragraphs": [
        "Beyond the 2/3rd waiver, Merit-cum-Means (MCM) scholarships refund remaining tuition + give Rs 1,000/month pocket allowance to top 25% academic performers under Rs 4.5L income! External scholarships like Foundation for Excellence (FFE) and Reliance Foundation also support IITians."
      ],
      "formulaBox": {
        "label": "Income Certificate Rule",
        "formula": "Keep Tehsildar Annual Family Income Certificate (< Rs 1L or < Rs 5L) Ready Before Campus Reporting!",
        "example": "Tuition waivers are applied semester-by-semester upon submitting valid annual income proof."
      },
      "bullets": [
        {
          "lead": "Zero-Collateral SBI Scholar Loan",
          "text": "Every IIT campus has an on-campus SBI/Canara branch offering instant collateral-free loans up to Rs 20–40L."
        },
        {
          "lead": "Don't Fear IIT Fees",
          "text": "Focus 100% on JEE Advanced—financial aid at IITs is genuinely supportive."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the income limit for 100% tuition fee waiver at IITs?",
      "answer": "Students across any category with annual family income below Rs 1 lakh receive a 100% tuition fee waiver (and SC/ST/PwD students receive 100% tuition waiver regardless of income)."
    },
    {
      "question": "Does IIT fee waiver cover hostel and mess charges too?",
      "answer": "No—the central 100% or 2/3rd waiver applies strictly to academic tuition fees; hostel seat rent and mess bills are still paid (easily covered via MCM stipends or education loans)."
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
