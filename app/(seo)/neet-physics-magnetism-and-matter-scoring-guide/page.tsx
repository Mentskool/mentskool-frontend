import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-magnetism-and-matter-scoring-guide",
  "breadcrumbLabel": "Magnetism and Matter Guide",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Magnetism and Matter: Scoring Guide",
  "metaDescription": "Score 100% in NEET Magnetism and Matter: bar magnet dipole, diamagnetic/paramagnetic/ferromagnetic table, and susceptibility.",
  "keywords": [
    "NEET magnetism and matter",
    "diamagnetic paramagnetic ferromagnetic",
    "Curie law NEET"
  ],
  "h1": "NEET Physics Magnetism and Matter: Scoring Guide",
  "readTime": "3 min read",
  "quickSummary": "Magnetism and Matter is one of the fastest 4-mark chapters in Class 12 Physics. Lock the diamagnetic, paramagnetic, and ferromagnetic comparison table and bar-magnet electrostatics analogy.",
  "sections": [
    {
      "heading": "1. Diamagnetic vs Paramagnetic vs Ferromagnetic Materials",
      "paragraphs": [
        "Over 70% of NEET questions from this chapter directly test the NCERT comparison table of magnetic susceptibility (chi), relative permeability (mu_r), and temperature dependence.",
        "Remember the universal relation: mu_r = 1 + chi."
      ],
      "table": {
        "headers": [
          "Property",
          "Diamagnetic",
          "Paramagnetic",
          "Ferromagnetic"
        ],
        "rows": [
          [
            "Susceptibility (chi)",
            "Small & negative (-1 <= chi < 0)",
            "Small & positive (0 < chi << 1)",
            "Very large & positive (chi >> 1)"
          ],
          [
            "Relative Permeability (mu_r)",
            "0 <= mu_r < 1",
            "mu_r > 1 (slightly)",
            "mu_r >> 1"
          ],
          [
            "Temp Dependence",
            "Independent of temperature",
            "Curie law: chi = C / T",
            "Curie-Weiss: chi = C / (T - T_c)"
          ],
          [
            "Field Lines Behavior",
            "Expelled (weakly repelled)",
            "Weakly attracted to stronger field",
            "Strongly pulled into stronger field"
          ],
          [
            "NCERT Examples",
            "Bi, Cu, Water, Gold, Superconductors",
            "Al, Na, Ca, O2, CuCl2",
            "Fe, Co, Ni, Gadolinium, Alnico"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Attempt Strategy",
        "href": "/neet-physics-attempt-strategy-skip-or-guess"
      }
    },
    {
      "heading": "2. Electrostatics Analogy & Bar Magnet Torque",
      "paragraphs": [
        "Replace dipole moment p with M, 1/(4*pi*eps_0) with mu_0/(4*pi), and E with B to derive every axial/equatorial field and torque formula instantly.",
        "Superconductors act as perfect diamagnets with chi = -1 and mu_r = 0 (Meissner effect)."
      ],
      "formulaBox": {
        "label": "Bar Magnet Axial & Equatorial Field",
        "formula": "B_axial = (mu_0 / 4pi) * (2M / r^3)  |  B_eq = (mu_0 / 4pi) * (M / r^3)",
        "example": "Torque tau = M x B = M*B*sin(theta); Potential energy U = -M*B*cos(theta)."
      },
      "bullets": [
        {
          "lead": "Cutting a Bar Magnet",
          "text": "Longitudinal cut halves M; transverse cut halves L (hence halves M), while pole strength m stays unchanged."
        },
        {
          "lead": "Oscillation Time Period",
          "text": "T = 2*pi * sqrt(I / (M*B_H)) for a compass needle oscillating in horizontal field B_H."
        },
        {
          "lead": "Note on Earth Magnetism",
          "text": "Check NMC 2027 syllabus status for Earth's magnetic elements (dip, declination) while keeping core angle relations handy."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the magnetic susceptibility of a superconductor?",
      "answer": "Superconductors exhibit perfect diamagnetism with susceptibility chi = -1 and relative permeability mu_r = 0."
    },
    {
      "question": "How does susceptibility of paramagnetic materials vary with temperature?",
      "answer": "By Curie's law, susceptibility is inversely proportional to absolute temperature (chi = C/T)."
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
