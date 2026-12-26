import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-p-block-elements-class-12-important-reactions",
  "breadcrumbLabel": "Class 12 p-Block Reactions",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry p-Block Elements (Class 12): High-Yield Trends",
  "metaDescription": "Master Group 15, 16, 17, and 18 trends for NEET Chemistry: oxoacids of P/S/Cl, XeFx geometries, anomalous behavior, and disproportionation.",
  "keywords": [
    "NEET p block class 12",
    "oxoacids phosphorus sulphur NEET",
    "xenon fluorides geometry"
  ],
  "h1": "NEET Chemistry p-Block Elements (Class 12): High-Yield Trends",
  "readTime": "3 min read",
  "quickSummary": "Class 12 p-Block (Groups 15–18) tests structural geometry, oxoacid basicity, reducing strength of hydrides, and disproportionation reactions. Lock every recurring NCERT exception in one sheet.",
  "sections": [
    {
      "heading": "1. Group 15–18 Hydrides, Oxoacids & Xenon Geometries",
      "paragraphs": [
        "Check your active NMC syllabus scope for general trends vs compounds, and prioritize hydrides, oxoacids of phosphorus/sulphur, interhalogens, and Xenon fluoride shapes—these are evergreen NEET favorites.",
        "Remember the basicity rule for Phosphorus oxoacids: only -OH hydrogens are ionizable (H3PO2 is monobasic, H3PO3 is dibasic, H3PO4 is tribasic)."
      ],
      "table": {
        "headers": [
          "Species / Series",
          "Key Trend or Geometry",
          "NEET Trap to Watch"
        ],
        "rows": [
          [
            "Group 15 Hydrides (NH3 to BiH3)",
            "Reducing power increases; Thermal stability decreases",
            "NH3 has highest BP (H-bonding)"
          ],
          [
            "Oxoacids of Phosphorus",
            "H3PO2 (1 OH), H3PO3 (2 OH), H3PO4 (3 OH)",
            "P-H bonds give reducing nature, NOT acidity"
          ],
          [
            "Group 16 Hydrides (H2O to H2Te)",
            "Acidic strength H2O < H2S < H2Se < H2Te",
            "H2O is liquid due to H-bonding"
          ],
          [
            "Halogen Oxoacids",
            "HClO < HClO2 < HClO3 < HClO4 (Acidic strength)",
            "F forms ONLY one oxoacid: HOF"
          ],
          [
            "Xenon Fluorides",
            "XeF2 (Linear), XeF4 (Sq Planar), XeF6 (Dist Oct)",
            "XeO3 is pyramidal; XeOF4 is sq pyramidal"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. Disproportionation & Interhalogen Rules",
      "paragraphs": [
        "Cold dilute NaOH + Cl2 yields NaCl + NaOCl, whereas hot concentrated NaOH + Cl2 yields NaCl + NaClO3.",
        "Interhalogens (XX', XX'3, XX'5, XX'7) are always more reactive than halogens (except F2) because the X-X' bond is weaker than the X-X bond."
      ],
      "formulaBox": {
        "label": "Basicity of Phosphorus Oxoacids",
        "formula": "Basicity = Number of P-OH bonds  |  Reducing Power = Number of P-H bonds",
        "example": "H3PO2 (hypophosphorous) has 1 P-OH and 2 P-H bonds -> monobasic and strongest reducing agent."
      },
      "bullets": [
        {
          "lead": "Brown Ring Test",
          "text": "Detects NO3- via [Fe(H2O)5(NO)]2+ complex formation."
        },
        {
          "lead": "O-O vs S-S Bond",
          "text": "S-S single bond is stronger than O-O single bond due to smaller lone-pair repulsion on larger S atom."
        },
        {
          "lead": "Halogen Bond Energy",
          "text": "Cl2 > Br2 > F2 > I2 (F2 is weaker than Cl2 and Br2 due to lone-pair repulsion)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why is H3PO3 dibasic while H3PO4 is tribasic?",
      "answer": "H3PO3 has two -OH groups and one direct P-H bond (non-ionizable), whereas H3PO4 has three -OH groups."
    },
    {
      "question": "What is the shape of XeF4?",
      "answer": "XeF4 has sp3d2 hybridization with 4 bond pairs and 2 lone pairs, giving a square planar geometry."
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
