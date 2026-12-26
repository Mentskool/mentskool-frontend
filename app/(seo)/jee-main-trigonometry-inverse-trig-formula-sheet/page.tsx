import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-trigonometry-inverse-trig-formula-sheet",
  "breadcrumbLabel": "Trigonometry & ITF Formula Sheet",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Trigonometry & Inverse Trig Formula Sheet",
  "metaDescription": "Complete JEE Main Trigonometry & Inverse Trigonometry (ITF) formula sheet. Master principal value branches, sin⁻¹(sin x) graphs, and tan⁻¹ telescoping series.",
  "keywords": [
    "JEE Main trigonometry inverse trig formula sheet",
    "principal value branch ITF JEE",
    "sin inverse sin x graph JEE",
    "tan inverse telescoping series"
  ],
  "h1": "JEE Main Trigonometry & Inverse Trig: Complete Formula Sheet & Traps",
  "readTime": "3 min read",
  "quickSummary": "Trigonometry and Inverse Trigonometric Functions (ITF) power half of Calculus, Coordinate Geometry, and Complex Numbers—while contributing 1 to 2 direct questions in JEE Main. Almost every mistake in ITF comes from ignoring principal-value domain bounds.",
  "sections": [
    {
      "heading": "ITF Principal Value Ranges & Sawtooth Graph Rules",
      "paragraphs": [
        "Never write sin⁻¹(sin x) = x blindly! That holds ONLY when x lies inside [-π/2, π/2]. For x outside that interval, shift using the periodic sawtooth graph."
      ],
      "table": {
        "caption": "Inverse Trig Principal Branches & Key Domain Bounds",
        "headers": [
          "Function",
          "Domain",
          "Principal Range",
          "Odd/Even Reflection"
        ],
        "rows": [
          [
            "sin⁻¹(x)",
            "[-1, 1]",
            "[-π/2, π/2]",
            "sin⁻¹(-x) = -sin⁻¹(x)"
          ],
          [
            "cos⁻¹(x)",
            "[-1, 1]",
            "[0, π]",
            "cos⁻¹(-x) = π - cos⁻¹(x)"
          ],
          [
            "tan⁻¹(x)",
            "(-∞, ∞)",
            "(-π/2, π/2)",
            "tan⁻¹(-x) = -tan⁻¹(x)"
          ],
          [
            "cot⁻¹(x)",
            "(-∞, ∞)",
            "(0, π)",
            "cot⁻¹(-x) = π - cot⁻¹(x)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Maths Chapter-Wise Weightage (2025–2027)",
        "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027"
      }
    },
    {
      "heading": "Complementary Identities & tan⁻¹(x) + tan⁻¹(y) Condition Trap",
      "paragraphs": [
        "Students always remember tan⁻¹(x) + tan⁻¹(y) = tan⁻¹((x+y)/(1-xy)) — and forget that when x > 0, y > 0 and xy > 1, you MUST add π!"
      ],
      "formulaBox": {
        "label": "Master tan⁻¹ Addition Formula",
        "formula": "tan⁻¹x + tan⁻¹y = tan⁻¹((x+y)/(1-xy)) if xy < 1   |   + π if x>0, y>0, xy > 1",
        "example": "tan⁻¹(2) + tan⁻¹(3) = π + tan⁻¹((2+3)/(1-6)) = π + tan⁻¹(-1) = 3π/4 (NOT -π/4!)."
      },
      "bullets": [
        {
          "lead": "Trig Product Series",
          "text": "cosθ · cos(2θ) · cos(4θ)...cos(2ⁿ⁻¹θ) = sin(2ⁿθ) / (2ⁿ sinθ)."
        },
        {
          "lead": "60° Triple Product",
          "text": "sinθ · sin(60°-θ) · sin(60°+θ) = ¼ sin(3θ); cos version = ¼ cos(3θ); tan version = tan(3θ)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the value of sin⁻¹(sin 5)?",
      "answer": "Since 5 radians lies near 2π (6.28), shift by subtracting 2π: sin⁻¹(sin(5 - 2π)) = 5 - 2π."
    },
    {
      "question": "Why is tan⁻¹(2) + tan⁻¹(3) equal to 3π/4 instead of -π/4?",
      "answer": "Because x > 0, y > 0, and xy = 6 > 1, forcing a +π branch correction."
    },
    {
      "question": "What is sin⁻¹(x) + cos⁻¹(x) for x in [-1, 1]?",
      "answer": "Always π / 2."
    },
    {
      "question": "What is the range of a cosθ + b sinθ?",
      "answer": "[-√(a² + b²), +√(a² + b²)]."
    },
    {
      "question": "How many solutions does sin x = x / 10 have?",
      "answer": "Draw y = sin x and y = x/10; intersections occur up to |x| ≤ 10 (~3.18π), giving 7 total real solutions."
    },
    {
      "question": "How can Mentskool help improve my JEE Maths speed?",
      "answer": "Mentskool IITian mentors audit your mock rough sheets weekly and help lock core trig & calculus identities."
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
