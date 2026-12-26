import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-electrochemistry-nernst-equation-problems",
  "breadcrumbLabel": "Electrochemistry Nernst Guide",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Electrochemistry: Nernst Equation & Conductance",
  "metaDescription": "Master Nernst equation at 298 K, Gibbs energy, Kohlrausch law, Faraday's laws, and electrolysis products for NEET Chemistry.",
  "keywords": [
    "NEET electrochemistry",
    "Nernst equation 0.0591",
    "Kohlrausch law NEET"
  ],
  "h1": "NEET Chemistry Electrochemistry: Nernst Equation & Conductance",
  "readTime": "3 min read",
  "quickSummary": "Electrochemistry is a 2-to-3-question pillar in NEET Physical Chemistry. Master the 0.0591/n Nernst shortcut at 298 K, Kohlrausch's infinite dilution rule, and Faraday's charge-to-moles conversion.",
  "sections": [
    {
      "heading": "1. Core Electrochemistry Equations at 298 K",
      "paragraphs": [
        "Almost every Nernst numerical in NEET gives log values cleanly if you remember E_cell = E0_cell - (0.0591 / n) * log Q.",
        "Also keep the distinction between conductivity (kappa, decreases on dilution) and molar conductivity (Lambda_m, increases on dilution) crystal clear."
      ],
      "table": {
        "headers": [
          "Topic",
          "Exact Formula",
          "NEET Numerical Rule"
        ],
        "rows": [
          [
            "Nernst Equation (298 K)",
            "E_cell = E0_cell - (0.0591 / n) * log Q",
            "At equilibrium: E_cell = 0, E0 = (0.0591/n) log K_c"
          ],
          [
            "Gibbs Free Energy",
            "Delta_G0 = -n * F * E0_cell",
            "1 F = 96500 C/mol; spontaneous if E > 0"
          ],
          [
            "Molar Conductivity",
            "Lambda_m = (kappa * 1000) / M",
            "kappa decreases on dilution; Lambda_m increases"
          ],
          [
            "Kohlrausch Law",
            "Lambda0_m(CH3COOH) = CH3COONa + HCl - NaCl",
            "Find weak electrolyte alpha = Lambda_m / Lambda0_m"
          ],
          [
            "Faraday First Law",
            "w = (E_eq * I * t) / 96500",
            "1 mole MnO4- -> Mn2+ needs 5 F charge"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Chemical Kinetics Guide",
        "href": "/neet-chemistry-chemical-kinetics-first-order-problems"
      }
    },
    {
      "heading": "2. Predicting Electrolysis Products & Batteries",
      "paragraphs": [
        "In aqueous NaCl electrolysis, H2 is liberated at cathode (higher reduction potential than Na+) and Cl2 at anode (overpotential of O2).",
        "Remember Lead Storage Battery: Pb anode, PbO2 cathode, 38% H2SO4 electrolyte; during discharge H2SO4 is consumed and density drops."
      ],
      "formulaBox": {
        "label": "Equilibrium Constant from E0_cell",
        "formula": "log K_c = (n * E0_cell) / 0.0591  (at 298 K)",
        "example": "For Daniell cell (n = 2, E0 = 1.1 V): log K_c = (2 * 1.1) / 0.059 ~ 37.2 -> K_c ~ 10^37."
      },
      "bullets": [
        {
          "lead": "Specific vs Molar Conductivity",
          "text": "Dilution reduces ions per unit volume (kappa drops) while increasing total volume per mole (Lambda_m rises)."
        },
        {
          "lead": "Fuel Cell",
          "text": "H2-O2 fuel cell gives ~70% efficiency and produces pure water continuously."
        },
        {
          "lead": "Equivalent Charge",
          "text": "Al2O3 -> Al needs 3 F per mole Al; H2O -> O2 needs 4 F per mole O2."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why does conductivity (kappa) decrease on dilution?",
      "answer": "Because the number of current-carrying ions per unit volume (1 cm^3) decreases when more solvent is added."
    },
    {
      "question": "How many Faradays are required to reduce 1 mole of Cr2O7^2- to Cr3+?",
      "answer": "Chromium changes from +6 to +3 (3 electrons per Cr, 6 electrons per dichromate ion), so 6 Faradays are required."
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
