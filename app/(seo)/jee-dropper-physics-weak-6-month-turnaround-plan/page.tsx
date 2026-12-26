import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-physics-weak-6-month-turnaround-plan",
  "breadcrumbLabel": "JEE Dropper Physics Turnaround",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Physics Weak? 6-Month Zero-to-Hero Turnaround",
  "metaDescription": "Struggling with JEE Physics in your drop year? Use this 6-month chapter sequence, formula-visualization method, and PYQ drill to hit 75–85+ marks.",
  "keywords": [
    "JEE dropper physics weak",
    "physics zero to hero in 6 months JEE",
    "how to improve JEE physics dropper"
  ],
  "h1": "JEE Dropper Physics Weak? 6-Month Zero-to-Hero Turnaround Plan (to 75+ Marks)",
  "readTime": "3 min read",
  "quickSummary": "You do not need to master Irodov to score 75–85/100 in JEE Main Physics. Recent NTA papers heavily reward formula clarity, free-body/circuit visualization, Modern Physics, and Electrostatics/Current Electricity.",
  "sections": [
    {
      "heading": "1. Optimal 6-Month Physics Rebuild Sequence",
      "paragraphs": [
        "Do not let Rotational Motion or Rigid Body Dynamics stall your Physics rebuild for 6 weeks! Lock high-scoring, independent Class 12 and Modern Physics chapters early alongside core Mechanics.",
        "For every chapter, watch concise concept lectures, solve 30 solved examples first, and then attack 2019–2026 JEE Main PYQs."
      ],
      "table": {
        "caption": "6-Month JEE Physics Turnaround Sequence",
        "headers": [
          "Month",
          "Chapters to Master",
          "Expected Marks Unlocked"
        ],
        "rows": [
          [
            "Month 1",
            "Vectors, Units/Errors, Kinematics, NLM, Work-Energy-Power",
            "+16–20 marks + Mechanics base"
          ],
          [
            "Month 2",
            "Gravitation, Electrostatics, Capacitors, Current Electricity",
            "+20–24 marks (high-frequency circuits)"
          ],
          [
            "Month 3",
            "Modern Physics, Dual Nature, Atoms/Nuclei, Semiconductors",
            "+16–20 marks (highest ROI block)"
          ],
          [
            "Month 4",
            "KTG, Thermodynamics, Heat Transfer, Fluid Mechanics",
            "+12–16 marks"
          ],
          [
            "Month 5",
            "Moving Charges, Magnetism, EMI, AC, EM Waves",
            "+16–20 marks"
          ],
          [
            "Month 6",
            "Ray & Wave Optics, SHM/Waves, Selective Rotation + Full PYQs",
            "Locks 75–85+ Physics score!"
          ]
        ]
      },
      "mustRead": {
        "label": "All 3 Subjects Weak? Where to Start",
        "href": "/jee-dropper-weak-in-all-three-subjects-where-to-start"
      }
    },
    {
      "heading": "2. Stop Skipping Solved Examples (The 30-Example Bridge)",
      "paragraphs": [
        "Weak Physics students jump straight from watching theory to unsolved Level-2 sheets, get stuck on Question 1, and lose confidence.",
        "Always read and re-solve 25–30 solved examples (HC Verma / coaching module) by covering the solution after reading the diagram setup."
      ],
      "formulaBox": {
        "label": "Physics Turnaround Loop",
        "formula": "Concept + Diagram Rules -> 25 Solved Examples -> 60 Official PYQs -> Formula Card",
        "example": "Modern Physics + Current Electricity + Thermodynamics + Electrostatics alone carry ~45–50% of JEE Main Physics marks."
      },
      "bullets": [
        {
          "lead": "Draw Every Setup",
          "text": "Never solve Kinematics, NLM, Optics, or Circuits in your head—sketch forces, rays, or loops first."
        },
        {
          "lead": "Master Dimensional Analysis",
          "text": "Checking units eliminates 1–2 wrong options instantly on unfamiliar Physics questions."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I skip Rotational Motion if my Physics is weak?",
      "answer": "Do not skip it completely—learn basic Moment of Inertia, Torque, and Angular Momentum conservation (70% of JEE Main Rotation questions come from these 3 subtopics)."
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
