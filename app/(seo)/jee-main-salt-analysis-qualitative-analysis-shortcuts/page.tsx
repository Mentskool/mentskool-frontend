import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-salt-analysis-qualitative-analysis-shortcuts",
  "breadcrumbLabel": "Salt Analysis Shortcut Flowchart",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Salt Analysis (Qualitative Analysis)",
  "metaDescription": "Master JEE Main Qualitative Salt Analysis (4–8 marks) with a 1-page cation group flowchart (Groups 0–VI), dil/conc H₂SO₄ anion tests, and confirmatory ppt colors.",
  "keywords": [
    "JEE Main salt analysis shortcut flowchart",
    "qualitative analysis cation groups JEE",
    "anion test dil conc H2SO4",
    "chromyl chloride test JEE"
  ],
  "h1": "JEE Main Salt Analysis: Qualitative Analysis Shortcut Flowchart",
  "readTime": "4 min read",
  "quickSummary": "Practical Chemistry (Qualitative Salt Analysis) is explicitly included in the NTA JEE Main 2027 syllabus, contributing 1 to 2 direct questions (4–8 marks) in every session. Instead of memorizing 50 disconnected reactions, use the 3-tier Anion Split and 6-Group Cation Flowchart.",
  "sections": [
    {
      "heading": "Anion Identification: Dilute H₂SO₄ vs Conc. H₂SO₄ vs Special Group",
      "paragraphs": [
        "Anions split cleanly by acid strength: weak-acid anions effervesce with dilute H₂SO₄, stronger halides/nitrates require concentrated H₂SO₄, and SO₄²⁻ / PO₄³⁻ need BaCl₂ / Ammonium Molybdate."
      ],
      "table": {
        "caption": "Master Anion Classification & Confirmatory Tests",
        "headers": [
          "Anion Group",
          "Ions Included",
          "Key Observation / Confirmatory Test"
        ],
        "rows": [
          [
            "Dilute H₂SO₄ Group",
            "CO₃²⁻, SO₃²⁻, S²⁻, NO₂⁻, CH₃COO⁻",
            "CO₂ turns limewater milky; SO₂ turns K₂Cr₂O₇ green; H₂S smells rotten egg & turns Pb(OAc)₂ black"
          ],
          [
            "Conc. H₂SO₄ Group",
            "Cl⁻, Br⁻, I⁻, NO₃⁻, C₂O₄²⁻",
            "Cl⁻ gives Chromyl Chloride red vapors (CrO₂Cl₂); NO₃⁻ gives Brown Ring [Fe(H₂O)₅NO]²⁺"
          ],
          [
            "Independent Group",
            "SO₄²⁻, PO₄³⁻",
            "SO₄²⁻ gives white BaSO₄ ppt insoluble in conc. HCl; PO₄³⁻ gives Canary Yellow ppt with Ammonium Molybdate"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Coordination Compounds Scoring Guide",
        "href": "/jee-main-coordination-compounds-scoring-guide"
      }
    },
    {
      "heading": "The 6-Group Cation Precipitation Flowchart",
      "paragraphs": [
        "Every cation group precipitates selectively by controlling [S²⁻] concentration via the Common Ion Effect (HCl suppresses H₂S ionization in Group II, while NH₄OH increases [S²⁻] in Group IV)."
      ],
      "formulaBox": {
        "label": "Chromyl Chloride Exception",
        "formula": "Cl⁻ + K₂Cr₂O₇ + H₂SO₄ → CrO₂Cl₂ (Red Vapors)",
        "example": "Heavy-metal covalent chlorides like HgCl₂, AgCl, PbCl₂, and SnCl₂ do NOT give the Chromyl Chloride test!"
      },
      "bullets": [
        {
          "lead": "Group I (dil. HCl)",
          "text": "Pb²⁺, Ag⁺, Hg₂²⁺ (white chloride ppts; PbCl₂ dissolves in hot water)."
        },
        {
          "lead": "Group II (H₂S + dil. HCl)",
          "text": "Cu²⁺, Pb²⁺, Bi³⁺, Hg²⁺ (black), Cd²⁺ (yellow), As³⁺ (yellow), Sb³⁺ (orange)."
        },
        {
          "lead": "Group III (NH₄OH + NH₄Cl)",
          "text": "Fe³⁺ (red-brown), Al³⁺ (white gelatinous), Cr³⁺ (green)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why is NH₄Cl added before NH₄OH in Group III cation analysis?",
      "answer": "NH₄Cl suppresses the ionization of weak base NH₄OH via the common ion effect so [OH⁻] stays low enough to precipitate only Group III hydroxides (not Group V/Mg²⁺)."
    },
    {
      "question": "Which chlorides do NOT give the Chromyl Chloride test?",
      "answer": "Covalent or insoluble heavy-metal chlorides: AgCl, HgCl₂, PbCl₂, and SnCl₂."
    },
    {
      "question": "What is the formula and color of the Brown Ring complex?",
      "answer": "[Fe(H₂O)₅(NO)]SO₄, where Iron is in the +1 oxidation state."
    },
    {
      "question": "How do you distinguish CO₃²⁻ and SO₃²⁻?",
      "answer": "Both turn limewater milky, but SO₂ (from SO₃²⁻) also turns acidified K₂Cr₂O₇ paper green, whereas CO₂ does not."
    },
    {
      "question": "Which group precipitates Zn²⁺, Mn²⁺, Ni²⁺, and Co²⁺?",
      "answer": "Group IV (using H₂S in basic NH₄OH + NH₄Cl medium)."
    },
    {
      "question": "How can Mentskool help me retain Salt Analysis for JEE Main?",
      "answer": "Mentskool IITian mentors provide concise 1-page flowcharts and quiz you weekly on ppt colors and exceptions."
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
