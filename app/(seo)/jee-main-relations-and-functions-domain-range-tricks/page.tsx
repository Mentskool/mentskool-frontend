import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-relations-and-functions-domain-range-tricks",
  "breadcrumbLabel": "Functions Domain & Range Tricks",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Relations & Functions",
  "metaDescription": "Master JEE Main Functions (4–8 marks): domain intersection rules, range via quadratic/AM-GM/calculus, bijective checks, and functional equation substitutions.",
  "keywords": [
    "JEE Main functions domain range tricks",
    "one one onto bijection JEE",
    "functional equation shortcuts JEE Main",
    "even odd periodic functions JEE"
  ],
  "h1": "JEE Main Functions: Domain, Range & Functional Equation Tricks",
  "readTime": "3 min read",
  "quickSummary": "Functions is the gateway to the entire Calculus block (worth 35% of JEE Maths). In JEE Main, Functions itself contributes 1 to 2 questions testing Domain/Range bounds, One-One/Onto classification, and Functional Equations like f(x+y) = f(x)f(y).",
  "sections": [
    {
      "heading": "Domain Restrictions & Range Methods",
      "paragraphs": [
        "Always find the domain of EVERY piece separately and take their INTERSECTION—never simplify (x-1)/(x-1) before locking x ≠ 1!"
      ],
      "table": {
        "caption": "Standard Functional Equations & Instant Solutions",
        "headers": [
          "Functional Equation",
          "Continuous Solution Form",
          "Classic JEE Example"
        ],
        "rows": [
          [
            "f(x + y) = f(x) + f(y)",
            "f(x) = kx",
            "Linear through origin"
          ],
          [
            "f(x + y) = f(x) · f(y)",
            "f(x) = aˣ (or 0)",
            "Exponential growth/decay"
          ],
          [
            "f(xy) = f(x) + f(y)",
            "f(x) = k ln|x|",
            "Logarithmic rule"
          ],
          [
            "f(xy) = f(x) · f(y)",
            "f(x) = xⁿ",
            "Power law (e.g., f(x)f(1/x) = f(x)+f(1/x) ⇒ 1 ± xⁿ)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Limits, Continuity & Differentiability Checklist",
        "href": "/jee-main-limits-continuity-differentiability-checklist"
      }
    },
    {
      "heading": "Bijective (One-One + Onto) Quick Tests",
      "paragraphs": [
        "A continuous function is One-One (Injective) on an interval if and only if it is STRICTLY monotonic (f'(x) ≥ 0 or ≤ 0 throughout, never changing sign!)."
      ],
      "formulaBox": {
        "label": "Onto (Surjective) Check",
        "formula": "Function is Onto ⇔ Range of f = Codomain given in prompt",
        "example": "Always read the co-domain carefully! f(x) = x² from R → R is Into, whereas from R → [0, ∞) it is Onto!"
      },
      "bullets": [
        {
          "lead": "Greatest Integer [x] & {x}",
          "text": "[x] + [-x] = 0 if x ∈ Z, and -1 if x ∉ Z! Fractional part {x} has period 1 and range [0, 1)."
        },
        {
          "lead": "Number of Bijections",
          "text": "Between two finite sets of size n, total bijections = n!."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do you check if a differentiable function is One-One?",
      "answer": "Check if its derivative f'(x) ≥ 0 (or ≤ 0) everywhere on the domain without equality on any sub-interval."
    },
    {
      "question": "What is the solution to f(x)·f(1/x) = f(x) + f(1/x) for a polynomial f(x)?",
      "answer": "f(x) = 1 ± xⁿ."
    },
    {
      "question": "What is the domain of √(log_0.5(x))?",
      "answer": "Requires x > 0 AND log_0.5(x) ≥ 0 ⇒ 0 < x ≤ 1."
    },
    {
      "question": "What is the period of |sin x| + |cos x|?",
      "answer": "π / 2 (not π!)."
    },
    {
      "question": "Is every constant function periodic?",
      "answer": "Yes, a constant function is periodic, but it has NO fundamental period."
    },
    {
      "question": "How can Mentskool help me master JEE Calculus?",
      "answer": "Mentskool IITian mentors break down Functions, Graphs, and Calculus weekly in 1:1 sessions."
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
