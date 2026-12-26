import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-amines-important-name-reactions-list",
  "breadcrumbLabel": "NEET Amines Name Reactions",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Amines: Name Reactions, Basicity & Diazonium",
  "metaDescription": "Master Hoffmann bromamide, Gabriel phthalimide, Carbylamine test, Hinsberg reagent, and aqueous basicity orders for NEET.",
  "keywords": [
    "NEET chemistry amines",
    "basicity order amines aqueous",
    "Hoffmann bromamide Gabriel phthalimide"
  ],
  "h1": "NEET Chemistry Amines: Name Reactions, Basicity & Diazonium Salts",
  "readTime": "3 min read",
  "quickSummary": "Amines delivers 2 guaranteed questions in NEET Organic Chemistry: one on aqueous basicity order (methyl vs ethyl) and one on Hoffmann bromamide, Gabriel phthalimide, or Diazonium coupling.",
  "sections": [
    {
      "heading": "1. High-Yield Amines Name Reactions & Tests",
      "paragraphs": [
        "Every NEET aspirant must distinguish Hoffmann bromamide degradation (steps down 1 carbon) from Gabriel phthalimide synthesis (prepares ONLY pure 1 deg aliphatic amines, NOT aniline).",
        "For Hinsberg test (benzene sulphonyl chloride): 1 deg amine gives alkali-soluble sulphonamide; 2 deg gives alkali-insoluble sulphonamide; 3 deg does not react."
      ],
      "table": {
        "headers": [
          "Reaction / Test",
          "Reagents & Scope",
          "Key Product / NEET Trap"
        ],
        "rows": [
          [
            "Hoffmann Bromamide",
            "R-CONH2 + Br2 + 4 NaOH",
            "1 deg Amine with 1 FEWER carbon"
          ],
          [
            "Gabriel Phthalimide",
            "Phthalimide + KOH + R-X",
            "Pure 1 deg ALIPHATIC amine only (not aryl)"
          ],
          [
            "Carbylamine Test",
            "1 deg Amine + CHCl3 + alc. KOH",
            "Foul-smelling R-NC (1 deg only: both aliph & arom)"
          ],
          [
            "Azo Coupling (Orange/Yellow)",
            "Ph-N2+Cl- + Phenol / Aniline",
            "p-Hydroxyazobenzene (orange) / p-Aminoazobenzene (yellow)"
          ],
          [
            "Sandmeyer vs Gattermann",
            "Cu2X2/HX vs Cu/HX on ArN2+Cl-",
            "Converts diazonium salt to Ar-Cl, Ar-Br, Ar-CN"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Aldehydes & Ketones Chart",
        "href": "/neet-chemistry-aldehydes-ketones-carboxylic-acids-reactions"
      }
    },
    {
      "heading": "2. Gas-Phase vs Aqueous Basicity Order (Must Memorize)",
      "paragraphs": [
        "In gas phase, basicity follows +I effect purely: 3 deg > 2 deg > 1 deg > NH3.",
        "In aqueous phase (solvation + steric + +I balance), 2 deg is ALWAYS strongest: Methylamines -> 2 deg > 1 deg > 3 deg > NH3 (213), while Ethylamines -> 2 deg > 3 deg > 1 deg > NH3 (231)."
      ],
      "formulaBox": {
        "label": "Aqueous Basicity Mnemonic",
        "formula": "Methyl: 2 deg > 1 deg > 3 deg (213)  |  Ethyl: 2 deg > 3 deg > 1 deg (231)",
        "example": "For C2H5 groups: (C2H5)2NH > (C2H5)3N > C2H5NH2 > NH3 in water."
      },
      "bullets": [
        {
          "lead": "Aniline Friedel-Crafts Trap",
          "text": "Aniline does NOT undergo Friedel-Crafts alkylation/acylation because AlCl3 forms a salt with -NH2."
        },
        {
          "lead": "Controlling Bromination of Aniline",
          "text": "Protect -NH2 via acetylation (CH3COCl) to get p-bromoaniline instead of 2,4,6-tribromoaniline."
        },
        {
          "lead": "Diazonium Reduction",
          "text": "H3PO2 + H2O or C2H5OH reduces Ar-N2+Cl- cleanly to benzene (Ar-H)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why can't aniline be prepared by Gabriel phthalimide synthesis?",
      "answer": "Aryl halides do not undergo nucleophilic substitution (SN2) with the potassium phthalimide anion."
    },
    {
      "question": "What is the basicity order of methylamines in aqueous solution?",
      "answer": "(CH3)2NH > CH3NH2 > (CH3)3N > NH3 (2 deg > 1 deg > 3 deg > NH3)."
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
