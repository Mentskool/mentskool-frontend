import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-nuclei-radioactive-decay-formula-sheet",
  "breadcrumbLabel": "Nuclei & Radioactivity Sheet",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Nuclei: Nuclear Radius, Binding Energy & Decay",
  "metaDescription": "High-yield NEET Nuclei formula sheet: nuclear radius R = R0 A^(1/3), binding energy, mass defect, Q-value, and radioactive decay.",
  "keywords": [
    "NEET nuclei formula sheet",
    "nuclear density binding energy",
    "radioactive decay NEET"
  ],
  "h1": "NEET Physics Nuclei: Nuclear Radius, Binding Energy & Decay",
  "readTime": "3 min read",
  "quickSummary": "Nuclei gives 1 to 2 straightforward marks in NEET Physics. Lock nuclear density independence, binding-energy Q-value formulas, and alpha/beta decay rules in one read.",
  "sections": [
    {
      "heading": "1. Core Nuclei Formulas & Nuclear Density Fact",
      "paragraphs": [
        "The most repeated conceptual question in NEET Nuclei is nuclear density: since R = R0 * A^(1/3), volume is proportional to A, so nuclear density is completely independent of mass number A (~2.3 x 10^17 kg/m^3).",
        "For Q-value problems, always check whether the question gives atomic masses or binding energies—the subtraction direction flips!"
      ],
      "table": {
        "headers": [
          "Concept",
          "Exact Formula",
          "NEET Key Detail"
        ],
        "rows": [
          [
            "Nuclear Radius",
            "R = R0 * A^(1/3)",
            "R0 ~ 1.2 x 10^-15 m (1.2 fm)"
          ],
          [
            "Energy Equivalence",
            "1 u = 931.5 MeV",
            "Mass defect dm -> Q = dm * 931.5 MeV"
          ],
          [
            "Q-value from Binding Energy",
            "Q = BE(Products) - BE(Reactants)",
            "Exothermic if Q > 0"
          ],
          [
            "Q-value from Mass",
            "Q = (M_reactants - M_products)c^2",
            "Notice reactants minus products here"
          ],
          [
            "Alpha & Beta- Decay",
            "Alpha: Z-2, A-4 | Beta-: Z+1, A same",
            "Gamma decay: Z and A unchanged"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Attempt Strategy",
        "href": "/neet-physics-attempt-strategy-skip-or-guess"
      }
    },
    {
      "heading": "2. Half-Life & Activity Quick Checks",
      "paragraphs": [
        "Even when radioactivity numericals rotate in and out of sub-bullet syllabi, knowing N = N0 * (1/2)^n where n = t / T_(1/2) takes 10 seconds to retain.",
        "Remember Iron-56 (Fe-56) has the peak binding energy per nucleon (~8.75 MeV), making mid-mass nuclei the most stable."
      ],
      "formulaBox": {
        "label": "Half-Life Fraction Remaining",
        "formula": "N / N0 = (1/2)^n  where n = t / T_(1/2)  |  T_mean = 1.44 * T_(1/2)",
        "example": "After 3 half-lives, remaining fraction is (1/2)^3 = 1/8 (12.5%), so decayed fraction is 7/8 (87.5%)."
      },
      "bullets": [
        {
          "lead": "Fission vs Fusion",
          "text": "Heavy nuclei split (fission) and light nuclei combine (fusion) because both move toward higher BE/nucleon."
        },
        {
          "lead": "Beta+ vs Beta- Decay",
          "text": "Beta- emits electron + antineutrino; Beta+ emits positron + neutrino."
        },
        {
          "lead": "Nuclear Force",
          "text": "Short-range (< 2-3 fm), charge-independent, and strongest fundamental force."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does nuclear density depend on mass number A?",
      "answer": "No. Nuclear volume scales linearly with A, so mass/volume is constant for all nuclei."
    },
    {
      "question": "Which nucleus has the highest binding energy per nucleon?",
      "answer": "Fe-56 sits at the peak of the binding energy curve (~8.75 MeV per nucleon)."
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
