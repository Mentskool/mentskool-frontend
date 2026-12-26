import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-negative-marking-analysis-how-many-wrong-is-ok",
  "breadcrumbLabel": "JEE Main Negative Marking Analysis",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Negative Marking Analysis",
  "metaDescription": "Exact +4/-1 math for JEE Main 2027: see how cutting wrong guesses from 14 to 5 boosts your percentile from 94 to 98.5+ without extra syllabus.",
  "keywords": [
    "JEE Main negative marking analysis",
    "how many wrong answers allowed in JEE Main",
    "reduce negative marking JEE Main"
  ],
  "h1": "JEE Main Negative Marking Analysis: How Many Wrong Answers Can You Afford?",
  "readTime": "3 min read",
  "quickSummary": "Under JEE Main's +4 / -1 scheme (applied to ALL 75 questions—both MCQs AND Numerical Value questions!), every wrong guess costs 1 penalty mark plus 4 lost marks vs getting it right. Cutting wrong answers from 15 down to 5 is the fastest free +25-mark boost in JEE.",
  "sections": [
    {
      "heading": "Target Score Band vs Maximum Wrong Answers Allowed",
      "paragraphs": [
        "Remember: NTA applies -1 negative marking on Section B Numerical Value questions too! Blindly typing '0' or '1' on unfamiliar numericals hurts your score just like MCQs."
      ],
      "table": {
        "caption": "Healthy Accuracy & Wrong-Answer Caps by Percentile Target",
        "headers": [
          "Target Percentile",
          "Typical Net Score",
          "Max Wrong Answers Cap",
          "Ideal Accuracy %"
        ],
        "rows": [
          [
            "99.9 %ile",
            "245 – 265 / 300",
            "<= 3 – 4 wrong total",
            "94%+"
          ],
          [
            "99.0 %ile",
            "180 – 205 / 300",
            "<= 5 – 7 wrong total",
            "89%+"
          ],
          [
            "97.0 %ile",
            "145 – 165 / 300",
            "<= 7 – 9 wrong total",
            "85%+"
          ],
          [
            "95.0 %ile",
            "120 – 135 / 300",
            "<= 8 – 10 wrong total",
            "82%+"
          ]
        ]
      },
      "mustRead": {
        "label": "Google Sheets JEE Mock Tracker",
        "href": "/google-sheets-jee-mock-test-tracker-template"
      }
    },
    {
      "heading": "50-50 Guessing Math: When to Mark vs When to Clear Response",
      "paragraphs": [
        "If you have 100% eliminated TWO options (genuine 50-50), +4/-1 gives +1.5 expected marks—worth marking! If 3 or 4 options remain, hit 'Clear Response' immediately because NTA distractors are engineered from common sign mistakes."
      ],
      "formulaBox": {
        "label": "The 'Clear Response' Discipline",
        "formula": "0–1 Options Eliminated -> Hit 'Clear Response' & Protect Your Hard-Earned +4s!",
        "example": "Never leave a wild hunch marked just because you spent 2 minutes reading it."
      },
      "bullets": [
        {
          "lead": "Audit Your Mock Wrong Count",
          "text": "Track wrong answers per subject—Chemistry wrong count should stay <= 2–3."
        },
        {
          "lead": "Watch Unit Traps in Numericals",
          "text": "Re-read 'in cm', 'in kJ', and 'nearest integer' before saving Section B answers."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is there negative marking for Numerical Value questions in JEE Main 2027?",
      "answer": "Yes—since recent NTA patterns, Section B Numerical Value questions carry the same +4 / -1 marking scheme as Section A MCQs (confirm in the 2027 Information Bulletin)."
    },
    {
      "question": "How many negative marks are okay for 99 percentile in JEE Main?",
      "answer": "Aim to keep total wrong answers at or below 5 to 7 across the whole paper (<= 7 negative marks) to hit 99+ percentile comfortably."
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
