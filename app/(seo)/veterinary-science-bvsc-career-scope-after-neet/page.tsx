import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "veterinary-science-bvsc-career-scope-after-neet",
  "breadcrumbLabel": "B.V.Sc Veterinary Scope",
  "examFocus": "NEET",
  "metaTitle": "Veterinary Science (B.V.Sc & A.H) After NEET",
  "metaDescription": "Missed MBBS by 20–50 marks? Explore B.V.Sc & A.H via NEET-UG (15% VCI + 85% State): IVRI/GADVASU cutoffs, Govt Vet Officer pay & pet-clinic boom.",
  "keywords": [
    "BVSc veterinary career scope after NEET",
    "veterinary cutoff in NEET",
    "veterinary doctor salary India"
  ],
  "h1": "Veterinary Science (B.V.Sc & A.H) After NEET: Cutoffs, Govt Officer Jobs & Private Practice",
  "readTime": "3 min read",
  "quickSummary": "B.V.Sc & A.H (5.5 years including 1-year internship) is India's hidden medical gem for 500–590 NEET scorers. You earn full 'Dr.' clinical authority, strong State Govt Veterinary Officer demand, and booming urban pet-clinic income.",
  "sections": [
    {
      "heading": "1. NEET Cutoff & Career Options After B.V.Sc & A.H",
      "paragraphs": [
        "Admissions happen via NEET-UG (15% All India VCI quota + 85% State Veterinary quota). Top colleges like IVRI Bareilly, GADVASU Ludhiana, TANUVAS Chennai, and MVC Mumbai have world-class hospitals.",
        "Because urban pet ownership in India is booming, skilled small-animal vet clinicians in metro cities earn remarkably well."
      ],
      "table": {
        "caption": "B.V.Sc Career Channels & Earnings",
        "headers": [
          "Career Track",
          "Entry / Exam",
          "Realistic Earnings"
        ],
        "rows": [
          [
            "State Govt Veterinary Officer",
            "State PSC Exam (Low competition!)",
            "₹65,000 – ₹90,000/month + allowances"
          ],
          [
            "Urban Pet Clinic / Surgery",
            "B.V.Sc + M.V.Sc (Surgery/Medicine)",
            "₹10L – ₹25L+ LPA (independent clinics)"
          ],
          [
            "Remount Veterinary Corps (Army)",
            "Interview post-B.V.Sc",
            "Commissioned Army Officer pay & perks"
          ],
          [
            "Dairy / Pharma / Poultry Corporate",
            "Campus / Direct",
            "₹6L – ₹14L LPA"
          ]
        ]
      },
      "mustRead": {
        "label": "B.Sc Nursing Career & Salary",
        "href": "/bsc-nursing-career-salary-scope-after-neet-failure"
      }
    },
    {
      "heading": "2. Why B.V.Sc Beats Low-ROI Drop Cycles for Many Students",
      "paragraphs": [
        "If you genuinely enjoy biology, anatomy, and hands-on clinical surgery—and scored 520–585 in NEET—taking a govt B.V.Sc seat gives you a respected doctor career with almost zero unemployment.",
        "M.V.Sc in Veterinary Surgery & Radiology or Veterinary Medicine opens even higher specialist demand."
      ],
      "formulaBox": {
        "label": "Vet Career ROI",
        "formula": "Govt B.V.Sc Seat (Low Fees) + Govt Vet Officer or Urban Pet Clinic = High Stability + Clinical Respect",
        "example": "Don't forget to register separately for VCI All-India 15% counseling after NEET results!"
      },
      "bullets": [
        {
          "lead": "Check State Quota Cutoffs",
          "text": "85% state veterinary cutoffs are often 30–60 marks lower than 15% VCI All-India cutoffs."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What NEET score is safe for a government B.V.Sc seat?",
      "answer": "Under the 15% All-India VCI quota, General category cutoffs typically sit around 510–570+ depending on the year's paper difficulty; 85% state quotas can be lower."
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
