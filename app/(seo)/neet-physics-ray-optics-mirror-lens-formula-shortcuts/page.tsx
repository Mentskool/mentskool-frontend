import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-ray-optics-mirror-lens-formula-shortcuts",
  "breadcrumbLabel": "NEET Ray Optics Shortcuts",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Ray Optics: Mirror & Lens Formula Shortcuts",
  "metaDescription": "Master NEET Ray Optics with clean New Cartesian sign convention rules, lens maker formula, prism minimum deviation, and optical instruments.",
  "keywords": [
    "NEET ray optics shortcuts",
    "mirror lens formula NEET",
    "prism formula NEET"
  ],
  "h1": "NEET Physics Ray Optics: Mirror & Lens Formula Shortcuts",
  "readTime": "3 min read",
  "quickSummary": "Ray Optics carries 2 to 3 questions every NEET exam. Eliminate sign-convention errors forever using one unified New Cartesian rule, magnification shortcuts, and silvered-lens formulas.",
  "sections": [
    {
      "heading": "1. Unified Sign Convention & Core Formula Sheet",
      "paragraphs": [
        "Most NEET aspirants lose marks in Ray Optics not because they forget the formula, but because they flip the sign of u, v, or f.",
        "Always take the direction of incident light as positive (+). For any real object placed in front of a mirror or lens, u is negative (-)."
      ],
      "table": {
        "headers": [
          "Concept",
          "Exact Formula",
          "Key Sign / Condition Rule"
        ],
        "rows": [
          [
            "Mirror Formula",
            "1/v + 1/u = 1/f",
            "f is (-) concave, (+) convex"
          ],
          [
            "Mirror Magnification",
            "m = -v/u = f / (f - u)",
            "m < 0 inverted real; m > 0 erect virtual"
          ],
          [
            "Thin Lens Formula",
            "1/v - 1/u = 1/f",
            "f is (+) convex, (-) concave"
          ],
          [
            "Lens Maker Formula",
            "1/f = (n2/n1 - 1)(1/R1 - 1/R2)",
            "If dipped in denser liquid, focal sign flips"
          ],
          [
            "Prism Minimum Deviation",
            "n = sin((A + Dm)/2) / sin(A/2)",
            "At Dm: i = e and r1 = r2 = A/2"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Attempt Strategy",
        "href": "/neet-physics-attempt-strategy-skip-or-guess"
      }
    },
    {
      "heading": "2. Silvered Lens & Power Combination Shortcuts",
      "paragraphs": [
        "When one surface of a lens is silvered, treat it as an equivalent mirror whose total power is P_eq = 2*P_lens + P_mirror.",
        "Remember that mirror focal length f = R/2 is independent of the surrounding medium, whereas lens focal length changes when immersed in water."
      ],
      "formulaBox": {
        "label": "Equivalent Mirror Power of Silvered Lens",
        "formula": "P_eq = 2*P_L + P_M = -1/f_eq",
        "example": "If an equiconvex lens (f_L = 20 cm) is silvered on one face (R = 20 cm -> f_M = -10 cm): 1/f_eq = 2/20 + 1/10 = 1/5 -> Concave mirror of f = 5 cm."
      },
      "bullets": [
        {
          "lead": "Cutting a Lens",
          "text": "Vertical cut halves power (f doubles); horizontal cut keeps focal length unchanged but reduces brightness."
        },
        {
          "lead": "Total Internal Reflection",
          "text": "Occurs only from denser to rarer medium when angle of incidence i > critical angle C (sin C = 1/n)."
        },
        {
          "lead": "Compound Microscope",
          "text": "M = (L/f_o)(1 + D/f_e) for near point; f_o < f_e unlike astronomical telescope where f_o >> f_e."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does the focal length of a concave mirror change in water?",
      "answer": "No. Reflection does not depend on refractive index, so mirror focal length stays R/2 in any medium."
    },
    {
      "question": "What happens to a convex lens immersed in a liquid of higher refractive index?",
      "answer": "Its focal length becomes negative and it behaves like a diverging (concave) lens."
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
