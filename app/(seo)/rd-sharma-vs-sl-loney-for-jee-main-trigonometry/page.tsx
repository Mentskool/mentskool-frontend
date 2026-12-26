import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "rd-sharma-vs-sl-loney-for-jee-main-trigonometry",
  "breadcrumbLabel": "RD Sharma vs SL Loney Trigonometry",
  "examFocus": "JEE",
  "metaTitle": "RD Sharma Objective vs SL Loney for JEE Main Trigonometry",
  "metaDescription": "Compare RD Sharma Objective vs S.L. Loney Plane Trigonometry for JEE 2027: foundational identities, equations, and why coaching sheets + PYQs suffice.",
  "keywords": [
    "RD Sharma vs SL Loney JEE trigonometry",
    "is SL Loney needed for JEE",
    "best trigonometry book for JEE"
  ],
  "h1": "RD Sharma Objective vs SL Loney for JEE Main Trigonometry (Honest Review)",
  "readTime": "3 min read",
  "quickSummary": "Trigonometry isn't just 1–2 standalone questions in JEE—its identities and equations silently power Calculus, Coordinate Geometry, and Complex Numbers. Should you buy S.L. Loney's classic Plane Trigonometry or RD Sharma Objective?",
  "sections": [
    {
      "heading": "S.L. Loney vs RD Sharma Objective: Honest Comparison",
      "paragraphs": [
        "Both books are classics, yet neither is meant to be solved cover-to-cover in 2027—avoid getting stuck in 100-year-old Triangle Properties (SOT) questions that JEE Main dropped from its syllabus!"
      ],
      "table": {
        "caption": "RD Sharma Objective vs SL Loney for JEE",
        "headers": [
          "Aspect",
          "S.L. Loney (Plane Trigonometry Part 1)",
          "RD Sharma Objective (Vol 1)"
        ],
        "rows": [
          [
            "Best Strength",
            "Builds rock-solid algebraic manipulation & identity intuition",
            "Graded MCQ practice tailored to Indian JEE/CETs"
          ],
          [
            "Syllabus Caution",
            "Contains heavy Solution of Triangles (dropped in JEE Main!)",
            "Matches Indian objective MCQ style closely"
          ],
          [
            "Time Needed",
            "Fast if doing ONLY Chapters 1–9",
            "Very bulky if doing every exercise"
          ],
          [
            "Who Should Use It?",
            "Early Class 11 students struggling with basic identities",
            "Self-study students needing graded MCQ volume"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Trigonometry & ITF Formula Sheet",
        "href": "/jee-main-trigonometry-inverse-trig-formula-sheet"
      }
    },
    {
      "heading": "Smartest Trigonometry Plan (Takes Just 10 Days!)",
      "paragraphs": [
        "1) Memorize ALL 35 core identities (compound, multiple/submultiple, C-D, sum-to-product) on 1 A4 sheet. 2) Do selective S.L. Loney proof drills for 3 days if starting Class 11. 3) Solve 2019–2026 JEE Main Trigonometry + Inverse Trig PYQs."
      ],
      "formulaBox": {
        "label": "Syllabus Alert (2027)",
        "formula": "Skip Heavy 'Properties/Solution of Triangles' in SL Loney -> Focus on Identities & Equations!",
        "example": "Confirm the latest NTA JEE Main Maths syllabus so you don't spend 2 weeks on dropped triangle formulas."
      },
      "bullets": [
        {
          "lead": "Master Trig Before Calculus",
          "text": "Strong trig manipulation cuts Integration and Limits solving time by 35%."
        },
        {
          "lead": "Pair With Trig/ITF Formula Sheet",
          "text": "Keep all domain/range restrictions of Inverse Trig (ITF) on your desk wall."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is S.L. Loney still relevant for JEE 2027?",
      "answer": "Only selectively—the identity and trigonometric equation chapters in S.L. Loney Part 1 are great for Class 11 fundamentals, but skip outdated Solution of Triangles sections."
    },
    {
      "question": "Can I skip RD Sharma Objective if I have coaching sheets?",
      "answer": "Yes—coaching sheets plus 2019–2026 JEE Main & Advanced PYQs cover Trigonometry completely."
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
