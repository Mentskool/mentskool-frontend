import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-s-block-elements-quick-revision-chart",
  "breadcrumbLabel": "s-Block Elements Syllabus & Chart",
  "examFocus": "JEE",
  "metaTitle": "JEE Main s-Block Elements",
  "metaDescription": "Check the official 2027 JEE Main deletion status of s-Block Elements plus a crisp quick-revision chart of flame tests, solubilities, and thermal stability for BITSAT & State CETs.",
  "keywords": [
    "JEE Main s-block elements syllabus 2027",
    "s-block quick revision chart",
    "alkali alkaline earth flame test",
    "thermal stability carbonates s-block"
  ],
  "h1": "JEE Main s-Block Elements: 2027 Syllabus Status & Quick Revision Chart",
  "readTime": "3 min read",
  "quickSummary": "Important 2027 Update: s-Block Elements (Alkali and Alkaline Earth Metals) was officially deleted from the JEE Main syllabus by NTA. However, keep this 10-minute memory chart handy if you are appearing for BITSAT, VITEEE, MHT-CET, or WBJEE—or reviewing overlapping periodic trends.",
  "sections": [
    {
      "heading": "2027 NTA Syllabus Check & High-Yield Overlapping Trends",
      "paragraphs": [
        "For JEE Main specifically, skip memorizing Solvay process steps or Plaster of Paris formulas and invest those hours into Coordination Compounds and Chemical Bonding.",
        "If you are also targeting BITSAT or state CETs, lock the exact solubility and thermal stability trends below."
      ],
      "table": {
        "caption": "s-Block Core Trends (For BITSAT / State CETs / Periodic Overlap)",
        "headers": [
          "Property",
          "Group 1 (Li → Cs)",
          "Group 2 (Be → Ba)"
        ],
        "rows": [
          [
            "Hydration Enthalpy & Ionic Mobility",
            "Hydrated size Li⁺ > Cs⁺; Mobility Cs⁺ > Li⁺",
            "Be²⁺ > Mg²⁺ > Ca²⁺ > Sr²⁺ > Ba²⁺ (hydration)"
          ],
          [
            "Carbonate Thermal Stability",
            "Increases down group (only Li₂CO₃ decomposes)",
            "BeCO₃ < MgCO₃ < CaCO₃ < SrCO₃ < BaCO₃"
          ],
          [
            "Sulfate Solubility in Water",
            "High across group",
            "Decreases down group: BeSO₄ > MgSO₄ >> BaSO₄ (insoluble)"
          ],
          [
            "Hydroxide Solubility & Basicity",
            "Increases down group: LiOH < NaOH < KOH",
            "Increases down group: Be(OH)₂ amphoteric → Ba(OH)₂ strong base"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Chemistry Chapter-Wise Weightage Analysis",
        "href": "/jee-main-chemistry-chapter-wise-weightage-analysis"
      }
    },
    {
      "heading": "Flame Colors & Liquid Ammonia Solutions",
      "paragraphs": [
        "Alkali metals dissolve in liquid NH₃ to give deep BLUE solutions (due to ammoniated electrons, paramagnetic and conducting); above 3M concentration, the color turns bronze and diamagnetic."
      ],
      "formulaBox": {
        "label": "Diagonal Relationship Pair",
        "formula": "Li ↔ Mg   and   Be ↔ Al",
        "example": "Both pairs share similar charge-to-radius (polarizing power) ratios, forming covalent halides and nitrides (Li₃N, Mg₃N₂)."
      },
      "bullets": [
        {
          "lead": "Flame Colors (Group 1)",
          "text": "Li = Crimson red, Na = Yellow, K = Violet, Rb = Red-violet, Cs = Blue."
        },
        {
          "lead": "Flame Colors (Group 2)",
          "text": "Ca = Brick red, Sr = Crimson, Ba = Apple green (Be & Mg give NO flame color!)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is s-Block Elements in the JEE Main 2027 syllabus?",
      "answer": "No, NTA removed s-Block Elements from the JEE Main Chemistry syllabus."
    },
    {
      "question": "Why do Be and Mg not impart color to a flame?",
      "answer": "Their valence electrons are too strongly held by small, high-IE nuclei to be excited by a Bunsen flame."
    },
    {
      "question": "Which alkali metal forms a nitride directly with N₂?",
      "answer": "Only Lithium (6Li + N₂ → 2Li₃N), due to its diagonal similarity with Magnesium."
    },
    {
      "question": "Which Group 2 hydroxide is amphoteric?",
      "answer": "Beryllium hydroxide, Be(OH)₂."
    },
    {
      "question": "Which exams still test s-Block Elements?",
      "answer": "BITSAT, state engineering CETs, and certain private university entrances still include s-Block questions."
    },
    {
      "question": "How can Mentskool keep my JEE syllabus 100% aligned?",
      "answer": "Mentskool IITian mentors provide updated 2027 NTA target sheets so you focus strictly on active high-weightage chapters."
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
