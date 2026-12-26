import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-definite-integration-properties-shortcut-list",
  "breadcrumbLabel": "Definite Integration Properties",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Definite Integration",
  "metaDescription": "Master all 7 Definite Integration properties for JEE Main (8–12 marks): King's rule, Queen's rule, Even/Odd symmetry, Walli's formula, and Leibniz differentiation.",
  "keywords": [
    "JEE Main definite integration properties",
    "Kings rule definite integration JEE",
    "Wallis formula JEE Main",
    "Leibniz rule definite integral JEE"
  ],
  "h1": "JEE Main Definite Integration: Complete Properties & Shortcut List",
  "readTime": "4 min read",
  "quickSummary": "Definite Integration is one of the highest-yielding Calculus chapters in JEE Main (2–3 questions = 8–12 marks). Over 80% of JEE Main definite integrals are engineered NOT to be integrated by brute force—they collapse in 3 lines using King's Rule, Even/Odd symmetry, or Leibniz's Rule.",
  "sections": [
    {
      "heading": "The 6 Must-Know Definite Integration Properties",
      "paragraphs": [
        "Always inspect the limits [a, b] and [-a, a] BEFORE touching substitution or integration by parts!"
      ],
      "table": {
        "caption": "Definite Integration Properties Master List",
        "headers": [
          "Property Name",
          "Exact Formula",
          "When to Apply"
        ],
        "rows": [
          [
            "King's Property",
            "∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b - x) dx",
            "Whenever numerator + f(a+b-x) simplifies to a constant!"
          ],
          [
            "Queen's Property",
            "∫₀²ᵃ f(x) dx = 2 ∫₀ᵃ f(x) dx if f(2a-x) = f(x); 0 if -f(x)",
            "Limits [0, π] or [0, 2π] with trig powers"
          ],
          [
            "Even / Odd Symmetry",
            "∫₋ₐᵃ f(x) dx = 2 ∫₀ᵃ f(x) dx (Even) or 0 (Odd)",
            "Symmetric limits [-a, a] — split into Even + Odd parts!"
          ],
          [
            "Periodic Property",
            "∫₀ⁿᵀ f(x) dx = n ∫₀ᵀ f(x) dx",
            "Fractional part {x} or |sin x| over [0, 100π]"
          ],
          [
            "Walli's Formula (0 to π/2)",
            "∫₀^(π/2) sinⁿx cosᵐx dx = [(n-1)(n-3)...(m-1)(m-3)...] / [(n+m)(n+m-2)...] × K",
            "K = π/2 ONLY if BOTH n & m are even; else K = 1!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Area Under Curves Common Graph Shapes",
        "href": "/jee-main-area-under-curves-common-graph-shapes"
      }
    },
    {
      "heading": "Limit of a Sum (Riemann Integration) & Leibniz Rule",
      "paragraphs": [
        "Convert ∑ (1/n) f(r/n) directly into ∫ f(x) dx by replacing (1/n) → dx and (r/n) → x, with lower limit = lim(r_min/n) and upper limit = lim(r_max/n)."
      ],
      "formulaBox": {
        "label": "King's Rule + Original Sum",
        "formula": "2I = ∫ₐᵇ [f(x) + f(a + b - x)] dx",
        "example": "For ∫₁² √x / (√x + √(3-x)) dx, adding I + I gives 2I = ∫₁² 1 dx = 1 ⇒ I = ½ in 10 seconds!"
      },
      "bullets": [
        {
          "lead": "Break at Discontinuity",
          "text": "Always split integrals containing [x], |x|, or sgn(x) at every integer/sign-change point inside [a, b]."
        },
        {
          "lead": "Inequality Bounds",
          "text": "If m ≤ f(x) ≤ M on [a, b], then m(b - a) ≤ ∫ₐᵇ f(x) dx ≤ M(b - a)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When do you multiply by π/2 in Walli's formula?",
      "answer": "Multiply by π/2 ONLY when BOTH powers n and m of sinⁿx cosᵐx over [0, π/2] are even integers (including 0); otherwise multiply by 1."
    },
    {
      "question": "What is the fastest way to evaluate ∫₋₁¹ (x³ + cos x) dx?",
      "answer": "Split into odd (x³ → 0) and even (cos x → 2 ∫₀¹ cos x dx = 2 sin 1)."
    },
    {
      "question": "What is King's property in Definite Integration?",
      "answer": "∫ₐᵇ f(x) dx = ∫ₐᵇ f(a + b - x) dx."
    },
    {
      "question": "How do you convert a Riemann sum ∑ f(r/n)/n into a definite integral?",
      "answer": "Replace r/n with x, 1/n with dx, and set limits to lim(r_start/n) and lim(r_end/n)."
    },
    {
      "question": "How do you integrate |x - 2| from 0 to 5?",
      "answer": "Split at x = 2: ∫₀² (2 - x) dx + ∫₂⁵ (x - 2) dx = 2 + 4.5 = 6.5 (or just sum two triangles!)."
    },
    {
      "question": "How can Mentskool help improve my JEE Calculus speed?",
      "answer": "Mentskool IITian mentors teach pattern recognition across 2020–2026 PYQs in weekly 1:1 sessions."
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
