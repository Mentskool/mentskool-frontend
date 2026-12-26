import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-surface-chemistry-adsorption-quick-facts",
  "breadcrumbLabel": "Surface Chemistry Syllabus & Facts",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Surface Chemistry",
  "metaDescription": "Check the official 2027 JEE Main deletion status of Surface Chemistry plus a crisp quick-fact card on Freundlich isotherm, Hardy-Schulze rule, and Colloids for BITSAT/State CETs.",
  "keywords": [
    "JEE Main surface chemistry syllabus 2027",
    "Freundlich adsorption isotherm JEE",
    "Hardy Schulze rule coagulation",
    "lyophilic vs lyophobic colloids"
  ],
  "h1": "JEE Main Surface Chemistry: 2027 Syllabus Status & Quick Facts",
  "readTime": "3 min read",
  "quickSummary": "Important 2027 Update: Surface Chemistry was officially deleted from the NTA JEE Main syllabus. If you are preparing solely for JEE Main, redirect your time to Chemical Kinetics and Solutions; if you are also sitting for BITSAT, VITEEE, or MHT-CET, use this 10-minute rapid fact sheet.",
  "sections": [
    {
      "heading": "2027 Syllabus Check & Core Colloid / Adsorption Facts",
      "paragraphs": [
        "Keep the Freundlich equation and Hardy-Schulze coagulation power rule handy for non-NTA engineering exams."
      ],
      "table": {
        "caption": "Surface Chemistry High-Yield Quick Facts (BITSAT / CET Reference)",
        "headers": [
          "Concept",
          "Core Rule",
          "Classic Example"
        ],
        "rows": [
          [
            "Physisorption vs Chemisorption",
            "Physisorption = low ΔH (20–40 kJ), reversible; Chemisorption = high ΔH (80–240 kJ)",
            "Physisorption drops with T; Chemisorption first rises then drops"
          ],
          [
            "Freundlich Isotherm",
            "x/m = k P^(1/n)  (0 ≤ 1/n ≤ 1)",
            "log(x/m) vs log P has slope 1/n, intercept log k"
          ],
          [
            "Hardy-Schulze Rule",
            "Coagulating power ∝ (Valency of active ion)⁴",
            "For negative As₂S₃ sol: Al³⁺ > Ba²⁺ > Na⁺"
          ],
          [
            "Gold Number",
            "Lower Gold Number = HIGHER protective power",
            "Gelatin (0.005–0.01) is the best protector; Starch is weak"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Chemistry Chapter-Wise Weightage Analysis",
        "href": "/jee-main-chemistry-chapter-wise-weightage-analysis"
      }
    },
    {
      "heading": "Lyophilic vs Lyophobic Colloids & Tyndall Effect",
      "paragraphs": [
        "Lyophilic sols (starch, gum, gelatin) are reversible and self-stabilized; Lyophobic sols (metal sulfides, gold sol) require stabilizing electrolytes and coagulate easily."
      ],
      "formulaBox": {
        "label": "Freundlich Linear Form",
        "formula": "log(x/m) = log k + (1/n) log P",
        "example": "At low pressure, x/m ∝ P¹; at high pressure, saturation occurs so x/m ∝ P⁰ (independent of P)."
      },
      "bullets": [
        {
          "lead": "Negative Sols",
          "text": "Metal sols (Au, Ag), Metal sulfides (As₂S₃, CdS), Acidic dyes (Eosin, Congo red)."
        },
        {
          "lead": "Positive Sols",
          "text": "Hydrated metallic oxides (Fe₂O₃·xH₂O, Al₂O₃·xH₂O), Basic dyes (Methylene blue), Hemoglobin."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Surface Chemistry in the JEE Main 2027 syllabus?",
      "answer": "No, NTA deleted Surface Chemistry from the JEE Main Chemistry syllabus."
    },
    {
      "question": "What does Hardy-Schulze rule state?",
      "answer": "Greater the valency of the flocculating ion added, greater is its power to cause coagulation of an oppositely charged sol."
    },
    {
      "question": "What does a smaller Gold Number indicate?",
      "answer": "Higher protective power of a lyophilic colloid."
    },
    {
      "question": "Is Hemoglobin a positively or negatively charged sol?",
      "answer": "Positively charged sol."
    },
    {
      "question": "Which exams still ask Surface Chemistry?",
      "answer": "BITSAT and several state engineering CETs still include Surface Chemistry."
    },
    {
      "question": "How can Mentskool keep my preparation syllabus-aligned?",
      "answer": "Mentskool IITian mentors ensure you invest 100% of your time into active high-weightage JEE chapters."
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
