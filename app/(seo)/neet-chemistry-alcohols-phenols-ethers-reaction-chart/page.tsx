import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-alcohols-phenols-ethers-reaction-chart",
  "breadcrumbLabel": "Alcohols Phenols Ethers Chart",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Alcohols, Phenols & Ethers",
  "metaDescription": "Master Lucas test, Reimer-Tiemann, Kolbe reaction, Williamson ether synthesis, and acidic strength orders for NEET Organic Chemistry.",
  "keywords": [
    "NEET alcohols phenols ethers",
    "Lucas test Reimer Tiemann",
    "Williamson ether synthesis NEET"
  ],
  "h1": "NEET Chemistry Alcohols, Phenols & Ethers: Reaction & Mechanism Chart",
  "readTime": "3 min read",
  "quickSummary": "Alcohols, Phenols, and Ethers yields 2 to 3 mechanism and name-reaction questions in NEET. Master the Lucas test timing, Williamson synthesis SN2 constraints, and phenol acidity substituents.",
  "sections": [
    {
      "heading": "1. Master Reaction & Distinction Test Chart",
      "paragraphs": [
        "In NEET Organic Chemistry, reagent-based distinctions between 1 deg, 2 deg, and 3 deg alcohols (Lucas test, Cu at 573 K) and phenol name reactions appear almost every year.",
        "Remember: Williamson synthesis fails when you take a 3 deg alkyl halide with an alkoxide because E2 elimination dominates to give an alkene!"
      ],
      "table": {
        "headers": [
          "Reaction / Test",
          "Reagent & Conditions",
          "Major Product / Observation"
        ],
        "rows": [
          [
            "Lucas Test",
            "Conc. HCl + ZnCl2",
            "3 deg: immediate turbidity | 2 deg: 5 min | 1 deg: none at RT"
          ],
          [
            "Dehydrogenation (Cu / 573 K)",
            "1 deg -> Aldehyde | 2 deg -> Ketone",
            "3 deg alcohol -> Alkene (dehydration)"
          ],
          [
            "Reimer-Tiemann",
            "Phenol + CHCl3 + aq. NaOH",
            "Salicylaldehyde (ortho major, +2/+4 marks favorite)"
          ],
          [
            "Kolbe Reaction",
            "Phenol + NaOH + CO2, then H+",
            "Salicylic acid (2-hydroxybenzoic acid)"
          ],
          [
            "Williamson Synthesis",
            "R-X (must be 1 deg) + R'-O-Na+",
            "Ether; use 3 deg alkoxide + 1 deg halide for t-butyl ethers"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Aldehydes & Ketones Chart",
        "href": "/neet-chemistry-aldehydes-ketones-carboxylic-acids-reactions"
      }
    },
    {
      "heading": "2. Acidity Order & Cleavage of Ethers with HI",
      "paragraphs": [
        "Acidity order: Carboxylic acid > Phenol > Water > 1 deg Alcohol > 2 deg Alcohol > 3 deg Alcohol. Electron-withdrawing groups (-NO2) at ortho/para strongly increase phenol acidity.",
        "When an unsymmetrical ether reacts with excess HI: if one group is 3 deg (tert-butyl), cleavage goes via SN1 giving tert-butyl iodide; otherwise 1 deg/2 deg goes via SN2 giving the smaller alkyl iodide."
      ],
      "formulaBox": {
        "label": "Cumene to Phenol Industrial Route",
        "formula": "Benzene + Propene -> Cumene --(O2, H3O+)--> Phenol + Acetone",
        "example": "Acetone is the valuable commercial byproduct of the Cumene hydroperoxide process."
      },
      "bullets": [
        {
          "lead": "Phenol + Br2 Water",
          "text": "Gives white precipitate of 2,4,6-tribromophenol; in CS2/CHCl3 it gives monobromophenol (para major)."
        },
        {
          "lead": "PCC Oxidation",
          "text": "Stops cleanly at aldehyde from 1 deg alcohol without over-oxidizing to acid."
        },
        {
          "lead": "o-Nitrophenol vs p-Nitrophenol",
          "text": "o-Nitrophenol is steam volatile due to intramolecular H-bonding; p-nitrophenol has intermolecular H-bonding and higher BP."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do you prepare tert-butyl methyl ether via Williamson synthesis?",
      "answer": "React sodium tert-butoxide ((CH3)3CONa) with methyl bromide (CH3Br), because using tert-butyl bromide causes elimination to isobutylene."
    },
    {
      "question": "What is the product of Reimer-Tiemann reaction on phenol?",
      "answer": "Salicylaldehyde (2-hydroxybenzaldehyde) is the major product."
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
