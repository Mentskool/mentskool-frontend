import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-application-of-derivatives-maxima-minima-shortcut",
  "breadcrumbLabel": "AOD Maxima-Minima Shortcuts",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Application of Derivatives (AOD)",
  "metaDescription": "Master JEE Main AOD (8–12 marks): critical point traps, global vs local extrema, cubic root existence via f(α)f(β) < 0, and AM-GM geometry shortcuts.",
  "keywords": [
    "JEE Main AOD maxima minima shortcut",
    "monotonicity critical points JEE",
    "cubic roots condition f(alpha)f(beta)",
    "tangents normals AOD JEE"
  ],
  "h1": "JEE Main Application of Derivatives: Maxima, Minima & Root Shortcuts",
  "readTime": "4 min read",
  "quickSummary": "Application of Derivatives (AOD) consistently delivers 2 to 3 questions (8–12 marks) in JEE Main. Mastering derivative sign-charts, global closed-interval boundary checks, and cubic root-count conditions solves even 3-line optimization problems rapidly.",
  "sections": [
    {
      "heading": "Critical Points vs Stationary Points & Cubic Root Condition",
      "paragraphs": [
        "A Critical Point occurs where f'(x) = 0 OR f'(x) is UNDEFINED (corners/cusps like |x|)! Never check only f'(x) = 0 when searching for global maxima/minima."
      ],
      "table": {
        "caption": "AOD Optimization & Root-Count Cheat Sheet",
        "headers": [
          "Scenario",
          "Exact Mathematical Condition",
          "Key Trap"
        ],
        "rows": [
          [
            "Strictly Increasing on Interval",
            "f'(x) ≥ 0 (equality only at isolated points)",
            "f(x) = x³ is strictly increasing even though f'(0) = 0!"
          ],
          [
            "Global Max/Min on [a, b]",
            "Compare f(a), f(b), AND all critical points inside (a, b)",
            "Students often forget endpoints f(a) & f(b)!"
          ],
          [
            "Cubic ax³+bx²+cx+d=0 has 3 Distinct Real Roots",
            "Local Max & Min exist (α, β) AND f(α) · f(β) < 0",
            "If f(α)·f(β) > 0, cubic has ONLY 1 real root!"
          ],
          [
            "Sub-tangent / Angle of Intersection",
            "tanθ = |(m₁ - m₂) / (1 + m₁m₂)|",
            "Curves are orthogonal if m₁·m₂ = -1"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Definite Integration Properties List",
        "href": "/jee-main-definite-integration-properties-shortcut-list"
      }
    },
    {
      "heading": "Geometry Optimization Without Heavy Calculus",
      "paragraphs": [
        "In JEE Main problems like 'maximum area rectangle inscribed in a circle/ellipse', symmetry immediately tells you the optimal rectangle is a square (x/a = y/b = 1/√2 for ellipse)!"
      ],
      "formulaBox": {
        "label": "Second Derivative & Sign-Change Test",
        "formula": "If f'(c) = 0 and f''(c) < 0 ⇒ Local Max   |   f''(c) > 0 ⇒ Local Min",
        "example": "If f''(c) = 0, check higher derivatives: first non-zero derivative must be EVEN-ordered for an extremum; odd-ordered = Inflection Point!"
      },
      "bullets": [
        {
          "lead": "Point of Inflection",
          "text": "Where concavity changes sign (f'' changes from + to - or vice versa), e.g., x = 0 for x³."
        },
        {
          "lead": "Tangent & Normal Note",
          "text": "While standalone Tangent/Normal subsections were trimmed in JEE Main, slope & rate-of-change applications remain active."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a strictly increasing function have f'(x) = 0 at a point?",
      "answer": "Yes! For example, f(x) = x³ has f'(0) = 0 yet is strictly increasing across all real numbers."
    },
    {
      "question": "What is the condition for a cubic polynomial to have 3 distinct real roots?",
      "answer": "Its derivative must have two distinct real roots α, β such that f(α) · f(β) < 0."
    },
    {
      "question": "How do you find global maximum on a closed interval [a, b]?",
      "answer": "Evaluate f(x) at all critical points inside (a, b) AND at endpoints a and b, then pick the largest value."
    },
    {
      "question": "What happens if f'(c) = 0 and f''(c) = 0, but f'''(c) ≠ 0?",
      "answer": "x = c is a Point of Inflection (neither a local maximum nor local minimum)."
    },
    {
      "question": "What is the maximum area of a rectangle inscribed in an ellipse x²/a² + y²/b² = 1?",
      "answer": "2ab (achieved at θ = π/4)."
    },
    {
      "question": "How can Mentskool help with JEE Advanced/Main Calculus?",
      "answer": "Mentskool IITian mentors audit your Calculus mock errors weekly and teach fast graphical checks."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Main Maths Weightage 2027",
      "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027",
      "tag": "Maths"
    },
    {
      "label": "JEE Main Physics Weightage",
      "href": "/jee-main-physics-chapter-wise-weightage-last-3-years",
      "tag": "Physics"
    },
    {
      "label": "JEE Main Chemistry Weightage",
      "href": "/jee-main-chemistry-chapter-wise-weightage-analysis",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 IITian Call (₹0)",
      "href": "/book-call",
      "tag": "1:1 Call"
    }
  ],
  "officialResources": [
    {
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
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
