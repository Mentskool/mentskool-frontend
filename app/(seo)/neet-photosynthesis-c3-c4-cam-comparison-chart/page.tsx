import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-photosynthesis-c3-c4-cam-comparison-chart",
  "breadcrumbLabel": "C3 vs C4 vs CAM Pathways",
  "examFocus": "NEET",
  "metaTitle": "NEET Photosynthesis: C3 vs C4 vs CAM Comparison Chart",
  "metaDescription": "Complete NEET Biology guide comparing C3, C4, and CAM pathways, Kranz anatomy, RuBisCO vs PEPcase, ATP/NADPH cost, and NCERT traps.",
  "keywords": [
    "NEET photosynthesis C3 C4 CAM",
    "Kranz anatomy NEET",
    "RuBisCO vs PEPcase"
  ],
  "h1": "NEET Photosynthesis: C3 vs C4 vs CAM Comparison Chart (2027)",
  "readTime": "3 min read",
  "quickSummary": "Master the exact NCERT table differences between C3, C4, and CAM plants—primary CO2 acceptors, first stable products, Kranz anatomy, photorespiration loss, and ATP requirements—so you never drop +4 marks in Plant Physiology.",
  "sections": [
    {
      "heading": "1. Master Comparison Table: C3 vs C4 vs CAM Plants",
      "paragraphs": [
        "In NEET UG Biology, Photosynthesis in Higher Plants consistently yields 2 to 3 direct NCERT questions, and over half of them test the contrast between C3 (Calvin cycle) and C4 (Hatch and Slack) pathways.",
        "Examiners love swapping the primary CO2 acceptor (RuBP vs PEP), the enzyme location (mesophyll vs bundle sheath), and the ATP cost per glucose molecule."
      ],
      "table": {
        "headers": [
          "Parameter",
          "C3 Plants",
          "C4 Plants (Kranz Anatomy)",
          "CAM Plants"
        ],
        "rows": [
          [
            "Primary CO2 Acceptor",
            "5C RuBP",
            "3C PEP (in mesophyll)",
            "3C PEP (at night)"
          ],
          [
            "First Stable Product",
            "3C 3-PGA (2 molecules)",
            "4C OAA (Oxaloacetic acid)",
            "4C OAA -> Malic acid"
          ],
          [
            "Carboxylating Enzyme",
            "RuBisCO only",
            "PEPcase (mesophyll) + RuBisCO (bundle sheath)",
            "PEPcase (night) + RuBisCO (day)"
          ],
          [
            "Photorespiration",
            "High at high temp/O2",
            "Negligible / Absent",
            "Minimal (stomata closed in day)"
          ],
          [
            "ATP + NADPH per Glucose",
            "18 ATP + 12 NADPH",
            "30 ATP + 12 NADPH",
            "30+ ATP + 12 NADPH"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. How to Memorize ATP Cost & Photorespiration Traps",
      "paragraphs": [
        "For every 1 CO2 fixed in the Calvin cycle, 3 ATP and 2 NADPH are consumed. Therefore, 6 turns (1 glucose) require 18 ATP and 12 NADPH in C3 plants, whereas C4 plants spend 2 extra ATP per CO2 in PEP regeneration, totaling 30 ATP.",
        "Remember that bundle sheath cells have thick walls impervious to gaseous exchange, no intercellular spaces, and large agranal chloroplasts."
      ],
      "formulaBox": {
        "label": "ATP & NADPH Accounting Formula (1 Glucose)",
        "formula": "C3: 6 CO2 -> 18 ATP + 12 NADPH | C4: 6 CO2 -> 30 ATP + 12 NADPH",
        "example": "Question: How many ATP and NADPH are needed to fix 3 CO2 in maize (C4)? Answer: 3 x 5 = 15 ATP and 3 x 2 = 6 NADPH."
      },
      "bullets": [
        {
          "lead": "Kranz Anatomy Trap",
          "text": "PEPcase is exclusively in mesophyll cells; RuBisCO is exclusively in bundle sheath cells in C4 leaves."
        },
        {
          "lead": "Light Reaction Split",
          "text": "Non-cyclic photophosphorylation produces both ATP and NADPH + H+, while cyclic yields only ATP."
        },
        {
          "lead": "Examples to Lock",
          "text": "C3: Wheat, Rice, Tomato, Bell pepper. C4: Maize, Sorghum, Sugarcane."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why does C4 pathway require 30 ATP instead of 18 ATP?",
      "answer": "C4 plants spend 2 extra ATP per CO2 fixed to regenerate PEP from pyruvate in mesophyll cells, adding 12 ATP per glucose."
    },
    {
      "question": "Are CAM plants part of NCERT Class 11?",
      "answer": "CAM is mentioned briefly in reference books; focus 95% of your memorization on the C3 vs C4 NCERT comparison table."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET 650+ Marks Strategy",
      "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
    },
    {
      "label": "NCERT Line-by-Line Habit",
      "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
    },
    {
      "label": "Book Free 1:1 Mentor Call",
      "href": "/book-call"
    },
    {
      "label": "Join NEET Mentor Cohort",
      "href": "/mentors"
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
