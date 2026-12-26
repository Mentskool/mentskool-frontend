import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-d-block-and-f-block-elements-mnemonics",
  "breadcrumbLabel": "d & f-Block Elements Mnemonics",
  "examFocus": "JEE",
  "metaTitle": "JEE Main d & f-Block Elements",
  "metaDescription": "Lock 8–12 marks in JEE Main d and f-Block Elements. Master 3d/4d/5d configuration exceptions, Lanthanoid contraction, KMnO₄/K₂Cr₂O₇ pH reactions, and spin-only magnetic moments.",
  "keywords": [
    "JEE Main d and f block elements mnemonics",
    "KMnO4 K2Cr2O7 reactions JEE",
    "lanthanoid contraction consequences",
    "3d series electronic configuration exceptions"
  ],
  "h1": "JEE Main d & f-Block Elements: Mnemonics & High-Yield Reactions",
  "readTime": "4 min read",
  "quickSummary": "With s-Block and Metallurgy deleted, d & f-Block Elements has become a heavyweight Inorganic chapter in JEE Main—regularly yielding 2 to 3 questions (8–12 marks). Mastering 3d/4d/5d configurations, Lanthanoid contraction, and KMnO₄ redox equivalents guarantees effortless marks.",
  "sections": [
    {
      "heading": "3d Series Exceptions & Spin-Only Magnetic Moment Shortcut",
      "paragraphs": [
        "Remember Cr (3d⁵4s¹) and Cu (3d¹⁰4s¹) in 3d, plus all 4d exceptions (Nb, Mo, Ru, Rh, Pd=4d¹⁰5s⁰, Ag) and 5d (Pt=5d⁹6s¹, Au=5d¹⁰6s¹).",
        "For spin-only magnetic moment μ = √(n(n+2)) BM, the integer part ALWAYS equals the number of unpaired electrons 'n' (e.g., n=3 → 3.87 BM)!"
      ],
      "table": {
        "caption": "KMnO₄ Oxidizing Behavior Across Acidic, Neutral & Basic Media",
        "headers": [
          "Medium",
          "MnO₄⁻ Reduction Product",
          "Oxidation State Change & n-Factor"
        ],
        "rows": [
          [
            "Acidic (H⁺)",
            "Mn²⁺ (colorless)",
            "+7 → +2 (n-factor = 5); oxidizes I⁻ → I₂, Fe²⁺ → Fe³⁺, C₂O₄²⁻ → CO₂"
          ],
          [
            "Neutral / Faintly Alkaline",
            "MnO₂ (brown ppt)",
            "+7 → +4 (n-factor = 3); oxidizes I⁻ → IO₃⁻ (Iodate!)"
          ],
          [
            "Strongly Alkaline",
            "MnO₄²⁻ (green manganate)",
            "+7 → +6 (n-factor = 1)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Coordination Compounds Scoring Guide",
        "href": "/jee-main-coordination-compounds-scoring-guide"
      }
    },
    {
      "heading": "Lanthanoid & Actinoid Contraction Consequences",
      "paragraphs": [
        "Poor shielding of 4f electrons causes steady shrinkage across La to Lu (Lanthanoid Contraction), making 4d and 5d transition pairs (Zr/Hf, Nb/Ta, Mo/W) nearly identical in atomic radius!"
      ],
      "formulaBox": {
        "label": "Magnetic Moment & E° Rule",
        "formula": "μ = √[n(n + 2)] BM   |   Ce⁴⁺ = Strong Oxidizer, Eu²⁺ = Strong Reducer",
        "example": "Only Ce⁴⁺ (4f⁰) and Eu²⁺ (4f⁷) + Yb²⁺ (4f¹⁴) stabilize non-+3 lanthanoid states to reach empty/half/full 4f shells."
      },
      "bullets": [
        {
          "lead": "3d Manganese Trap",
          "text": "Mn³⁺/Mn²⁺ has very positive E° (+1.57 V) because Mn²⁺ attains half-filled 3d⁵ stability."
        },
        {
          "lead": "Chromate ↔ Dichromate",
          "text": "CrO₄²⁻ (yellow, tetrahedral) converts to Cr₂O₇²⁻ (orange) in ACID; reverses in BASE!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What happens when KMnO₄ reacts with KI in acidic vs neutral/faintly alkaline medium?",
      "answer": "In acidic medium, I⁻ oxidizes to I₂. In neutral/faintly alkaline medium, I⁻ oxidizes to IO₃⁻ (iodate)."
    },
    {
      "question": "Why do Zr and Hf have almost identical atomic radii?",
      "answer": "Due to Lanthanoid Contraction caused by poor shielding of 4f electrons."
    },
    {
      "question": "Which element in the 3d series has the highest melting point?",
      "answer": "Chromium (Cr) has the highest melting point in the 3d series (due to 6 unpaired electrons in 3d⁵4s¹); Zinc has the lowest."
    },
    {
      "question": "Why is Cu⁺ unstable in aqueous solution?",
      "answer": "Cu⁺ undergoes disproportionation (2Cu⁺ → Cu²⁺ + Cu) because the much higher hydration enthalpy of Cu²⁺ compensates for its 2nd ionization enthalpy."
    },
    {
      "question": "Which lanthanoid ion is a strong reducing agent?",
      "answer": "Eu²⁺ (4f⁷) and Yb²⁺ (4f¹⁴) act as strong reducing agents as they revert to the common +3 state."
    },
    {
      "question": "How can Mentskool help me master Inorganic Chemistry?",
      "answer": "Mentskool IITian mentors share active-recall flashcards and audit your mock errors weekly 1-on-1."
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
