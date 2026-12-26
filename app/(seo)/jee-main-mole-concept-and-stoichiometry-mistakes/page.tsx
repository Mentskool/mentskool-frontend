import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-mole-concept-and-stoichiometry-mistakes",
  "breadcrumbLabel": "Mole Concept & Stoichiometry Mistakes",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Mole Concept & Stoichiometry",
  "metaDescription": "Stop losing silly marks in JEE Main Mole Concept & Stoichiometry. Fix Molarity vs Molality density conversions, Limiting Reagent, POAC, and % Oleum labeling errors.",
  "keywords": [
    "JEE Main mole concept mistakes",
    "limiting reagent shortcut JEE",
    "POAC stoichiometry JEE",
    "percentage oleum H2SO4 calculation"
  ],
  "h1": "JEE Main Mole Concept & Stoichiometry: Top Mistakes & Shortcuts",
  "readTime": "3 min read",
  "quickSummary": "Mole Concept is the bedrock of all Physical Chemistry numericals—and yet students repeatedly lose marks in JEE Main's Numerical Value section due to Molarity-to-Molality density slips, misidentified limiting reagents, or confused % Oleum (e.g., 109% H₂SO₄) definitions.",
  "sections": [
    {
      "heading": "The 5 Most Common Stoichiometry & Concentration Traps",
      "paragraphs": [
        "Always verify whether a question asks for Molarity (M, temperature-dependent) or Molality (m, temperature-independent) before plugging into formulas."
      ],
      "table": {
        "caption": "Concentration & Stoichiometry Conversion Shortcuts",
        "headers": [
          "Formula / Concept",
          "Exact Shortcut",
          "Key Trap to Avoid"
        ],
        "rows": [
          [
            "Molarity (M) to Molality (m)",
            "m = (1000 M) / (1000 d - M · M_solute)",
            "Density 'd' MUST be in g/mL (or g/cm³)!"
          ],
          [
            "% Oleum Labeling (e.g., 109%)",
            "Free SO₃ % = (Label - 100) × (80 / 18)",
            "109% oleum = 9 g H₂O needed → 40 g free SO₃ + 60 g H₂SO₄"
          ],
          [
            "Limiting Reagent Check",
            "Compare (Moles Given / Stoich Coeff)",
            "Smallest ratio is Limiting Reagent—never compare raw grams!"
          ],
          [
            "POAC (Principle of Atom Conservation)",
            "Moles of Atom in Reactants = Moles in Products",
            "Skips balancing complex multi-step reactions completely"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Electrochemistry Numerical Shortcuts",
        "href": "/jee-main-electrochemistry-numerical-shortcuts"
      }
    },
    {
      "heading": "POAC & Redox Equivalent Shortcuts",
      "paragraphs": [
        "Whenever a reaction forms multiple products and balancing looks messy, conserve atoms directly using POAC (for non-redox) or Equivalents (N₁V₁ = N₂V₂ for redox titrations)."
      ],
      "formulaBox": {
        "label": "Normality & n-Factor Bridge",
        "formula": "Normality (N) = Molarity (M) × n-factor   |   Equivalents = Moles × n-factor",
        "example": "In KMnO₄ + FeC₂O₄ (ferrous oxalate) in acidic medium, BOTH Fe²⁺ (+1) AND C₂O₄²⁻ (+2) oxidize, giving total n-factor = 3 for FeC₂O₄!"
      },
      "bullets": [
        {
          "lead": "Temperature Independence",
          "text": "Molality (m), Mole Fraction (χ), and % w/w do NOT change with temperature."
        },
        {
          "lead": "22.4 L vs 22.7 L STP",
          "text": "Old STP (1 atm, 273 K) = 22.4 L; Modern IUPAC STP (1 bar, 273 K) = 22.7 L—check prompt constants!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do you identify the Limiting Reagent in 5 seconds?",
      "answer": "Divide given moles by the balanced stoichiometric coefficient for each reactant; the smallest value is the Limiting Reagent."
    },
    {
      "question": "What does 109% Oleum mean?",
      "answer": "100 g of that oleum sample requires 9 g of water to convert all free SO₃ into H₂SO₄ (meaning 40% free SO₃ and 60% H₂SO₄)."
    },
    {
      "question": "Which concentration terms are independent of temperature?",
      "answer": "Mass-based terms: Molality (m), Mole fraction (χ), % w/w, and ppm (w/w)."
    },
    {
      "question": "What is the n-factor of FeC₂O₄ when oxidized by KMnO₄ in acidic medium?",
      "answer": "3 (1 electron from Fe²⁺ → Fe³⁺ plus 2 electrons from C₂O₄²⁻ → 2CO₂)."
    },
    {
      "question": "When is POAC better than normal stoichiometry?",
      "answer": "In multi-step reactions where an element ends up in a single final product without needing intermediate equations."
    },
    {
      "question": "How can Mentskool help with Physical Chemistry numericals?",
      "answer": "Mentskool IITian mentors audit your rough calculation steps weekly to eliminate rounding and unit errors."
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
  ],
  "officialResources": [
    {
      "label": "Download Free JEE Error Log Template (CSV)",
      "url": "/downloads/jee-error-log-template.csv",
      "note": "Ready for Excel & Google Sheets — tracks error types and 7-day re-attempts.",
      "download": true
    },
    {
      "label": "Download Free JEE Mock Test Analysis Sheet (CSV)",
      "url": "/downloads/jee-mock-test-analysis-template.csv",
      "note": "Track subject accuracy, silly errors, and weekly revision targets.",
      "download": true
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
