import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-p-block-elements-class-11-vs-class-12-weightage",
  "breadcrumbLabel": "p-Block Class 11 vs 12 Weightage",
  "examFocus": "JEE",
  "metaTitle": "JEE Main p-Block Elements (2027)",
  "metaDescription": "Understand what NTA retained vs deleted in p-Block Elements (Groups 13–18) for JEE Main 2027. Master inert pair effect, oxoacids, and anomalous period-2 properties.",
  "keywords": [
    "JEE Main p-block weightage 2027",
    "p-block deleted vs retained JEE Main",
    "inert pair effect Group 13 14 15",
    "p-block trends JEE Chemistry"
  ],
  "h1": "JEE Main p-Block Elements: Class 11 vs Class 12 Weightage & 2027 Trends",
  "readTime": "4 min read",
  "quickSummary": "Many students mistakenly skip p-Block completely because compound preparations (like Borax, Diborane, Ammonia, and Sulfuric acid) were trimmed from JEE Main. In reality, NTA explicitly retained 'General Introduction & Trends in Physical and Chemical Properties' across Groups 13 to 18—yielding 2 to 3 easy questions per shift.",
  "sections": [
    {
      "heading": "Class 11 (Groups 13–14) vs Class 12 (Groups 15–18) Weightage Split",
      "paragraphs": [
        "Questions now focus heavily on oxidation state stability (Inert Pair Effect), anomalous first-element behavior, halide hydrolysis, and acidic/basic oxide character."
      ],
      "table": {
        "caption": "p-Block High-Yield Retained Trends (Groups 13–18)",
        "headers": [
          "Group",
          "Key Retained Trend",
          "Top Exam Exception"
        ],
        "rows": [
          [
            "Group 13 (B → Tl)",
            "Inert Pair: Tl⁺ more stable than Tl³⁺",
            "IE₁ order: B > Tl > Ga > Al > In (d/f contraction!)"
          ],
          [
            "Group 14 (C → Pb)",
            "Pb²⁺ more stable than Pb⁴⁺; Catenation C >> Si",
            "CO₂ gas vs SiO₂ 3D network solid; CCl₄ doesn't hydrolyze"
          ],
          [
            "Group 15 (N → Bi)",
            "Bi³⁺ > Bi⁵⁺; Hydride BP: NH₃ > SbH₃ > AsH₃ > PH₃",
            "Thermal stability drops NH₃ > BiH₃; Reducing power rises"
          ],
          [
            "Group 16–18 (O, Halogens, Noble)",
            "F₂ strongest oxidizer; XeF₂/XeF₄/XeF₆ shapes",
            "Electron gain enthalpy: Cl > F > Br > I; S > Se > Te > Po > O"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Chemical Bonding MCQ Pattern Analysis",
        "href": "/jee-main-chemical-bonding-mcq-pattern-analysis"
      }
    },
    {
      "heading": "Why Inert Pair Effect Explains 50% of p-Block MCQs",
      "paragraphs": [
        "Due to poor shielding by intervening d and f orbitals in Period 5 and 6 elements (Tl, Pb, Bi), the outer ns² electrons resist unpairing—making the lower oxidation state (Group Valency - 2) far more stable."
      ],
      "formulaBox": {
        "label": "Inert Pair Stability Order",
        "formula": "Tl⁺ > Tl³⁺  |  Pb²⁺ > Pb⁴⁺  |  Bi³⁺ > Bi⁵⁺",
        "example": "Bi⁵⁺ (like NaBiO₃) and Pb⁴⁺ (PbO₂) are powerful OXIDIZING agents because they eagerly drop back to +3 and +2!"
      },
      "bullets": [
        {
          "lead": "Group 13 Atomic Radius",
          "text": "Ga (135 pm) < Al (143 pm) due to poor 3d shielding (d-block contraction)."
        },
        {
          "lead": "Hydride Boiling Point Trap",
          "text": "HF > HI > HBr > HCl and H₂O > H₂Te > H₂Se > H₂S (H-bonding puts period-2 highest!)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is p-Block Elements completely deleted from JEE Main 2027?",
      "answer": "No! Industrial preparations were trimmed, but electronic configuration and general trends in physical and chemical properties across Groups 13–18 remain active."
    },
    {
      "question": "Why does Gallium have a smaller atomic radius than Aluminium?",
      "answer": "Poor shielding of the nuclear charge by 10 intervening 3d electrons in Gallium pulls outer electrons closer."
    },
    {
      "question": "Why is Cl electron gain enthalpy more negative than F?",
      "answer": "Fluorine's tiny 2p orbital experiences strong inter-electronic repulsion when accepting an incoming electron."
    },
    {
      "question": "Why does CCl₄ not undergo hydrolysis while SiCl₄ hydrolyzes rapidly?",
      "answer": "Carbon lacks vacant d-orbitals to accept a lone pair from water, whereas Silicon has empty 3d orbitals."
    },
    {
      "question": "Which is the strongest reducing agent among Group 15 hydrides?",
      "answer": "BiH₃, because the Bi-H bond is the longest and weakest."
    },
    {
      "question": "How can Mentskool help me master Inorganic Chemistry?",
      "answer": "Mentskool IITian mentors provide crisp NCERT trend tables and audit your mock mistakes 1-on-1 weekly."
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
