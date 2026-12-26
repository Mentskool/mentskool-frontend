import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-financial-stress-low-cost-preparation",
  "breadcrumbLabel": "Low-Cost JEE Drop Preparation",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper With Financial Stress",
  "metaDescription": "Can't afford ₹1.5L coaching fees for your JEE drop? Crack 99+ percentile under ₹8,000 using NCERT, free video playlists, PYQ books, and an affordable CBT test series.",
  "keywords": [
    "low cost JEE preparation dropper",
    "free resources for JEE dropper",
    "crack JEE without expensive coaching"
  ],
  "h1": "JEE Dropper With Financial Stress: Complete Low-Cost Preparation Blueprint (Under ₹8,000)",
  "readTime": "3 min read",
  "quickSummary": "Expensive ₹1.5L offline coaching is NOT a prerequisite for 99+ percentile anymore. With ₹3,000–₹8,000 spent smartly on PYQ books, NCERT, and a national CBT test series, you can access the exact same quality of JEE prep from home.",
  "sections": [
    {
      "heading": "1. Complete Under-₹8,000 JEE Dropper Resource Stack",
      "paragraphs": [
        "Do not feel guilty or disadvantaged if your family cannot spend lakhs on Kota hostels. Many 99.5+ percentile toppers now prepare on budget stacks.",
        "Spend money ONLY on printed PYQ books and a real CBT test series—use free, complete YouTube playlists (like Mohit Tyagi, Physics Galaxy, or PW free tracks) for concepts."
      ],
      "table": {
        "caption": "Zero-Bloat Budget JEE Dropper Stack (Total ~₹5,000–₹8,000)",
        "headers": [
          "Category",
          "Best Budget Choice",
          "Approx Cost"
        ],
        "rows": [
          [
            "Concept Lectures",
            "Complete structured YouTube playlists (1 teacher/subject)",
            "₹0"
          ],
          [
            "Chemistry Core",
            "NCERT Class 11 & 12 (Physical, Organic, Inorganic)",
            "₹600–₹900"
          ],
          [
            "Practice & PYQs",
            "Chapter-wise 2019–2026 JEE Main + Adv PYQ Books (PCM)",
            "₹1,500–₹2,000"
          ],
          [
            "CBT Test Series",
            "Reputed Online NTA-Pattern Test Series",
            "₹1,500–₹3,500"
          ],
          [
            "Local Reading Room (Optional)",
            "Quiet neighborhood study library if home is noisy",
            "₹600–₹1,000/mo"
          ]
        ]
      },
      "mustRead": {
        "label": "Kota vs Home for Drop Year",
        "href": "/jee-dropper-living-alone-in-kota-or-preparing-at-home"
      }
    },
    {
      "heading": "2. How to Stay Accountable Without Paid Coaching",
      "paragraphs": [
        "The only thing expensive coaching sells beyond content is a test schedule. Create your own non-negotiable Sunday 9 AM mock test rule.",
        "Also check JEE Main fee waivers/scholarships and IIT/NIT tuition-fee remissions (full or 2/3rd tuition waiver for family income under ₹1L–₹5L) so college fees never stop you after you crack the rank!"
      ],
      "formulaBox": {
        "label": "Budget Prep Equation",
        "formula": "NCERT + Printed 7-Yr PYQs + ₹2k CBT Test Series + Daily Schedule = 100% Equal Exam Readiness",
        "example": "NTA's exam paper doesn't check how much you paid for coaching—it only checks your 3-hour accuracy."
      },
      "bullets": [
        {
          "lead": "Never Pirate Random Paid PDFs Daily",
          "text": "Collecting 50 GB of Telegram folders wastes time; stick to NCERT + PYQ books + 1 standard sheet."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I really crack IIT or NIT without paid coaching?",
      "answer": "Yes. Thousands of students crack JEE Main and Advanced every year using free structured YouTube lectures, NCERT, chapter-wise PYQ books, and an affordable online CBT test series."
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
