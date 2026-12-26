import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-language-medium-hindi-vs-english-exam-tips",
  "breadcrumbLabel": "Hindi vs English Medium JEE Main Tips",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Language Medium",
  "metaDescription": "Complete guide for Hindi-medium JEE aspirants: bilingual screen toggle in CBT, technical English terms to memorize, and best Hindi-medium resources.",
  "keywords": [
    "JEE Main Hindi vs English medium",
    "Hindi medium JEE Main tips",
    "bilingual screen JEE Main CBT"
  ],
  "h1": "JEE Main Language Medium: Hindi vs English Paper Tips & Bilingual Advantage",
  "readTime": "3 min read",
  "quickSummary": "Choosing Hindi medium in JEE Main comes with a built-in exam-hall superpower: NTA displays BOTH English and Hindi versions on your CBT screen (via a quick language toggle or bilingual view)! Knowing which medium to pick and how to handle awkward Hindi scientific translations saves precious minutes.",
  "sections": [
    {
      "heading": "How NTA Language Selection Works in JEE Main CBT",
      "paragraphs": [
        "Remember: if you opt for English medium, ONLY English appears on screen. If you opt for Hindi (or a regional language), English ALSO remains viewable right alongside/via toggle!"
      ],
      "table": {
        "caption": "Language Medium Selection Rules in JEE Main",
        "headers": [
          "Chosen Medium in Form",
          "What Appears on Exam Screen",
          "Who Should Choose It"
        ],
        "rows": [
          [
            "English",
            "English ONLY",
            "Students comfortable with English NCERT & coaching terms"
          ],
          [
            "Hindi",
            "Hindi + English bilingual access",
            "Hindi-medium / State-board students (huge safety net!)"
          ],
          [
            "Regional Languages (Gujarati/Marathi/Bengali/etc.)",
            "Selected Regional Language + English",
            "State-board regional students in eligible centers"
          ]
        ]
      },
      "mustRead": {
        "label": "Regional Language Options in JEE Main",
        "href": "/jee-main-state-language-option-gujarati-marathi-bengali"
      }
    },
    {
      "heading": "Three Practical Tips for Hindi-Medium JEE Aspirants",
      "paragraphs": [
        "1) Always keep an English-Hindi glossary of key Chemistry & Physics terms (e.g., Entropy, Enthalpy, Torque, Inductor) so you can verify confusing Hindi translations on the English screen in 2 seconds. 2) Note that in case of any translation ambiguity, NTA treats the English version as final!"
      ],
      "formulaBox": {
        "label": "Translation Safety Rule",
        "formula": "Ambiguous Hindi Term? -> Check the English Text Immediately (NTA Treats English as Final)",
        "example": "Never guess on a weirdly translated Hindi Chemistry term without glancing at the English wording."
      },
      "bullets": [
        {
          "lead": "Choose Medium Carefully in Form",
          "text": "Language medium cannot be changed casually after form submission—verify before locking."
        },
        {
          "lead": "Practice Bilingual Mock Tests",
          "text": "Use Hindi-medium PYQ archives alongside English key terms."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "If I choose Hindi medium in JEE Main, can I still see questions in English?",
      "answer": "Yes—candidates who opt for Hindi or regional languages can view the English version alongside/via toggle on the CBT screen, whereas English-medium candidates only see English."
    },
    {
      "question": "Which version is considered final if there is a translation mistake in Hindi JEE Main?",
      "answer": "As per standard NTA rules, the English version of the question is treated as final in case of any translation discrepancy."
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
