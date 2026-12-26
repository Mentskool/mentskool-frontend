import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-maths-weak-foundation-rebuilding-plan",
  "breadcrumbLabel": "JEE Dropper Maths Rebuild",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Maths Weak? Foundation Rebuilding Plan From",
  "metaDescription": "Scoring under 20 in JEE Maths? Rebuild your Maths foundation from Quadratic, Log, and Vectors/3D to hit 50–65+ percentile-boosting marks.",
  "keywords": [
    "JEE dropper maths weak",
    "rebuild JEE maths from scratch",
    "how to score 50 in JEE maths"
  ],
  "h1": "JEE Dropper Maths Weak? Foundation Rebuilding Plan From Scratch (to 55+ Marks)",
  "readTime": "3 min read",
  "quickSummary": "In recent tough JEE Main sessions, scoring 45–60/100 in Maths puts you in the 98.5–99.5+ Maths percentile bracket! You don't need 100/100—you need rock-solid command over the 12 most predictable chapters.",
  "sections": [
    {
      "heading": "1. The 12-Chapter High-ROI Maths Rebuild Order",
      "paragraphs": [
        "First fix your 'Basic Maths' toolkit (inequalities, modulus, logarithms, basic trigonometry) in Week 1—because 60% of Calculus and Algebra errors happen there.",
        "Then prioritize Vectors & 3D, Matrices & Determinants, Sequences & Series, and Differential Equations before getting lost in Indefinite Integration."
      ],
      "table": {
        "caption": "High-ROI Maths Sequence for Weak Droppers",
        "headers": [
          "Phase",
          "Chapters to Lock",
          "Why Prioritize These"
        ],
        "rows": [
          [
            "Weeks 1–3",
            "Basic Maths, Quadratic, Sequences & Series, Binomial",
            "Fixes algebraic manipulation & unlocks 12–16 marks"
          ],
          [
            "Weeks 4–7",
            "Matrices, Determinants, Vectors, 3D Geometry, Statistics",
            "Formula-driven; 16–20 guaranteed marks every shift"
          ],
          [
            "Weeks 8–12",
            "Functions, Limits, Continuity, AOD, Differential Equations",
            "Predictable calculus questions (12–16 marks)"
          ],
          [
            "Weeks 13–18",
            "Straight Lines, Circles, Definite Integration, P&C/Probability",
            "Adds final +12–16 marks for 55+ total"
          ]
        ]
      },
      "mustRead": {
        "label": "Organic Chemistry Restart Plan",
        "href": "/jee-dropper-organic-chemistry-restart-from-basics"
      }
    },
    {
      "heading": "2. How to Practice Maths Without Getting Stuck for 20 Minutes",
      "paragraphs": [
        "Give any practice problem 4 minutes max. If you make zero progress, check ONLY the first line of the solution, close it, and finish the rest yourself.",
        "Focus 80% of your Maths practice on 2020–2026 JEE Main PYQs so your brain adapts to NTA's exact algebraic length."
      ],
      "formulaBox": {
        "label": "Maths Percentile Reality",
        "formula": "14 Clean Attempts (56 Marks) in Tough JEE Main Maths = 99+ Subject Percentile!",
        "example": "Vectors + 3D + Matrices + Determinants + Sequences + Differential Eqns alone give ~8–10 questions per shift."
      },
      "bullets": [
        {
          "lead": "Never Read Maths Solutions Like a Novel",
          "text": "Always write every algebraic step with pen and paper to build calculation stamina."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is a good Maths score in JEE Main for 99 overall percentile?",
      "answer": "In recent JEE Main papers, 48–60 marks out of 100 in Maths (12–15 clean questions) paired with strong Physics and Chemistry comfortably delivers 99+ overall percentile."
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
