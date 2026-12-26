import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-biomolecules-carbohydrates-proteins-nucleic-acids",
  "breadcrumbLabel": "NEET Biomolecules Guide",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Biomolecules: Carbohydrates, Proteins & DNA",
  "metaDescription": "Complete NEET guide to reducing sugars, glycosidic linkages, essential amino acids, protein structures, vitamins, and nucleic acids.",
  "keywords": [
    "NEET chemistry biomolecules",
    "reducing vs non reducing sugars",
    "protein structure NEET"
  ],
  "h1": "NEET Chemistry Biomolecules: Carbohydrates, Proteins & DNA",
  "readTime": "3 min read",
  "quickSummary": "Biomolecules overlaps between NEET Chemistry and Class 11 Biology, giving double ROI. Lock reducing vs non-reducing sugars, glycosidic bonds, Zwitterion behavior, and vitamin deficiency diseases.",
  "sections": [
    {
      "heading": "1. Carbohydrates & Glycosidic Linkages Table",
      "paragraphs": [
        "Every monosaccharide (glucose, fructose, galactose) and almost all disaccharides except sucrose are reducing sugars because they have a free hemiacetal aldehyde/ketone group.",
        "Sucrose is non-reducing because the C1 of alpha-D-glucose and C2 of beta-D-fructose are locked in the glycosidic bond."
      ],
      "table": {
        "headers": [
          "Biomolecule",
          "Monomer Units",
          "Bond / Linkage",
          "Reducing Status"
        ],
        "rows": [
          [
            "Sucrose (Invert Sugar)",
            "alpha-D-Glucose + beta-D-Fructose",
            "C1 - C2 glycosidic",
            "Non-reducing"
          ],
          [
            "Maltose",
            "alpha-D-Glucose + alpha-D-Glucose",
            "C1 - C4 glycosidic",
            "Reducing"
          ],
          [
            "Lactose (Milk Sugar)",
            "beta-D-Galactose + beta-D-Glucose",
            "C1 - C4 glycosidic",
            "Reducing"
          ],
          [
            "Starch (Amylose + Amylopectin)",
            "alpha-D-Glucose",
            "C1-C4 (linear) + C1-C6 (branched)",
            "Non-reducing"
          ],
          [
            "Cellulose",
            "beta-D-Glucose",
            "C1 - C4 beta-glycosidic",
            "Non-reducing"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. Amino Acids, Protein Structure & Vitamins",
      "paragraphs": [
        "Glycine is the only optically inactive alpha-amino acid. Ten amino acids are essential (mnemonic: PVT TIM HALL — Phenylalanine, Valine, Threonine, Tryptophan, Isoleucine, Methionine, Histidine, Arginine, Leucine, Lysine).",
        "During denaturation of proteins, primary structure (peptide sequence) remains intact while secondary and tertiary structures are destroyed."
      ],
      "formulaBox": {
        "label": "DNA Chargaff Base-Pairing Rule",
        "formula": "[A] = [T]  and  [G] = [C]  |  Purines (A, G) = Pyrimidines (C, T)",
        "example": "A-T has 2 hydrogen bonds; G-C has 3 hydrogen bonds. RNA contains Uracil (U) instead of Thymine (T)."
      },
      "bullets": [
        {
          "lead": "Water vs Fat Soluble Vitamins",
          "text": "Fat-soluble: A, D, E, K (stored in liver/adipose). Water-soluble: B-complex and C (excreted in urine, except B12)."
        },
        {
          "lead": "Vitamin Deficiencies",
          "text": "B1 -> Beri-beri, C -> Scurvy, D -> Rickets, B12 -> Pernicious anaemia, K -> Delayed clotting."
        },
        {
          "lead": "Fibrous vs Globular",
          "text": "Keratin/Myosin (fibrous, insoluble) vs Insulin/Albumin (globular, water-soluble)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why is sucrose called invert sugar?",
      "answer": "Sucrose is dextrorotatory (+66.5 deg), but upon hydrolysis it gives equimolar D-glucose (+52.5 deg) and D-fructose (-92.4 deg), making the mixture levorotatory."
    },
    {
      "question": "Which structure of protein is unaffected by denaturation?",
      "answer": "Primary structure (the covalent peptide-bond sequence of amino acids) remains intact during denaturation."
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
