import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-respiration-in-plants-glycolysis-krebs-etc-chart",
  "breadcrumbLabel": "Respiration in Plants Chart",
  "examFocus": "NEET",
  "metaTitle": "NEET Respiration in Plants: Glycolysis, Krebs & ETC Chart",
  "metaDescription": "High-yield NEET chart for Glycolysis, Link Reaction, Krebs Cycle, ETS complexes, and exact ATP balance sheet per glucose.",
  "keywords": [
    "NEET respiration in plants",
    "glycolysis krebs cycle ATP",
    "ETS complexes NEET"
  ],
  "h1": "NEET Respiration in Plants: Glycolysis, Krebs & ETC Chart",
  "readTime": "3 min read",
  "quickSummary": "Lock every enzyme, substrate-level phosphorylation step, NADH/FADH2 count, and ETS complex (I to V) from NCERT Chapter 14 so you solve every ATP-counting and inhibitor question in under 25 seconds.",
  "sections": [
    {
      "heading": "1. Complete Pathway & Energy Balance Sheet (Per Glucose)",
      "paragraphs": [
        "Respiration in Plants is one of the highest-yield chapters in Class 11 Plant Physiology because NTA turns ATP accounting and enzyme locations into direct assertion-reason questions.",
        "Remember the exact NCERT count: 1 NADH = 3 ATP and 1 FADH2 = 2 ATP in classical NCERT textbook balance (38 ATP total), while noting 36 ATP if glycerol-3-phosphate shuttle operates."
      ],
      "table": {
        "headers": [
          "Stage & Location",
          "Substrate-Level ATP",
          "Reduced Coenzymes",
          "Total ATP (NCERT)"
        ],
        "rows": [
          [
            "Glycolysis (Cytoplasm)",
            "2 ATP net (4 formed, 2 used)",
            "2 NADH",
            "8 ATP (aerobic)"
          ],
          [
            "Link Reaction (Mitochondrial Matrix)",
            "0 ATP",
            "2 NADH",
            "6 ATP"
          ],
          [
            "Krebs Cycle x2 (Matrix)",
            "2 GTP (= 2 ATP)",
            "6 NADH + 2 FADH2",
            "24 ATP"
          ],
          [
            "Total Aerobic Respiration",
            "4 ATP net",
            "10 NADH + 2 FADH2",
            "38 ATP (classic NCERT)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ Marks Strategy",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. ETS Complexes & Terminal Electron Acceptor",
      "paragraphs": [
        "In the inner mitochondrial membrane, Complex I (NADH dehydrogenase), Complex II (Succinate dehydrogenase), Complex III (Cytochrome bc1), and Complex IV (Cytochrome c oxidase) transfer electrons to O2.",
        "Complex II is the only Krebs cycle enzyme embedded in the inner mitochondrial membrane; all other Krebs enzymes sit in the matrix."
      ],
      "formulaBox": {
        "label": "Net ATP Accounting Check",
        "formula": "Total ATP = Substrate ATP + (NADH x 3) + (FADH2 x 2)",
        "example": "For 1 Acetyl-CoA entering Krebs Cycle: 1 GTP + 3 NADH (9 ATP) + 1 FADH2 (2 ATP) = 12 ATP."
      },
      "bullets": [
        {
          "lead": "Glycolysis Key Enzymes",
          "text": "Hexokinase, Phosphofructokinase (pacemaker), and Pyruvate kinase catalyze the 3 irreversible steps."
        },
        {
          "lead": "Respiratory Quotient (RQ)",
          "text": "Carbohydrates = 1.0, Fats (tripalmitin) = 0.7, Proteins = 0.9, Organic acids > 1.0."
        },
        {
          "lead": "Mobile Carriers",
          "text": "Ubiquinone (UQ) and Cytochrome c (outer surface of inner membrane) are mobile electron carriers."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does NCERT take 38 ATP or 32 ATP for aerobic respiration?",
      "answer": "NCERT Class 11 explicitly mentions a net gain of 38 ATP molecules from one molecule of glucose under ideal conditions."
    },
    {
      "question": "Where does fermentation occur and how much ATP does it yield?",
      "answer": "Fermentation occurs in the cytoplasm under anaerobic conditions and yields only 2 ATP per glucose."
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
