import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-area-under-curves-common-graph-shapes",
  "breadcrumbLabel": "Area Under Curves Visual Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Area Under Curves",
  "metaDescription": "Solve JEE Main Area Under Curves questions in 30 seconds without integrating! Master the 16ab/3, 8a²/(3m³), and ⅔(base×height) parabola shortcuts.",
  "keywords": [
    "JEE Main area under curves shortcuts",
    "area between two parabolas 16ab/3",
    "area parabola and line 8a2/3m3",
    "area under curves graph shapes JEE"
  ],
  "h1": "JEE Main Area Under Curves: Common Graph Shapes & 30-Second Shortcuts",
  "readTime": "4 min read",
  "quickSummary": "Area Under Curves delivers 1 guaranteed question (+4 marks) in almost every JEE Main shift. Over 70% of those questions involve intersections of two parabolas, a parabola and a line, or modulus diamonds—all of which have exact 5-second geometric formulas!",
  "sections": [
    {
      "heading": "The 4 Golden Area Shortcuts (Zero Integration Needed)",
      "paragraphs": [
        "Draw a quick 10-second sketch first so you know which curve is on top and whether to integrate along dx or dy."
      ],
      "table": {
        "caption": "Standard JEE Area Shortcuts (Verify & Lock)",
        "headers": [
          "Curves Bounded",
          "Exact Area Formula",
          "Example"
        ],
        "rows": [
          [
            "Two Parabolas: y² = 4ax & x² = 4by",
            "16 a b / 3",
            "y² = 4x & x² = 4y (a=1, b=1) → Area = 16/3!"
          ],
          [
            "Parabola y² = 4ax & Line y = mx",
            "8 a² / (3 m³)",
            "y² = 4x & y = x (a=1, m=1) → Area = 8/3!"
          ],
          [
            "Parabola Segment Cut by Any Chord",
            "(2/3) × Base × Height (Archimedes)",
            "Bounded by y = x² and y = 4 → (2/3) × 4 × 4 = 32/3!"
          ],
          [
            "Modulus Diamond: |x|/a + |y|/b = 1",
            "2 a b",
            "|x| + |y| = 3 (a=3, b=3) → Area = 18!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Definite Integration Properties List",
        "href": "/jee-main-definite-integration-properties-shortcut-list"
      }
    },
    {
      "heading": "When to Integrate Along y-Axis (dy) Instead of x-Axis (dx)",
      "paragraphs": [
        "Whenever a region is bounded on the left and right by smooth functions of y (like x = y² and x = y + 2), integrating ∫ (x_right - x_left) dy takes 1 step instead of splitting into 2 x-integrals!"
      ],
      "formulaBox": {
        "label": "Ellipse & Circle Area Ratio",
        "formula": "Area of Ellipse x²/a² + y²/b² = 1 is π a b",
        "example": "Area of one quadrant is (πab)/4; area bounded by chord joining (a,0) and (0,b) is (π - 2)ab / 4."
      },
      "bullets": [
        {
          "lead": "Absolute Area Rule",
          "text": "If a curve crosses the x-axis, ALWAYS take ∫ |y| dx (split at x-intercepts); area is never negative!"
        },
        {
          "lead": "Symmetry Multiplier",
          "text": "Use even/odd or 4-quadrant symmetry (like |x| + |y| = 1 or x²/a² + y²/b² = 1) to integrate 1 quadrant and multiply by 4."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the area bounded between y² = 4ax and x² = 4by?",
      "answer": "16ab / 3."
    },
    {
      "question": "What is the area bounded by y² = 4ax and the line y = mx?",
      "answer": "8a² / (3m³)."
    },
    {
      "question": "What is the area enclosed by |x| + |y| = k?",
      "answer": "It forms a square/diamond of area 2k²."
    },
    {
      "question": "When should I integrate with respect to y (dy)?",
      "answer": "When the left and right boundaries are single functions of y (such as x = y² and x = 2 - y), avoiding splitting the integral."
    },
    {
      "question": "How do you find the area enclosed by max(|x|, |y|) = k?",
      "answer": "It forms an axis-aligned square from -k to +k of side 2k, giving area 4k²."
    },
    {
      "question": "How can Mentskool help improve my JEE Maths score?",
      "answer": "Mentskool IITian mentors review your mock rough sheets weekly and teach visual geometry shortcuts."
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
