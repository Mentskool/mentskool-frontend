import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-chemical-kinetics-rate-law-problem-types",
  "breadcrumbLabel": "Chemical Kinetics Problem Types",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Chemical Kinetics",
  "metaDescription": "Master all 5 JEE Main Chemical Kinetics problem types: differential rate expressions, 1st-order t_75% = 2 t_50% shortcuts, pressure-based kinetics, and Arrhenius graphs.",
  "keywords": [
    "JEE Main chemical kinetics problem types",
    "first order reaction shortcuts JEE",
    "Arrhenius equation slope activation energy",
    "pressure based kinetics JEE Main"
  ],
  "h1": "JEE Main Chemical Kinetics: Rate Law & First-Order Shortcuts",
  "readTime": "3 min read",
  "quickSummary": "Chemical Kinetics consistently delivers 1 to 2 high-scoring questions (4–8 marks) in every JEE Main shift. Almost every question falls into one of four predictable models—Initial Rate Tables, First-Order Fraction Times, Gas-Pressure Reactions, or Arrhenius Temperature Ratios.",
  "sections": [
    {
      "heading": "First-Order Time Ratios & Gas-Phase Pressure Formula",
      "paragraphs": [
        "Memorizing key first-order completion ratios turns log calculations into 5-second mental arithmetic!"
      ],
      "table": {
        "caption": "First-Order Completion Ratios & Rate Law Table",
        "headers": [
          "Fraction Completed",
          "Exact Relation to Half-Life (t_½)",
          "Rate Constant Formula"
        ],
        "rows": [
          [
            "50% Completed",
            "1 × t_½",
            "t_½ = 0.693 / k"
          ],
          [
            "75% Completed",
            "2 × t_½",
            "Independent of initial concentration [A]₀!"
          ],
          [
            "87.5% Completed",
            "3 × t_½",
            "Three consecutive half-lives (½ → ¼ → ⅛)"
          ],
          [
            "99.9% Completed",
            "10 × t_½ (approx 10.0)",
            "k = (2.303/t) log(1000) = 3 × 2.303 / t"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Electrochemistry Numerical Shortcuts",
        "href": "/jee-main-electrochemistry-numerical-shortcuts"
      }
    },
    {
      "heading": "Gas-Phase Pressure Kinetics & Arrhenius Plot",
      "paragraphs": [
        "For A(g) → B(g) + C(g) with initial pressure P₀ and total pressure P_t at time t: never plug P_t directly as remaining A! Use k = (2.303/t) log[ P₀ / (2P₀ - P_t) ]."
      ],
      "formulaBox": {
        "label": "Arrhenius Equation & Linear Slope",
        "formula": "ln k = ln A - (E_a / R)(1 / T)   |   log(k₂/k₁) = (E_a / 2.303 R) [1/T₁ - 1/T₂]",
        "example": "Plotting ln k vs 1/T gives a straight line with slope = -E_a/R; plotting log₁₀ k vs 1/T gives slope = -E_a/(2.303 R)!"
      },
      "bullets": [
        {
          "lead": "Zero-Order Half-Life",
          "text": "t_½ = [A]₀ / (2k) — directly proportional to initial concentration; completion time = [A]₀ / k = 2 × t_½."
        },
        {
          "lead": "Catalyst Effect",
          "text": "Lowers activation energy E_a equally for forward and backward paths—leaving ΔH and K_eq unchanged!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the ratio of t_99.9% to t_50% for a First-Order reaction?",
      "answer": "Approximately 10 (t_99.9% = 10 × t_50%)."
    },
    {
      "question": "Does the half-life of a First-Order reaction depend on initial concentration?",
      "answer": "No! t_½ = 0.693/k is completely independent of initial concentration."
    },
    {
      "question": "What is the unit of rate constant k for an nth order reaction?",
      "answer": "(mol L⁻¹)^(1-n) s⁻¹ (e.g., s⁻¹ for 1st order, mol L⁻¹ s⁻¹ for 0th order)."
    },
    {
      "question": "What is the slope of log₁₀ k vs 1/T in an Arrhenius plot?",
      "answer": "-E_a / (2.303 R)."
    },
    {
      "question": "Does a catalyst change the equilibrium constant K_eq or ΔH?",
      "answer": "No, a catalyst lowers forward and reverse activation energies equally, accelerating attainment of equilibrium without shifting K_eq or ΔH."
    },
    {
      "question": "How can Mentskool help improve my Physical Chemistry speed?",
      "answer": "Mentskool IITian mentors review your numerical logs weekly and teach fast log-free ratio shortcuts."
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
