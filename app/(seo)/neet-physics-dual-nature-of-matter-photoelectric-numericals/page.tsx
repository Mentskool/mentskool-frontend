import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-dual-nature-of-matter-photoelectric-numericals",
  "breadcrumbLabel": "Dual Nature & Photoelectric",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Dual Nature: Photoelectric Effect & de Broglie",
  "metaDescription": "Crack NEET Modern Physics Dual Nature questions: Einstein photoelectric equation, stopping potential, and de Broglie wavelength shortcuts.",
  "keywords": [
    "NEET dual nature of matter",
    "photoelectric effect NEET",
    "de Broglie wavelength"
  ],
  "h1": "NEET Physics Dual Nature: Photoelectric Effect & de Broglie",
  "readTime": "3 min read",
  "quickSummary": "Dual Nature of Radiation and Matter is guaranteed 2 questions (8 marks) in NEET Physics with minimal calculation. Use the 12400 eV-Angstrom shortcut and de Broglie voltage formulas to solve in 20 seconds.",
  "sections": [
    {
      "heading": "1. Photoelectric & de Broglie Master Formula Table",
      "paragraphs": [
        "In NEET Modern Physics, converting Joules to eV manually wastes 45 seconds per problem. Always use hc = 1240 eV-nm (or 12400 eV-Angstrom).",
        "Remember that stopping potential V0 depends ONLY on incident frequency (not intensity), whereas saturation photocurrent depends ONLY on intensity."
      ],
      "table": {
        "headers": [
          "Concept",
          "Formula",
          "NEET Numerical Shortcut"
        ],
        "rows": [
          [
            "Photon Energy",
            "E = h*nu = hc / lambda",
            "E (in eV) = 1240 / lambda(nm)"
          ],
          [
            "Einstein Equation",
            "K_max = e*V0 = h*nu - phi_0",
            "Slope of V0 vs nu graph = h/e (universal)"
          ],
          [
            "de Broglie Wavelength",
            "lambda = h / p = h / sqrt(2m*K)",
            "For electron across V: lambda = 12.27 / sqrt(V) A"
          ],
          [
            "Thermal Neutron",
            "lambda = h / sqrt(3*m*k_B*T)",
            "K_avg = (3/2) k_B * T"
          ],
          [
            "Photon Momentum & Count",
            "p = h / lambda = E / c",
            "Number of photons/sec n = P / (h*nu)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ Marks Strategy",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. Graphical Traps NTA Loves",
      "paragraphs": [
        "In the K_max vs frequency graph, the slope h is identical for ALL metals; only the x-intercept (threshold frequency nu_0) and y-intercept (-phi_0) shift.",
        "For equal kinetic energy K, the lighter particle has the longer de Broglie wavelength: lambda_electron > lambda_proton > lambda_alpha."
      ],
      "formulaBox": {
        "label": "Electron de Broglie Shortcut",
        "formula": "lambda_electron = 12.27 / sqrt(V) Angstrom",
        "example": "An electron accelerated through V = 100 V has de Broglie wavelength 12.27 / 10 = 1.227 Angstrom."
      },
      "bullets": [
        {
          "lead": "Intensity vs Frequency",
          "text": "Doubling intensity at fixed frequency doubles saturation current; stopping potential stays unchanged."
        },
        {
          "lead": "Threshold Rule",
          "text": "If incident wavelength lambda > lambda_0 (threshold), zero photoelectrons are emitted regardless of intensity."
        },
        {
          "lead": "Alpha vs Proton Ratio",
          "text": "Accelerated through same V: lambda_p / lambda_alpha = sqrt(m_alpha * q_alpha / m_p * q_p) = sqrt(8) = 2*sqrt(2)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does stopping potential depend on light intensity?",
      "answer": "No. Stopping potential depends only on the frequency of incident light and the work function of the metal."
    },
    {
      "question": "What is the slope of stopping potential V0 vs frequency graph?",
      "answer": "The slope is h/e, which is a universal constant independent of the metal used."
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
