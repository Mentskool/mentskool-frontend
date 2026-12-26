import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "cuet-preparation-alongside-jee-neet-is-it-feasible",
  "breadcrumbLabel": "CUET Alongside JEE or NEET",
  "examFocus": "NEET",
  "metaTitle": "CUET Preparation Alongside JEE or NEET",
  "metaDescription": "Should JEE and NEET aspirants also write CUET-UG? See syllabus overlap (90% NCERT!), extra effort needed, and top DU/BHU backup seats.",
  "keywords": [
    "CUET alongside JEE NEET",
    "should NEET aspirant give CUET",
    "CUET vs JEE NEET syllabus overlap"
  ],
  "h1": "CUET Preparation Alongside JEE or NEET: Is It Feasible & Worth Doing in 2027?",
  "readTime": "3 min read",
  "quickSummary": "Preparing for CUET alongside JEE or NEET requires almost zero extra technical study—because CUET domain papers (Physics, Chemistry, Maths, Biology) are 100% Class 12 NCERT! Only add 15 hours of English + General Test prep for a massive safety net.",
  "sections": [
    {
      "heading": "1. Syllabus Overlap Between JEE/NEET and CUET Domain Subjects",
      "paragraphs": [
        "CUET-UG domain subjects test ONLY Class 12 NCERT (not Class 11), at an easier speed-focused level than JEE Main or NEET.",
        "Adding CUET gives you backup entry into Delhi University (St. Stephen's, Hindu, Hansraj, Miranda House), BHU, JNU, and ICAR Agriculture."
      ],
      "table": {
        "caption": "Extra Effort Required for CUET Alongside JEE / NEET",
        "headers": [
          "CUET Component",
          "Overlap With JEE / NEET",
          "Extra Prep Needed"
        ],
        "rows": [
          [
            "Physics / Chem / Bio / Maths Domains",
            "95–100% (Class 12 NCERT only)",
            "2–3 CUET-style 45-min speed mocks"
          ],
          [
            "English Language Paper",
            "Reading comprehension + vocab/grammar",
            "10–12 hours total (5–6 PYQ papers)"
          ],
          [
            "General Test (If opting BHU/Tech/BCA)",
            "Basic Quant, Reasoning, GK",
            "10–15 hours of previous papers in April–May"
          ]
        ]
      },
      "mustRead": {
        "label": "B.Sc -> M.Sc -> PhD After JEE",
        "href": "/bsc-to-msc-to-phd-career-path-after-jee-failure"
      }
    },
    {
      "heading": "2. When to Take CUET Mocks Without Hurting JEE/NEET",
      "paragraphs": [
        "Do NOT distract yourself with CUET in December–March. Focus 100% on JEE/NEET and Class 12 Boards first.",
        "In the gap between Boards/NEET and CUET (usually late May), spend 7–10 days practicing CUET's strict 45-minute speed format and English passages."
      ],
      "formulaBox": {
        "label": "CUET Safety Net Equation",
        "formula": "JEE/NEET Class 12 NCERT + 12 Hrs English/GT Speed Practice = Top DU / BHU / ICAR Backup",
        "example": "Never skip filling the CUET form in Feb–March—it costs little and protects your entire academic year."
      },
      "bullets": [
        {
          "lead": "Pick Your Domain Subjects Carefully",
          "text": "For DU B.Sc/B.Tech, you must appear in CUET in the exact subjects you passed in Class 12."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does CUET hurt my JEE or NEET rank if I fill the form?",
      "answer": "Not at all. CUET takes place after JEE Session 2 and NEET-UG, and shares 95%+ Class 12 NCERT syllabus."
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
