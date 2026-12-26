import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-weak-in-all-three-subjects-where-to-start",
  "breadcrumbLabel": "All 3 Subjects Weak: Where to Start",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Weak in All Three Subjects? Exact Triage Plan",
  "metaDescription": "Scored under 70 percentile and feel weak in Physics, Chemistry, AND Maths? Stop panicking and follow this subject-by-subject rescue order.",
  "keywords": [
    "JEE dropper weak in all three subjects",
    "under 70 percentile JEE dropper plan",
    "where to start JEE from zero"
  ],
  "h1": "JEE Dropper Weak in All Three Subjects? Exact Triage Plan (Where to Start First)",
  "readTime": "3 min read",
  "quickSummary": "When Physics, Chemistry, and Maths all feel weak, trying to grind all three equally from tough coaching sheets will crush your confidence in two weeks. Rebuild Chemistry first for quick wins, Physics second, and selective high-ROI Maths third.",
  "sections": [
    {
      "heading": "1. The Exact Subject-Priority Rescue Order",
      "paragraphs": [
        "Chemistry gives the fastest score jump per hour studied—going from 15 to 65/100 in Chemistry takes 1/3rd the effort of going from 15 to 65 in Maths.",
        "Use Chemistry to build early mock momentum while steadily rebuilding Physics formulas and selective Maths chapters."
      ],
      "table": {
        "caption": "Subject Triage Strategy When Starting From Zero/Low Base",
        "headers": [
          "Priority",
          "Subject",
          "Target Score",
          "Core Chapters to Lock First"
        ],
        "rows": [
          [
            "1st (Fastest)",
            "Chemistry",
            "65–75 / 100",
            "Mole, Atomic, Chemical Bonding, GOC, Coordination, Biomolecules, NCERT"
          ],
          [
            "2nd (Predictable)",
            "Physics",
            "60–75 / 100",
            "Modern Physics, Current, Electrostatics, Thermo, Kinematics/NLM, Optics"
          ],
          [
            "3rd (Selective)",
            "Maths",
            "35–48 / 100",
            "Vectors, 3D, Matrices, Determinants, Quadratic, Sequences, Stats, Diff Eqns"
          ]
        ]
      },
      "mustRead": {
        "label": "6-Month Physics Turnaround Plan",
        "href": "/jee-dropper-physics-weak-6-month-turnaround-plan"
      }
    },
    {
      "heading": "2. How 65 + 65 + 40 = 170+ Marks (98+ Percentile)",
      "paragraphs": [
        "You do NOT need to become a Maths Olympiad wizard to hit 98+ percentile. Scoring 65 in Chemistry, 65 in Physics, and 40 in selective Maths equals 170/300—comfortably 97.5–98.8+ percentile in most shifts.",
        "Start with NCERT + one-shot/foundation lectures + solved examples, and avoid advanced Olympiad-level sheets until your base crosses 140/300."
      ],
      "formulaBox": {
        "label": "Balanced Rescue Target",
        "formula": "Chem (65) + Physics (65) + Selective Maths (40) = 170/300 (~98+ Percentile)",
        "example": "Dropping ego on tough Maths chapters lets you lock 130+ marks from Chemistry + Physics reliably."
      },
      "bullets": [
        {
          "lead": "Fix Basic Maths in Week 1",
          "text": "Logs, quadratic roots, trigonometry identities, and vectors must be rock-solid before Physics/Chemistry."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a 60-percentile student realistically reach 97–98 percentile in a drop year?",
      "answer": "Yes—if they drop ego-driven tough books, rebuild Chemistry + Physics foundations systematically, and solve 2019–2026 PYQs in 2 full passes."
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
