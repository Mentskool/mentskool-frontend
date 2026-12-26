import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-paper-2-drawing-test-preparation-tips",
  "breadcrumbLabel": "JEE Paper 2 Drawing Test Tips",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Paper 2 Drawing Test Preparation Tips",
  "metaDescription": "Score 80+/100 in JEE Main B.Arch Drawing Test: 1-point & 2-point perspective, human figure proportions, 2D color compositions, and 60-minute time split.",
  "keywords": [
    "JEE Main Paper 2 drawing test tips",
    "B.Arch drawing test preparation",
    "perspective drawing JEE Main Paper 2"
  ],
  "h1": "JEE Main Paper 2 Drawing Test Preparation Tips: Perspective, Shading & 2D/3D",
  "readTime": "3 min read",
  "quickSummary": "The Drawing Test (100 marks) in JEE Main Paper 2A consists of just 2 questions—yet poor time management or messy smudges cost students 35+ marks! Mastering 1-point/2-point perspective, clean light-shadow hatching, and balanced 2D compositions turns Drawing into an easy 80+/100 anchor.",
  "sections": [
    {
      "heading": "Two Standard Question Types & 60-Minute Time Split",
      "paragraphs": [
        "Because CBT Maths + Aptitude take ~120 minutes, protect a full 60 minutes for your 2 Drawing questions—spending 30 minutes cleanly per sheet."
      ],
      "table": {
        "caption": "Paper 2A Drawing Test Breakdown & Scoring Focus",
        "headers": [
          "Question Type",
          "Time Budget",
          "What Evaluators Grade Strictly"
        ],
        "rows": [
          [
            "Q1: Memory / Perspective Scene (50 Marks)",
            "30 – 35 mins",
            "Accurate 1-pt or 2-pt horizon/vanishing points, human scale, neat pencil shading"
          ],
          [
            "Q2: 2D/3D Abstract Composition OR Portrait/Object (50 Marks)",
            "25 – 30 mins",
            "Clean geometry balance, color harmony (dry pencils/pastels), crisp edges"
          ],
          [
            "Essential Kit to Carry",
            "Check Admit Card",
            "HB, 2B, 4B, 6B pencils, good eraser, sharpener, dry color pencils (NO watercolors/wet ink!)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main B.Arch & B.Plan Complete Guide",
        "href": "/jee-main-b-arch-b-planning-preparation-separate-guide"
      }
    },
    {
      "heading": "Four Simple Techniques That Instantly Impress Evaluators",
      "paragraphs": [
        "1) Always draw a light Horizon Line (HL) and Vanishing Points (VP) first with HB pencil so buildings, benches, and humans align realistically. 2) Add cast shadows on ONE consistent light side. 3) Keep a clean scrap paper under your palm so graphite never smudges!"
      ],
      "formulaBox": {
        "label": "Clean-Sheet Golden Rule",
        "formula": "Scrap Paper Under Palm + Consistent Light Source + Human Scale = Instant +20 Marks",
        "example": "Finish lines cleanly in the final 5 minutes with a dark 4B/6B pencil for crisp contrast."
      },
      "bullets": [
        {
          "lead": "Avoid Wet Colors",
          "text": "Watercolors or sketch pens bleed through paper and take too long to dry—stick to dry color pencils."
        },
        {
          "lead": "Practice 10 Daily Scenes",
          "text": "Drill railway station, library, park, rainy street, and market scenes in 30-min sprints."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I use watercolors in the JEE Main Paper 2 Drawing Test?",
      "answer": "No—carry dry drawing tools like graphite pencils (HB/2B/4B/6B) and dry color pencils/crayons; wet colors and geometry scales are typically restricted (verify your 2027 admit card instructions)."
    },
    {
      "question": "How long should I spend on the Drawing section in JEE Main Paper 2?",
      "answer": "Aim to finish Maths + Aptitude in ~2 hours so you have a full 55–60 minutes for the two Drawing questions."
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
