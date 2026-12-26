import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-state-language-option-gujarati-marathi-bengali",
  "breadcrumbLabel": "Regional Language Options in JEE Main",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Regional Language Options",
  "metaDescription": "Complete guide to appearing for JEE Main in 13 languages (Gujarati, Marathi, Bengali, Tamil, Telugu, Urdu, etc.)—center rules and bilingual screen access.",
  "keywords": [
    "JEE Main regional language options",
    "JEE Main in Gujarati Marathi Bengali",
    "13 languages JEE Main NTA"
  ],
  "h1": "JEE Main Regional Language Options: Gujarati, Marathi, Bengali, Tamil & More",
  "readTime": "3 min read",
  "quickSummary": "NTA conducts JEE Main in 13 languages—English, Hindi, Assamese, Bengali, Gujarati, Kannada, Malayalam, Marathi, Odia, Punjabi, Tamil, Telugu, and Urdu—so state-board students never lose marks to vocabulary barriers. Check your exam-center state rules before selecting a regional medium.",
  "sections": [
    {
      "heading": "Regional Language Availability & Center-State Rules (2027)",
      "paragraphs": [
        "Crucial rule: while English, Hindi, and Urdu are available across ALL centers nationwide, regional languages (like Gujarati, Marathi, Bengali, Tamil) are offered at centers within their respective home states/UTs!"
      ],
      "table": {
        "caption": "JEE Main Regional Language Center Rules",
        "headers": [
          "Language Option",
          "Where Exam Centers Are Allotted",
          "Screen View"
        ],
        "rows": [
          [
            "English / Hindi / Urdu",
            "All exam centers across India",
            "English only (Eng) / Bilingual (Hindi/Urdu)"
          ],
          [
            "Gujarati",
            "Centers in Gujarat, Daman & Diu, Dadra & Nagar Haveli",
            "Gujarati + English"
          ],
          [
            "Marathi",
            "Centers in Maharashtra",
            "Marathi + English"
          ],
          [
            "Bengali / Odia / Assamese",
            "West Bengal, Tripura, A&N / Odisha / Assam centers",
            "Regional + English"
          ],
          [
            "Tamil / Telugu / Kannada / Malayalam / Punjabi",
            "Respective home states / UTs",
            "Regional + English"
          ]
        ]
      },
      "mustRead": {
        "label": "Hindi vs English Medium JEE Tips",
        "href": "/jee-main-language-medium-hindi-vs-english-exam-tips"
      }
    },
    {
      "heading": "Why Choosing Your Home Regional Medium Still Keeps English Accessible",
      "paragraphs": [
        "If you studied Class 11–12 in Gujarati, Marathi, or Bengali medium, choosing your regional language gives you BOTH your native language AND the English text for scientific cross-checking—with zero disadvantage!"
      ],
      "formulaBox": {
        "label": "English-Finality Check",
        "formula": "Always Cross-Check Numbers & Technical Terms Against English Text in Tricky Qs",
        "example": "NTA resolves any translation dispute strictly using the English version."
      },
      "bullets": [
        {
          "lead": "Match Center City to Language",
          "text": "If you live in Kota (Rajasthan) and want Gujarati/Marathi paper, verify center availability rules in the 2027 bulletin."
        },
        {
          "lead": "Practice CBT Navigation",
          "text": "Familiarize yourself with the language-switch dropdown in NTA's mock interface."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I write JEE Main in Bengali or Marathi if my exam center is in Delhi?",
      "answer": "Generally no—regional language papers like Bengali, Marathi, Gujarati, Tamil, or Telugu are available only at exam centers inside their respective home states/UTs; confirm the 2027 NTA language-center table."
    },
    {
      "question": "Are English terms also shown in regional language JEE Main papers?",
      "answer": "Yes—regional language candidates can view the English version alongside/via toggle on the CBT screen."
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
