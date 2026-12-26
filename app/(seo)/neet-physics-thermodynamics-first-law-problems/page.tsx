import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-thermodynamics-first-law-problems",
  "breadcrumbLabel": "NEET Physics Thermodynamics",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Thermodynamics: First Law, Processes & Carnot",
  "metaDescription": "Solve First Law of Thermodynamics, isothermal/adiabatic work, Cp/Cv ratios, and Carnot engine efficiency problems fast in NEET.",
  "keywords": [
    "NEET physics thermodynamics",
    "first law thermodynamics NEET",
    "Carnot engine efficiency"
  ],
  "h1": "NEET Physics Thermodynamics: First Law, Processes & Carnot",
  "readTime": "3 min read",
  "quickSummary": "Thermodynamics overlaps with Chemistry—just remember the Physics work sign convention (W = +P dV for expansion) vs Chemistry (W = -P dV). Master all 4 processes and Carnot efficiency here.",
  "sections": [
    {
      "heading": "1. Four Thermodynamic Processes & Work Formulas",
      "paragraphs": [
        "NTA tests Thermodynamics by asking you to compare slopes of PV curves (adiabatic slope = gamma x isothermal slope) or compute Carnot efficiency in Kelvin.",
        "Always convert Celsius to Kelvin before substituting T1 and T2 into Carnot efficiency!"
      ],
      "table": {
        "headers": [
          "Process",
          "Constant Quantity",
          "Work Done (Physics Sign)",
          "First Law dQ = dU + dW"
        ],
        "rows": [
          [
            "Isochoric",
            "Volume (dV = 0)",
            "W = 0",
            "dQ = dU = n * C_v * dT"
          ],
          [
            "Isobaric",
            "Pressure (dP = 0)",
            "W = P*dV = n*R*dT",
            "dQ = n * C_p * dT"
          ],
          [
            "Isothermal",
            "Temperature (dT = 0)",
            "W = nRT ln(V2/V1)",
            "dU = 0, so dQ = dW"
          ],
          [
            "Adiabatic",
            "Heat (dQ = 0)",
            "W = nR(T1 - T2) / (gamma - 1)",
            "dU = -dW (expansion cools)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ Marks Strategy",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. Degrees of Freedom, Gamma & Carnot Efficiency",
      "paragraphs": [
        "For an ideal gas, Mayer's relation is C_p - C_v = R, C_v = (f/2)R, and gamma = C_p / C_v = 1 + 2/f.",
        "Carnot efficiency eta = 1 - T_sink / T_source = W / Q_1; it depends ONLY on the source and sink temperatures in Kelvin."
      ],
      "formulaBox": {
        "label": "Carnot Engine Efficiency Formula",
        "formula": "eta = 1 - (T2 / T1) = (Q1 - Q2) / Q1 = W / Q1",
        "example": "Between 27 C (300 K) and 327 C (600 K), Carnot efficiency = 1 - 300/600 = 0.50 (50%)."
      },
      "bullets": [
        {
          "lead": "Gas Mixtures",
          "text": "C_v,mix = (n1*C_v1 + n2*C_v2) / (n1 + n2). Never average gamma directly!"
        },
        {
          "lead": "Physics vs Chemistry Sign",
          "text": "Physics: dQ = dU + W (W > 0 on expansion). Chemistry: dU = q + w (w < 0 on expansion)."
        },
        {
          "lead": "PV Graph Area",
          "text": "Clockwise closed loop = positive work (heat engine); anticlockwise = negative work (refrigerator)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which curve is steeper on a P-V diagram: adiabatic or isothermal?",
      "answer": "The adiabatic curve is steeper because its slope is -gamma*(P/V), which is gamma times the isothermal slope -P/V."
    },
    {
      "question": "Can a Carnot engine have 100% efficiency?",
      "answer": "No, 100% efficiency would require a sink at absolute zero (0 K), which is physically unattainable."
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
