import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-d-block-elements-transition-metals-properties",
  "breadcrumbLabel": "d and f-Block Properties",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry d & f-Block Elements",
  "metaDescription": "Master NEET d and f-block trends: lanthanoid contraction, catalytic activity, KMnO4/K2Cr2O7 oxidizing reactions, and spin-only magnetic moments.",
  "keywords": [
    "NEET d and f block",
    "lanthanoid contraction NEET",
    "KMnO4 K2Cr2O7 reactions"
  ],
  "h1": "NEET Chemistry d & f-Block Elements: Properties, KMnO4 & K2Cr2O7",
  "readTime": "3 min read",
  "quickSummary": "d and f-Block Elements consistently yield 2 direct NCERT questions in NEET—almost always testing lanthanoid contraction, KMnO4/K2Cr2O7 color/pH behavior, or 3d series oxidation states.",
  "sections": [
    {
      "heading": "1. High-Yield 3d Series & KMnO4 / K2Cr2O7 Summary",
      "paragraphs": [
        "In the 3d series, Zn, Cd, and Hg are NOT considered transition elements because they have completely filled d10 configurations in both ground and common oxidation states.",
        "Remember the chromate-dichromate pH equilibrium: Chromate (CrO4^2-, yellow) converts to Dichromate (Cr2O7^2-, orange) in acid, and reverses in base."
      ],
      "table": {
        "headers": [
          "Property / Reagent",
          "Key NCERT Fact",
          "NEET Exam Trap"
        ],
        "rows": [
          [
            "3d Config Exceptions",
            "Cr: [Ar] 3d5 4s1 | Cu: [Ar] 3d10 4s1",
            "Cu2+ is stable in water (high hydration enthalpy)"
          ],
          [
            "Highest Oxidation State",
            "Mn shows +7 (KMnO4); Os/Ru reach +8",
            "Only O and F stabilize highest states"
          ],
          [
            "KMnO4 Equivalents",
            "Acidic -> Mn2+ (n=5) | Neutral -> MnO2 (n=3)",
            "Basic -> MnO4^2- (n=1)"
          ],
          [
            "Lanthanoid Contraction",
            "Poor shielding of 4f electrons",
            "Zr & Hf have almost identical atomic radii"
          ],
          [
            "Actinoids vs Lanthanoids",
            "Actinoids show wider oxidation states (+3 to +7)",
            "5f, 6d, 7s have comparable energies"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Coordination Compounds Guide",
        "href": "/neet-chemistry-coordination-compounds-isomerism-types"
      }
    },
    {
      "heading": "2. Magnetic Moment & Alloy / Catalyst Facts",
      "paragraphs": [
        "Spin-only magnetic moment mu = sqrt(n*(n+2)) BM reaches its maximum (5.92 BM) for d5 ions like Mn2+ and Fe3+ (n = 5 unpaired electrons).",
        "Interstitial compounds (TiC, Mn4N, Fe3H) retain metallic conductivity, have higher melting points than pure metals, and are chemically inert."
      ],
      "formulaBox": {
        "label": "Lanthanoid Common Oxidation State",
        "formula": "Most stable = +3  |  Exceptions: Ce4+ (strong oxidant), Eu2+ & Yb2+ (strong reductants)",
        "example": "Eu2+ has half-filled 4f7 configuration, yet it acts as a strong reducing agent trying to reach +3."
      },
      "bullets": [
        {
          "lead": "Mischmetall",
          "text": "Alloy of ~95% lanthanoid metal + ~5% iron + traces of S, C, Ca, Al used in MG bullets and lighter flints."
        },
        {
          "lead": "Color of Ions",
          "text": "d0 (Sc3+, Ti4+) and d10 (Cu+, Zn2+) ions are colorless; d1-d9 ions are colored due to d-d transitions."
        },
        {
          "lead": "Disproportionation of Cu+",
          "text": "2 Cu+(aq) -> Cu2+(aq) + Cu(s) because hydration enthalpy of Cu2+ compensates its 2nd IE."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do Zr and Hf have nearly identical atomic radii?",
      "answer": "Due to lanthanoid contraction caused by poor shielding of nuclear charge by 4f electrons."
    },
    {
      "question": "Why are Zn, Cd, and Hg not regarded as transition metals?",
      "answer": "They have completely filled d10 orbitals in both their ground state and common +2 oxidation state."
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
