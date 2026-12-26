import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-conic-sections-ellipse-hyperbola-shortcuts",
  "breadcrumbLabel": "Conic Sections Ellipse & Hyperbola Shortcuts",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Conic Sections",
  "metaDescription": "Master JEE Main Ellipse and Hyperbola in half the time. Memorize symmetry tricks, T = 0 / S₁ = T² tangent formulas, director circles, and focal chord shortcuts.",
  "keywords": [
    "JEE Main conic sections shortcuts",
    "ellipse and hyperbola formulas JEE",
    "tangent normal director circle tricks",
    "rectangular hyperbola xy = c² JEE",
    "coordinate geometry JEE Main"
  ],
  "h1": "JEE Main Conic Sections: Ellipse & Hyperbola Shortcuts",
  "readTime": "7 min read",
  "quickSummary": "Ellipse and Hyperbola look intimidating because students try memorizing 40 separate formulas. In reality, EVERY Hyperbola formula is obtained from the Ellipse formula simply by replacing b² with -b²! Master that single symmetry rule plus T = 0 and S₁ = T² to lock 8 to 12 marks in Coordinate Geometry.",
  "sections": [
    {
      "heading": "The b² → -b² Symmetry Rule Between Ellipse and Hyperbola",
      "paragraphs": [
        "The #1 reason students mix up Ellipse and Hyperbola formulas under exam pressure is treating them as two unrelated chapters.",
        "Because x²/a² + y²/b² = 1 turns into x²/a² - y²/b² = 1 when you replace b² with -b², almost every tangent, normal, eccentricity, and director circle formula transforms automatically!"
      ],
      "table": {
        "caption": "Ellipse vs Hyperbola Unified Formula Map (Replace b² → -b²)",
        "headers": [
          "Property (a > b for Ellipse)",
          "Ellipse (x²/a² + y²/b² = 1)",
          "Hyperbola (x²/a² - y²/b² = 1)"
        ],
        "rows": [
          [
            "Eccentricity (e)",
            "e² = 1 - b²/a²  (e < 1)",
            "e² = 1 + b²/a²  (e > 1)"
          ],
          [
            "Latus Rectum Length",
            "2b² / a",
            "2b² / a (magnitude)"
          ],
          [
            "Foci & Directrices",
            "(±ae, 0) & x = ±a/e",
            "(±ae, 0) & x = ±a/e"
          ],
          [
            "Slope-Form Tangent",
            "y = mx ± √(a²m² + b²)",
            "y = mx ± √(a²m² - b²)"
          ],
          [
            "Director Circle (⊥ Tangents)",
            "x² + y² = a² + b²",
            "x² + y² = a² - b² (valid if a > b)"
          ],
          [
            "Parametric Point",
            "(a cosθ, b sinθ)",
            "(a secθ, b tanθ)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Maths Chapter-Wise Weightage (2025–2027)",
        "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027"
      }
    },
    {
      "heading": "The Universal T = 0, S₁ = 0, and S₁ = T² Toolkit",
      "paragraphs": [
        "You never need to memorize separate point-tangent, chord-of-contact, or chord-with-given-midpoint formulas for Circle, Parabola, Ellipse, and Hyperbola. The exact same three symbolic operators work on EVERY degree-2 conic S = 0."
      ],
      "formulaBox": {
        "label": "T = 0 Replacement Rule",
        "formula": "x² → xx₁  |  y² → yy₁  |  2x → (x + x₁)  |  2y → (y + y₁)  |  2xy → (xy₁ + yx₁)",
        "example": "Tangent to x²/9 + y²/4 = 1 at (x₁, y₁) is immediately xx₁/9 + yy₁/4 = 1. Chord with midpoint (x₁, y₁) is T = S₁!"
      },
      "bullets": [
        {
          "lead": "T = 0",
          "text": "Gives Tangent at (x₁, y₁) on curve, OR Chord of Contact from external point (x₁, y₁)."
        },
        {
          "lead": "T = S₁",
          "text": "Gives the unique Chord whose midpoint is (x₁, y₁)."
        },
        {
          "lead": "S·S₁ = T²",
          "text": "Gives the Pair of Tangents drawn from an external point (x₁, y₁) to the conic."
        }
      ]
    },
    {
      "heading": "Slope-Form Tangent & Common Tangent Shortcuts",
      "paragraphs": [
        "Roughly 50% of JEE Main Conic Section questions ask for a common tangent between two curves (e.g., a circle and a parabola, or a parabola and an ellipse).",
        "Always write the tangent to one curve in slope form y = mx + c(m), then plug that c(m) into the second curve's tangency condition! Never solve messy two-variable point-of-contact systems."
      ],
      "table": {
        "caption": "Slope-Form Tangent Condition (y = mx + c)",
        "headers": [
          "Conic Equation",
          "Exact Tangency Condition for c"
        ],
        "rows": [
          [
            "Circle: x² + y² = r²",
            "c = ±r √(1 + m²)"
          ],
          [
            "Parabola: y² = 4ax",
            "c = a / m  (m ≠ 0)"
          ],
          [
            "Parabola: x² = 4ay",
            "c = -am²"
          ],
          [
            "Ellipse: x²/a² + y²/b² = 1",
            "c = ±√(a²m² + b²)"
          ],
          [
            "Hyperbola: x²/a² - y²/b² = 1",
            "c = ±√(a²m² - b²)"
          ]
        ]
      }
    },
    {
      "heading": "Reflection Property & Focal Distance Shortcuts",
      "paragraphs": [
        "Whenever a JEE Main problem mentions an incoming ray from one focus reflecting off an ellipse or hyperbola, remember the optical reflection law: any ray from Focus S₁ reflects off the ellipse and passes straight through Focus S₂!",
        "Furthermore, focal distances save huge algebra: for any point P(x₁, y₁) on ellipse x²/a² + y²/b² = 1 (a > b), PS₁ = a - e x₁ and PS₂ = a + e x₁, so PS₁ + PS₂ = 2a."
      ],
      "formulaBox": {
        "label": "Conjugate Hyperbola Eccentricity Link",
        "formula": "1 / e₁² + 1 / e₂² = 1",
        "example": "If a hyperbola has eccentricity e₁ = 2, its conjugate hyperbola immediately has 1/4 + 1/e₂² = 1 → e₂ = 2/√3 in 5 seconds."
      }
    },
    {
      "heading": "Rectangular Hyperbola (xy = c²) Special Shortcuts",
      "paragraphs": [
        "A Rectangular Hyperbola has equal semi-axes (a = b), giving fixed eccentricity e = √2. When rotated by 45°, its equation becomes xy = c² (where c² = a²/2).",
        "Use parametric point (ct, c/t) to keep calculations fraction-free."
      ],
      "bullets": [
        {
          "lead": "Orthocenter Property",
          "text": "If a triangle inscribed in xy = c² has all three vertices on the hyperbola, its Orthocenter ALSO lies on xy = c²!"
        },
        {
          "lead": "Tangent Area Property",
          "text": "Any tangent to xy = c² forms a triangle with the coordinate axes of constant area = 2c²."
        }
      ],
      "mustRead": {
        "label": "JEE Main 3D Geometry: Solved in 90 Seconds",
        "href": "/jee-main-3d-geometry-direction-cosines-shortcuts"
      }
    },
    {
      "heading": "Common Conic Section Traps in JEE Main",
      "paragraphs": [
        "Always check whether the major axis of an ellipse is horizontal (a > b) or vertical (b > a) before computing eccentricity or latus rectum! Swapping a and b is the single most common -1 error in Coordinate Geometry.",
        "Need a structured Coordinate Geometry formula sheet and weekly mock audits? Book a free 1:1 strategy call on Mentskool."
      ],
      "table": {
        "caption": "Top 4 Conic Traps & Quick Fixes",
        "headers": [
          "Trap",
          "What Goes Wrong",
          "Quick Guard"
        ],
        "rows": [
          [
            "Vertical Ellipse (b > a)",
            "Uses e² = 1 - b²/a² giving negative e²",
            "Always put (smaller² / larger²) inside 1 - (...)"
          ],
          [
            "Auxiliary Circle Radius",
            "Uses semi-minor axis b",
            "Auxiliary circle ALWAYS uses semi-major axis a: x²+y² = a²"
          ],
          [
            "Director Circle of Hyperbola",
            "Assumes it always exists",
            "Real director circle exists ONLY when a > b"
          ],
          [
            "Chord of Contact vs Midpoint",
            "Swaps T = 0 and T = S₁",
            "Contact = T = 0; Midpoint = T = S₁"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "How many questions come from Conic Sections in JEE Main?",
      "answer": "Parabola, Ellipse, and Hyperbola together typically contribute 2 to 3 questions (8–12 marks) in every JEE Main shift."
    },
    {
      "question": "How do I convert Ellipse formulas to Hyperbola formulas?",
      "answer": "Replace b² with -b² in standard Ellipse equations, eccentricity, slope tangents, and director circle formulas."
    },
    {
      "question": "What is the eccentricity of a Rectangular Hyperbola?",
      "answer": "A Rectangular Hyperbola (a = b) always has eccentricity e = √2."
    },
    {
      "question": "What is the Director Circle of an Ellipse?",
      "answer": "It is the locus of points from which two perpendicular tangents can be drawn to the ellipse: x² + y² = a² + b²."
    },
    {
      "question": "What is the T = S₁ formula used for?",
      "answer": "T = S₁ gives the equation of the chord of any degree-2 conic whose midpoint is (x₁, y₁)."
    },
    {
      "question": "What is the relation between eccentricities of a hyperbola and its conjugate?",
      "answer": "1/e₁² + 1/e₂² = 1."
    },
    {
      "question": "What is the area of the triangle formed by a tangent to xy = c² and the coordinate axes?",
      "answer": "The area is always constant and equal to 2c²."
    },
    {
      "question": "What is the sum of focal distances for any point on an ellipse?",
      "answer": "For any point P on an ellipse, PS₁ + PS₂ = 2a (length of the major axis)."
    },
    {
      "question": "Does a Hyperbola always have a real Director Circle?",
      "answer": "No! For x²/a² - y²/b² = 1, the director circle x² + y² = a² - b² is real only when a > b."
    },
    {
      "question": "How can Mentskool help me master JEE Coordinate Geometry?",
      "answer": "Mentskool IITian mentors review your rough calculations 1-on-1 every week and help you eliminate formula mix-ups."
    }
  ],
  "relatedGuides": [
    {
      "label": "3D Geometry 90-Second Shortcuts",
      "href": "/jee-main-3d-geometry-direction-cosines-shortcuts",
      "tag": "Geometry"
    },
    {
      "label": "Vector Cross Product Applications",
      "href": "/jee-main-vector-algebra-cross-product-applications",
      "tag": "Vectors"
    },
    {
      "label": "JEE Main Maths Weightage 2027",
      "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027",
      "tag": "Weightage"
    },
    {
      "label": "Book Free 1:1 Strategy Call (₹0)",
      "href": "/free-mentorship-session",
      "tag": "Free"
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
