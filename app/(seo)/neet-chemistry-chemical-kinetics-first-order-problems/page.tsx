import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-chemical-kinetics-first-order-problems",
  "breadcrumbLabel": "NEET Chemical Kinetics",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Chemical Kinetics",
  "metaDescription": "Solve NEET Chemical Kinetics fast: zero vs first-order half-life, t99.9%/t50% ratios, graphical slopes, and Arrhenius activation energy.",
  "keywords": [
    "NEET chemical kinetics",
    "first order reaction NEET",
    "Arrhenius equation NEET"
  ],
  "h1": "NEET Chemistry Chemical Kinetics: First-Order & Arrhenius Guide",
  "readTime": "3 min read",
  "quickSummary": "Chemical Kinetics gives 2 predictable questions in NEET every year—mostly first-order half-life ratios (t99.9% = 10 * t50%) and Arrhenius log-k vs 1/T slope problems.",
  "sections": [
    {
      "heading": "1. Zero-Order vs First-Order Master Comparison",
      "paragraphs": [
        "In NEET, the quickest way to identify reaction order from a word problem is checking the unit of rate constant k: mol L^-1 s^-1 is zero-order, s^-1 is first-order, and L mol^-1 s^-1 is second-order.",
        "Remember that first-order half-life t_(1/2) = 0.693 / k is completely independent of initial concentration [R]0."
      ],
      "table": {
        "headers": [
          "Parameter",
          "Zero Order (n = 0)",
          "First Order (n = 1)"
        ],
        "rows": [
          [
            "Rate Constant Unit",
            "mol L^-1 s^-1",
            "s^-1 (time^-1)"
          ],
          [
            "Integrated Rate Law",
            "k = ([R]0 - [R]) / t",
            "k = (2.303 / t) * log([R]0 / [R])"
          ],
          [
            "Half-Life t_(1/2)",
            "[R]0 / (2k) (proportional to [R]0)",
            "0.693 / k (independent of [R]0)"
          ],
          [
            "Linear Plot",
            "[R] vs t (slope = -k)",
            "log[R] vs t (slope = -k / 2.303)"
          ],
          [
            "Completion Time",
            "Finishes at t = [R]0 / k",
            "Never 100% complete theoretically"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ Marks Strategy",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. First-Order Time Ratios & Arrhenius Equation",
      "paragraphs": [
        "Memorize these exact ratios for first-order reactions to skip log tables: t_75% = 2 * t_50%, t_87.5% = 3 * t_50%, t_90% = 3.32 * t_50%, and t_99.9% = 10 * t_50%.",
        "In Arrhenius equation k = A * e^(-Ea / RT), plotting ln k vs 1/T gives slope = -Ea / R, while log10 k vs 1/T gives slope = -Ea / (2.303 * R)."
      ],
      "formulaBox": {
        "label": "Arrhenius Two-Temperature Formula",
        "formula": "log(k2 / k1) = (Ea / 2.303 R) * [(T2 - T1) / (T1 * T2)]",
        "example": "If rate doubles when T rises from 300 K to 310 K, Ea ~ 53.6 kJ/mol."
      },
      "bullets": [
        {
          "lead": "Catalyst Effect",
          "text": "Lowers activation energy Ea of both forward and backward reactions equally; Delta_H and K_eq remain unchanged."
        },
        {
          "lead": "Pseudo First Order",
          "text": "Ester hydrolysis in excess water and sucrose inversion behave as first-order reactions."
        },
        {
          "lead": "Pressure-Based First Order",
          "text": "For A(g) -> B(g) + C(g), use P_A = 2*P_i - P_total inside log(P_i / P_A)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How is t_99.9% related to t_50% for a first-order reaction?",
      "answer": "t_99.9% is approximately 10 times the half-life (t_50%)."
    },
    {
      "question": "Does a catalyst change the equilibrium constant or enthalpy of reaction?",
      "answer": "No. A catalyst only provides an alternate path with lower activation energy, helping reach equilibrium faster without altering Delta_H or K_eq."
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
