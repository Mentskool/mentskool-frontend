import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-mechanical-properties-of-fluids-numericals",
  "breadcrumbLabel": "Fluid Mechanics Numericals",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Mechanical Properties of Fluids: Formula & Traps",
  "metaDescription": "Master Bernoulli theorem, terminal velocity, capillary rise, excess pressure in bubbles, and Poiseuille law for NEET Physics.",
  "keywords": [
    "NEET fluids numericals",
    "terminal velocity capillary rise",
    "Bernoulli theorem NEET"
  ],
  "h1": "NEET Physics Mechanical Properties of Fluids: Formula & Traps",
  "readTime": "3 min read",
  "quickSummary": "Fluids numericals in NEET test proportionality ratios—especially terminal velocity vs radius squared, capillary rise vs radius, and excess pressure inside soap bubbles vs liquid drops.",
  "sections": [
    {
      "heading": "1. High-Frequency Fluids Formula Table",
      "paragraphs": [
        "Nearly 80% of NEET Fluids questions are ratio-based: 'If radius doubles, what happens to terminal velocity or capillary height?'",
        "Memorize the exact power of r in each equation so you solve ratio questions without plugging in messy constants."
      ],
      "table": {
        "headers": [
          "Concept",
          "Exact Formula",
          "Proportionality Shortcut"
        ],
        "rows": [
          [
            "Continuity Equation",
            "A1 * v1 = A2 * v2",
            "Volume flow rate Q = A*v constant"
          ],
          [
            "Bernoulli Theorem",
            "P + (1/2)rho*v^2 + rho*g*h = const",
            "Efflux speed v = sqrt(2gh)"
          ],
          [
            "Stokes Terminal Velocity",
            "v_t = 2 r^2 (rho - sigma) g / (9 eta)",
            "v_t proportional to r^2"
          ],
          [
            "Excess Pressure (Drop vs Bubble)",
            "Drop: 2T/R | Soap Bubble: 4T/R",
            "Bubble has 2 free surfaces -> 4T/R"
          ],
          [
            "Capillary Rise (Ascent)",
            "h = 2T cos(theta) / (rho * g * r)",
            "h * r = constant (Jurin's Law)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Attempt Strategy",
        "href": "/neet-physics-attempt-strategy-skip-or-guess"
      }
    },
    {
      "heading": "2. Coalescing Drops & Surface Energy Traps",
      "paragraphs": [
        "When n identical small drops of radius r coalesce into one big drop of radius R, volume is conserved so R = n^(1/3) * r, surface area decreases, and heat energy is released.",
        "In capillary tubes of insufficient length, water rises to the top and adjusts its meniscus radius of curvature (never overflows!)."
      ],
      "formulaBox": {
        "label": "Work Done in Blowing Soap Bubble",
        "formula": "W = T * Delta_A = T * 2 * (4 * pi * R^2) = 8 * pi * R^2 * T",
        "example": "For a liquid drop (1 surface), W = 4*pi*R^2*T; for a soap bubble (2 surfaces), W = 8*pi*R^2*T."
      },
      "bullets": [
        {
          "lead": "Reynold's Number",
          "text": "R_e < 1000 laminar flow; R_e > 2000 turbulent flow."
        },
        {
          "lead": "Contact Angle",
          "text": "Acute (< 90 deg) for water-glass (concave meniscus, rises); obtuse (> 90 deg) for mercury-glass (depresses)."
        },
        {
          "lead": "Viscosity vs Temp",
          "text": "Liquid viscosity decreases with temperature; gas viscosity increases with temperature."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why is excess pressure inside a soap bubble 4T/R instead of 2T/R?",
      "answer": "A soap bubble has two air-liquid interfaces (inner and outer surfaces), doubling the surface tension force."
    },
    {
      "question": "Does water overflow from a capillary tube of insufficient length?",
      "answer": "No. The liquid rises to the top edge and increases its meniscus radius of curvature until equilibrium is reached."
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
