import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-inorganic-chemistry-reaction-mechanism-approach",
  "breadcrumbLabel": "Advanced Inorganic Reaction Logic",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Inorganic Chemistry",
  "metaDescription": "Master JEE Advanced Inorganic Chemistry by understanding Redox potentials, Acid-Base Hydrolysis, Disproportionation, and Thermal Decomposition mechanisms.",
  "keywords": [
    "JEE Advanced inorganic chemistry reaction mechanism",
    "hydrolysis covalent halides mechanism",
    "disproportionation Frost diagram JEE",
    "thermal decomposition nitrates carbonates"
  ],
  "h1": "JEE Advanced Inorganic Chemistry: The Logical Reaction Approach",
  "readTime": "3 min read",
  "quickSummary": "Unlike JEE Main which tests isolated NCERT facts, JEE Advanced Inorganic Chemistry tests multi-step reaction deductions in Comprehension Paragraphs and Matrix Matches. Once you anchor reactions on 4 core mechanisms—Hydrolysis, Redox/Frost Stability, Thermal Decomposition, and Complexation—you can predict unfamiliar reactions logically.",
  "sections": [
    {
      "heading": "The 4 Governing Mechanisms of Inorganic Reactions",
      "paragraphs": [
        "Instead of memorizing 300 equations separately, classify every inorganic reaction into one of these four logical buckets."
      ],
      "table": {
        "caption": "Logical Inorganic Reaction Framework for JEE Advanced",
        "headers": [
          "Mechanism Type",
          "Governing Rule",
          "Classic JEE Advanced Example"
        ],
        "rows": [
          [
            "Covalent Halide Hydrolysis",
            "Water attacks empty d/p orbital of central atom",
            "NCl₃ + H₂O → NH₃ + HOCl; PCl₃ + H₂O → H₃PO₃ + HCl (NO oxidation state change!)"
          ],
          [
            "Frost / Latimer Redox",
            "Species with higher E°_right than E°_left disproportionates",
            "Cu⁺ → Cu²⁺ + Cu; MnO₄²⁻ → MnO₄⁻ + MnO₂ in acidic medium"
          ],
          [
            "Thermal Decomposition",
            "High-charge cations polarize anions; ammonium salts redox",
            "(NH₄)₂Cr₂O₇ → N₂ + Cr₂O₃ + H₂O; NH₄NO₃ → N₂O; NH₄NO₂ → N₂"
          ],
          [
            "Ligand / Solubility Shift",
            "Le Chatelier + K_sp < Q shifts precipitates into complexes",
            "AgCl dissolves in NH₃ forming [Ag(NH₃)₂]⁺; AgI does NOT (too low K_sp)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Topic-Wise Analysis (2020–2026)",
        "href": "/jee-advanced-topic-wise-analysis-2020-to-2026"
      }
    },
    {
      "heading": "Hydrolysis Without Oxidation-State Change (Golden Rule)",
      "paragraphs": [
        "In normal covalent halide hydrolysis, the central atom's oxidation state NEVER changes! Just count its oxidation number and write the corresponding oxyacid."
      ],
      "formulaBox": {
        "label": "Oxyacid Prediction Rule",
        "formula": "PCl₃ (+3) → H₃PO₃ (+3)   |   PCl₅ (+5) → H₃PO₄ (+5)   |   SiCl₄ (+4) → Si(OH)₄ (+4)",
        "example": "Because NCl₃ has N(-3) and Cl(+1) (more electronegative N pulls electrons), hydrolysis gives NH₃ + 3HOCl instead of HNO₂!"
      },
      "bullets": [
        {
          "lead": "Nitrate Heating Rule",
          "text": "Group 1 (NaNO₃ → NaNO₂ + O₂); LiNO₃ & All Group 2/d-block nitrates → Metal Oxide + NO₂ + O₂."
        },
        {
          "lead": "Amphoteric Oxides/Hydroxides",
          "text": "Remember 'Zn, Al, Pb, Sn, Cr, Be, Sb, Ga' dissolve in BOTH acids and strong NaOH!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why does NCl₃ hydrolyze to NH₃ + HOCl while PCl₃ gives H₃PO₃ + HCl?",
      "answer": "In NCl₃, Nitrogen is more electronegative than Chlorine, so water attacks Cl (+1) via its empty 3d orbitals, yielding HOCl and NH₃."
    },
    {
      "question": "Which metal nitrates give Metal Nitrite + O₂ on heating?",
      "answer": "Group 1 nitrates (Na, K, Rb, Cs) except Lithium (LiNO₃ gives Li₂O + NO₂ + O₂)."
    },
    {
      "question": "Why does AgI not dissolve in aqueous NH₃ while AgCl does?",
      "answer": "AgI has an extremely low K_sp (8 × 10⁻¹⁷), so [Ag(NH₃)₂]⁺ formation cannot pull enough Ag⁺ into solution."
    },
    {
      "question": "What gas is evolved on heating Ammonium Dichromate?",
      "answer": "Nitrogen gas (N₂) along with green Cr₂O₃ and H₂O."
    },
    {
      "question": "Which transition metal oxides are amphoteric?",
      "answer": "Cr₂O₃, V₂O₅, ZnO, MnO₂ (and Al₂O₃, PbO, SnO, BeO among main group)."
    },
    {
      "question": "How can Mentskool help with JEE Advanced Chemistry?",
      "answer": "Mentskool IITian mentors walk you through multi-step synthesis cascades and salt-analysis deduction paragraphs 1-on-1."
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
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
