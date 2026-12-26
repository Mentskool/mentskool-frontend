import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-physics-zero-to-120-marks-strategy",
  "breadcrumbLabel": "NEET Dropper Physics 0 to 120",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Physics Zero to 120+ Marks Strategy",
  "metaDescription": "Scared of NEET Physics? Go from under 40 marks to 120–140+ in 5 months using formula-cluster sequencing, solved examples, and NCERT/PYQ drills.",
  "keywords": [
    "NEET dropper physics 0 to 120",
    "how to score 120 in NEET physics",
    "weak physics NEET dropper strategy"
  ],
  "h1": "NEET Dropper Physics Zero to 120+ Marks Strategy: 5-Month High-ROI Plan",
  "readTime": "3 min read",
  "quickSummary": "You do NOT need JEE Advanced Physics to score 120–140/180 in NEET. Over 70% of NEET Physics questions are 1-to-2 step formula applications or direct NCERT graph/statement checks—master these 16 high-yield chapters first.",
  "sections": [
    {
      "heading": "1. The 5-Month 120+ Marks Physics Chapter Sequence",
      "paragraphs": [
        "Never start a NEET Physics rebuild with Rotational Motion! Lock Modern Physics, Current Electricity, Electrostatics, Optics, and Thermodynamics first because they are predictable and carry ~55% of the paper.",
        "For every chapter, learn the 15–20 core formulas, solve 30 solved examples, and complete 15 years of NEET PYQs."
      ],
      "table": {
        "caption": "5-Month NEET Physics Zero-to-120+ Roadmap",
        "headers": [
          "Month",
          "Chapters to Lock",
          "Target Marks Unlocked"
        ],
        "rows": [
          [
            "Month 1",
            "Basic Maths, Units & Dimensions, Kinematics, NLM, Work-Energy",
            "+24–28 marks + calculation confidence"
          ],
          [
            "Month 2",
            "Modern Physics, Semiconductors, Dual Nature, Atoms, Nuclei",
            "+28–32 marks (highest-ROI block)"
          ],
          [
            "Month 3",
            "Current Electricity, Electrostatics, Capacitors, Gravitation",
            "+28–32 marks"
          ],
          [
            "Month 4",
            "KTG, Thermodynamics, Heat Transfer, Ray & Wave Optics",
            "+24–28 marks"
          ],
          [
            "Month 5",
            "Magnetism, EMI, AC, EM Waves + Selective Rotation/SHM + PYQ Mix",
            "Crosses 120–140+/180 reliably"
          ]
        ]
      },
      "mustRead": {
        "label": "Rebuild NEET Biology Foundation",
        "href": "/neet-dropper-biology-weak-foundation-rebuild-plan"
      }
    },
    {
      "heading": "2. The 'Formula Sheet + 30 Solved Examples' Bridge",
      "paragraphs": [
        "Weak NEET Physics students fail because they watch a 4-hour lecture and immediately fail on Question 1 of a 150-MCQ coaching sheet.",
        "Bridge the gap by solving 25–30 solved examples first, then doing 100 standard NEET-level MCQs (not JEE Advanced traps)."
      ],
      "formulaBox": {
        "label": "NEET 120+ Physics Formula",
        "formula": "30 Clean Attempts x 4 Marks = 120 Marks (Zero Tough Rotation/Fluids Required!)",
        "example": "Modern Physics + Current + Optics + Thermo + Electrostatics alone yield 22–26 questions every NEET."
      },
      "bullets": [
        {
          "lead": "Read Physics NCERT Points to Ponder",
          "text": "NTA lifts 4–6 direct assertion/statement questions straight from NCERT Physics summary & Points to Ponder."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I score 630+ in NEET if I score 120 in Physics?",
      "answer": "Yes! 340 in Biology + 160 in Chemistry + 125 in Physics = 625, and 345 + 165 + 130 = 640."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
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
