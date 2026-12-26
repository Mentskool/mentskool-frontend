import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-solid-state-crystal-structure-formulas",
  "breadcrumbLabel": "Solid State Crystal Formulas",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Solid State",
  "metaDescription": "Check NMC NEET 2027 status for Solid State plus complete packing efficiency, edge-length density, and defect formulas for reference.",
  "keywords": [
    "NEET solid state",
    "packing efficiency FCC BCC",
    "NMC syllabus solid state"
  ],
  "h1": "NEET Chemistry Solid State: Crystal Formulas & 2027 Syllabus Note",
  "readTime": "3 min read",
  "quickSummary": "Note: The Solid State was removed from the rationalized NMC NEET Chemistry syllabus, though it remains relevant for certain state engineering/paramedical tests. Here is the compact reference sheet.",
  "sections": [
    {
      "heading": "1. Unit Cell Density, Atoms (Z) & Packing Efficiency",
      "paragraphs": [
        "First verify your target exam list: for NEET UG under the rationalized NMC syllabus, Solid State is omitted, so prioritize Solutions and Electrochemistry first.",
        "If you are also appearing for state CETs or revising older PYQ papers, memorize Z, coordination number, and r-vs-a relations from this single table."
      ],
      "table": {
        "headers": [
          "Unit Cell Type",
          "Effective Atoms (Z)",
          "r vs Edge Length (a)",
          "Packing Efficiency"
        ],
        "rows": [
          [
            "Simple Cubic (SCC)",
            "1",
            "a = 2r",
            "52.4% (CN = 6)"
          ],
          [
            "Body-Centered (BCC)",
            "2",
            "sqrt(3)*a = 4r",
            "68% (CN = 8)"
          ],
          [
            "Face-Centered (FCC / CCP)",
            "4",
            "sqrt(2)*a = 4r",
            "74% (CN = 12)"
          ],
          [
            "Hexagonal Close Packed (HCP)",
            "6",
            "a = 2r",
            "74% (CN = 12)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Chemistry Solutions Guide",
        "href": "/neet-chemistry-solutions-raoults-law-colligative-properties"
      }
    },
    {
      "heading": "2. Density Formula & Point Defects",
      "paragraphs": [
        "Crystal density is d = (Z * M) / (a^3 * N_A). Always convert edge length a from picometres (1 pm = 10^-10 cm) to centimetres when density is in g/cm^3.",
        "Schottky defect lowers density (equal cations and anions missing, e.g. NaCl, KCl, AgBr), whereas Frenkel defect keeps density unchanged (cation moves to interstitial site, e.g. ZnS, AgCl, AgBr)."
      ],
      "formulaBox": {
        "label": "Unit Cell Density Formula",
        "formula": "d = (Z * M) / (a^3 * N_A)",
        "example": "Note: AgBr is the classic NCERT example showing BOTH Schottky and Frenkel defects."
      },
      "bullets": [
        {
          "lead": "Void Count Rule",
          "text": "For N close-packed spheres: Octahedral voids = N, Tetrahedral voids = 2N."
        },
        {
          "lead": "F-Centre",
          "text": "Anion vacancy occupied by an unpaired electron imparts color (e.g., yellow NaCl heated in Na vapor)."
        },
        {
          "lead": "NEET Focus",
          "text": "Only spend time here after finishing all active NMC Physical Chemistry chapters."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Solid State included in NEET 2027 Chemistry?",
      "answer": "Solid State was removed in the rationalized NMC/NTA NEET Chemistry syllabus; confirm the latest NTA bulletin before allocating study hours."
    },
    {
      "question": "Which crystal shows both Schottky and Frenkel defects?",
      "answer": "Silver bromide (AgBr) exhibits both Schottky and Frenkel defects."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET 650+ Marks Strategy",
      "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
    },
    {
      "label": "NCERT Line-by-Line Habit",
      "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
    },
    {
      "label": "Book Free 1:1 Mentor Call",
      "href": "/book-call"
    },
    {
      "label": "Join NEET Mentor Cohort",
      "href": "/mentors"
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
