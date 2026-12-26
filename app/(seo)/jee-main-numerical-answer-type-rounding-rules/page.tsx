import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-numerical-answer-type-rounding-rules",
  "breadcrumbLabel": "JEE Numerical Rounding Rules",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Numerical Answer Type (Section B) Rounding & Input",
  "metaDescription": "Stop losing easy +4s in JEE Main Section B numericals: exact NTA nearest-integer rounding rules, negative signs, and avoiding trailing spaces.",
  "keywords": [
    "JEE Main numerical answer rounding rules",
    "Section B integer rounding JEE Main",
    "nearest integer rule JEE Main"
  ],
  "h1": "JEE Main Numerical Answer Type (Section B) Rounding & Input Rules (2027)",
  "readTime": "3 min read",
  "quickSummary": "Nothing stings more than solving a tough Electrochemistry or Definite Integral problem cleanly—getting 14.48—and losing 5 marks because you typed '14.5' when the prompt asked for the 'nearest integer'! Master NTA's Section B numerical input rules in 2 minutes.",
  "sections": [
    {
      "heading": "Exact Section B Numerical Rules in JEE Main CBT",
      "paragraphs": [
        "Note that in the standard 75-question pattern (20 MCQs + 5 COMPULSORY Numerical Value questions per subject), all 5 Section B questions are mandatory and carry -1 negative marking."
      ],
      "table": {
        "caption": "NTA Section B Rounding & Formatting Rules",
        "headers": [
          "Question Prompt",
          "Your Calculated Value",
          "What You MUST Type"
        ],
        "rows": [
          [
            "'Nearest integer'",
            "14.48 -> round to 14 | 14.52 -> round to 15",
            "Exact integer only (NO decimal point!)"
          ],
          [
            "Exact .5 tie (e.g. 12.5)",
            "Rare in well-framed keys; standard round half-up -> 13",
            "Double-check if your g=9.8 vs 10 shifted it!"
          ],
          [
            "Negative integer answer",
            "e.g. -6",
            "Use on-screen minus (-) keypad cleanly; no spaces"
          ],
          [
            "Decimal specified (e.g. JEE Adv 2 decimals)",
            "2.4 -> 2.40 (Adv) vs Main integer",
            "Read bold bracket instruction at end of question stem!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Negative Marking Analysis",
        "href": "/jee-main-negative-marking-analysis-how-many-wrong-is-ok"
      }
    },
    {
      "heading": "Why g = 9.8 vs g = 10 or R = 8.314 vs 8.3 Breaks Numerical Answers",
      "paragraphs": [
        "Before plugging constants into Physics or Physical Chemistry Section B numericals, ALWAYS check the bracket at the end of that question—if it doesn't specify g = 9.8 m/s^2, check whether the numbers cancel cleanly with 9.8 or 10!"
      ],
      "formulaBox": {
        "label": "Constant-Match Rule",
        "formula": "Check End-of-Stem Brackets: [g = 9.8 vs 10] + ['Nearest Integer'] BEFORE Solving!",
        "example": "Wait 5 seconds to read the rounding instruction—it protects +5 marks every shift."
      },
      "bullets": [
        {
          "lead": "No Units or Commas",
          "text": "Type pure numbers like 1250 (never '1,250' or '1250 J')."
        },
        {
          "lead": "Check Sign Carefully",
          "text": "In Thermo work or slopes, double-check whether the stem asks for 'magnitude' or signed value."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can JEE Main Numerical Value answers be decimals or only integers?",
      "answer": "In recent JEE Main papers, NTA almost exclusively instructs 'nearest integer' for Section B numericals—always read the exact instruction at the end of each question."
    },
    {
      "question": "Does NTA accept '14.0' if the answer is '14'?",
      "answer": "Always enter clean integer digits ('14') without unnecessary trailing decimals or spaces when 'nearest integer' is specified."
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
