import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "is-coaching-material-sufficient-without-reference-books",
  "breadcrumbLabel": "Are Coaching Modules Enough for JEE?",
  "examFocus": "JEE",
  "metaTitle": "Is Coaching Material Sufficient Without Reference Books for",
  "metaDescription": "Stop buying 12 reference books when you already have Allen/Resonance/FIITJEE/PW modules! Honest analysis of when coaching sheets + PYQs are 100% enough.",
  "keywords": [
    "is coaching material sufficient for JEE",
    "Allen modules enough for IIT JEE",
    "coaching sheets vs reference books JEE"
  ],
  "h1": "Is Coaching Material Sufficient Without Reference Books for JEE? (2027 Truth)",
  "readTime": "3 min read",
  "quickSummary": "Most students at Allen, Resonance, FIITJEE, or PW buy HC Verma, Cengage, Irodov, MS Chauhan, and N. Avasthi in Month 1—and finish NONE of them because coaching modules already pack 300+ curated questions per chapter! Here is the honest truth from Top-500 IIT rankers.",
  "sections": [
    {
      "heading": "What Top Coaching Modules Already Include (And What They Lack)",
      "paragraphs": [
        "Good coaching modules (Allen/Resonance/FIITJEE/Competishun) are literally compiled BY senior IITians who already cherry-picked the best problems from HC Verma, Irodov, Cengage, and MS Chauhan!"
      ],
      "table": {
        "caption": "Coaching Modules vs Extra Reference Books",
        "headers": [
          "Resource Area",
          "Coaching Modules + DPPs",
          "When You Actually Need Extra Books"
        ],
        "rows": [
          [
            "Physics",
            "Ex 1–4 already include HCV & selected Irodov Qs",
            "Optionally add HC Verma Objective I/II if basics feel shaky"
          ],
          [
            "Physical & Inorganic Chem",
            "Covers numericals + basic trends",
            "MUST add pure NCERT for Inorganic + 2019–2026 NTA PYQs"
          ],
          [
            "Organic Chemistry",
            "Covers mechanism DPPs + conversions",
            "MUST add NCERT + optional MS Chauhan L1 if targeting Top 2k Adv"
          ],
          [
            "Mathematics",
            "Ex 1–4 covers full JEE Main & Adv variety",
            "Only add Blackbook/Cengage illustrations for weak units AFTER finishing sheets!"
          ]
        ]
      },
      "mustRead": {
        "label": "How Many Books Per Subject for JEE?",
        "href": "/how-many-books-to-follow-per-subject-for-jee"
      }
    },
    {
      "heading": "The 'Finish 100% Twice' Rule That Beats Book Hoarders",
      "paragraphs": [
        "A student who finishes 100% of Allen/Resonance Exercise 1–3 + NCERT + 2019–2026 PYQs TWICE will crush a student who touches 20% of five reference books."
      ],
      "formulaBox": {
        "label": "Module Sufficiency Formula",
        "formula": "Coaching Sheets (100% Solved) + Pure NCERT (Chem/Phy) + 2019–2026 PYQs = Top 1,000 AIR Capable",
        "example": "Never open an extra reference book until your module exercises AND PYQs for that chapter are 100% done."
      },
      "bullets": [
        {
          "lead": "Don't Skip Exercise 1",
          "text": "Exercise 1 builds speed and accuracy; jumping straight to tough Exercise 3 ruins confidence."
        },
        {
          "lead": "Keep NCERT Mandatory",
          "text": "Even the best coaching module does NOT replace reading Chemistry NCERT line by line."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are Allen or Resonance coaching modules enough for Top 1,000 AIR in JEE Advanced?",
      "answer": "Yes—if you complete all exercises (including Exercise 2/3/Advanced sections), read Chemistry NCERT thoroughly, and solve 15+ years of JEE Advanced PYQs."
    },
    {
      "question": "What is the one thing coaching modules cannot replace?",
      "answer": "Reading NCERT Chemistry line-by-line (for Inorganic/Organic facts) and solving official recent 2019–2026 NTA JEE Main PYQs under timed conditions."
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
