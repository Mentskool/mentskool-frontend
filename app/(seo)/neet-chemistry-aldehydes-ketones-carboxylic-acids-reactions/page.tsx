import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-aldehydes-ketones-carboxylic-acids-reactions",
  "breadcrumbLabel": "Aldehydes Ketones Reactions",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Aldehydes, Ketones & Carboxylic Acids",
  "metaDescription": "Crack NEET Organic Chemistry with Aldol, Cannizzaro, Clemmensen, Wolff-Kishner, Tollens/Fehling tests, and HVZ reaction.",
  "keywords": [
    "NEET aldehydes ketones",
    "Aldol Cannizzaro NEET",
    "Tollens Fehling test"
  ],
  "h1": "NEET Chemistry Aldehydes, Ketones & Carboxylic Acids: Master Chart",
  "readTime": "3 min read",
  "quickSummary": "Aldehydes, Ketones, and Carboxylic Acids is the #1 most important Organic Chemistry chapter for NEET (3 to 4 questions). Lock reactivity order, Aldol vs Cannizzaro, and distinction tests.",
  "sections": [
    {
      "heading": "1. Essential Name Reactions & Distinction Tests",
      "paragraphs": [
        "Nucleophilic addition reactivity decreases as steric hindrance and +I effect increase: HCHO > CH3CHO > RCHO > CH3COCH3 > RCOR.",
        "Remember the golden rule: Aldehydes/ketones WITH alpha-H give Aldol condensation; aldehydes WITHOUT alpha-H (HCHO, C6H5CHO, (CH3)3C-CHO) give Cannizzaro disproportionation in conc. alkali."
      ],
      "table": {
        "headers": [
          "Reaction / Test",
          "Reagents",
          "Key Product / Clinical Result"
        ],
        "rows": [
          [
            "Rosenmund Reduction",
            "R-COCl + H2 / Pd-BaSO4",
            "Aldehyde (R-CHO)"
          ],
          [
            "Etard Reaction",
            "Toluene + CrO2Cl2 / CS2, H3O+",
            "Benzaldehyde"
          ],
          [
            "Clemmensen vs Wolff-Kishner",
            "Zn-Hg/HCl vs NH2NH2/KOH",
            "Both reduce C=O to -CH2- (watch acid/base-sensitive groups)"
          ],
          [
            "Tollens vs Fehling",
            "Ag(NH3)2+ vs Cu2+ tartrate",
            "Benzaldehyde gives Tollens silver mirror, NOT Fehling!"
          ],
          [
            "Iodoform Test (I2 + NaOH)",
            "Needs CH3-CO- or CH3-CH(OH)-",
            "Yellow CHI3 precipitate"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Amines Name Reactions",
        "href": "/neet-chemistry-amines-important-name-reactions-list"
      }
    },
    {
      "heading": "2. Carboxylic Acid Strength & HVZ Reaction",
      "paragraphs": [
        "Hell-Volhard-Zelinsky (HVZ) reaction replaces an alpha-hydrogen of carboxylic acid with Cl/Br using X2 / red phosphorus.",
        "Acidic strength order: CF3COOH > CCl3COOH > HCOOH > C6H5COOH > CH3COOH (remember Formic acid is stronger than Benzoic acid, which is stronger than Acetic acid!)."
      ],
      "formulaBox": {
        "label": "Crossed Aldol & Cannizzaro Rule",
        "formula": "Crossed Cannizzaro with HCHO: HCHO is ALWAYS oxidized to HCOO-, other aldehyde reduced to alcohol",
        "example": "Benzaldehyde + Formaldehyde + conc. NaOH gives Benzyl alcohol + Sodium formate."
      },
      "bullets": [
        {
          "lead": "Fehling Trap",
          "text": "Aromatic aldehydes (benzaldehyde) do NOT give Fehling's test—only aliphatic aldehydes do."
        },
        {
          "lead": "2,4-DNP Test",
          "text": "Given by ALL aldehydes and ketones (orange-red precipitate)."
        },
        {
          "lead": "Decarboxylation",
          "text": "R-COONa + NaOH + CaO (soda lime) removes CO2 to give alkane with 1 fewer carbon."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which compound gives Tollens test but fails Fehling's test?",
      "answer": "Benzaldehyde (aromatic aldehyde) gives a positive Tollens silver mirror test but fails Fehling's test."
    },
    {
      "question": "When do you choose Wolff-Kishner over Clemmensen reduction?",
      "answer": "Use Wolff-Kishner (basic) if the molecule has acid-sensitive groups like -OH or alkenes; use Clemmensen (acidic) if base-sensitive groups like esters or halides are present."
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
