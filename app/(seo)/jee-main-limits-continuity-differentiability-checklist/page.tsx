import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-limits-continuity-differentiability-checklist",
  "breadcrumbLabel": "LCD Conceptual Checklist",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Limits, Continuity & Differentiability (LCD)",
  "metaDescription": "Master JEE Main LCD (8–12 marks): 1^∞ exponential limits, Taylor expansions, Modulus/GIF non-differentiable corners, and Rolle's/LMVT theorems.",
  "keywords": [
    "JEE Main limits continuity differentiability checklist",
    "1 power infinity limit formula JEE",
    "non differentiable points modulus GIF",
    "Taylor series expansion limits JEE"
  ],
  "h1": "JEE Main Limits, Continuity & Differentiability: Master Checklist",
  "readTime": "3 min read",
  "quickSummary": "Limits, Continuity, and Differentiability (LCD) reliably delivers 2 to 3 questions (8–12 marks) in every JEE Main shift. Avoid overusing L'Hôpital's rule on ugly products—Taylor series expansions and the 1^∞ exponential shortcut solve them in 30 seconds with zero errors.",
  "sections": [
    {
      "heading": "The 1^∞ Limit Shortcut & Top 6 Taylor Expansions",
      "paragraphs": [
        "Whenever a limit takes the indeterminate form 1^∞ as x → a, never apply logarithms slowly—use the direct exponential formula."
      ],
      "table": {
        "caption": "Essential Taylor Series Expansions (x → 0) for 20-Second Limits",
        "headers": [
          "Function",
          "Expansion up to x³",
          "When to Use"
        ],
        "rows": [
          [
            "sin x",
            "x - x³/6 + ...",
            "Canceling linear x terms in numerator"
          ],
          [
            "cos x",
            "1 - x²/2 + x⁴/24 - ...",
            "1 - cos x ≈ x²/2"
          ],
          [
            "tan x",
            "x + x³/3 + ...",
            "tan x - sin x ≈ x³/2 (huge time saver!)"
          ],
          [
            "eˣ",
            "1 + x + x²/2 + x³/6 + ...",
            "Exponential cancellations"
          ],
          [
            "ln(1 + x)",
            "x - x²/2 + x³/3 - ...",
            "Logarithmic products"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Application of Derivatives Shortcuts",
        "href": "/jee-main-application-of-derivatives-maxima-minima-shortcut"
      }
    },
    {
      "heading": "Modulus & Greatest Integer Non-Differentiability Shortcut",
      "paragraphs": [
        "To count non-differentiable points of f(x) = |g(x)| + |h(x)|, check ONLY the points where the expression inside ANY modulus equals ZERO (provided the slope doesn't vanish at that root, e.g., |(x-1)²| IS differentiable at x = 1!)."
      ],
      "formulaBox": {
        "label": "1^∞ Exponential Limit Formula",
        "formula": "lim (x→a) [f(x)]^g(x) = e^[ lim (x→a) g(x)·(f(x) - 1) ]",
        "example": "For lim (x→0) (cos x)^(1/x²), compute e^[ lim (cos x - 1)/x² ] = e^(-1/2) in 10 seconds!"
      },
      "bullets": [
        {
          "lead": "Continuity Trap",
          "text": "f(x) + g(x) CAN be continuous even if BOTH f and g are discontinuous (e.g., {x} + {-x})!"
        },
        {
          "lead": "Rolle's & LMVT",
          "text": "Rolle's requires continuity on [a,b], differentiability on (a,b), and f(a)=f(b) ⇒ at least one c where f'(c)=0."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When is L'Hôpital's Rule valid?",
      "answer": "Strictly for 0/0 and ∞/∞ indeterminate forms where numerator and denominator are differentiable near the limit point."
    },
    {
      "question": "Is |x - 2|³ differentiable at x = 2?",
      "answer": "Yes! Because its power is > 1, both LHD and RHD at x = 2 equal 0."
    },
    {
      "question": "What is the limit of (tan x - sin x) / x³ as x → 0?",
      "answer": "½ (using tan x = x + x³/3 and sin x = x - x³/6)."
    },
    {
      "question": "Where is [x] (Greatest Integer Function) discontinuous?",
      "answer": "At every integer x ∈ Z."
    },
    {
      "question": "If f(x) is differentiable at x = a, must it be continuous at x = a?",
      "answer": "Yes, differentiability always implies continuity (converse is false)."
    },
    {
      "question": "How can Mentskool help boost my JEE Calculus score?",
      "answer": "Mentskool IITian mentors audit your Calculus mock errors weekly and drill Taylor & corner-point shortcuts 1-on-1."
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
