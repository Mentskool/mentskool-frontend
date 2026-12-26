import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-ncert-line-questions-which-chapters-exact-lines",
  "breadcrumbLabel": "Exact-Line NCERT Chapters in NEET",
  "examFocus": "NEET",
  "metaTitle": "NEET Exact-Line NCERT Questions",
  "metaDescription": "Map the exact NEET Biology & Chemistry chapters where NTA lifts sentences verbatim from NCERT—plus hidden footnotes, scientist bios, and tables.",
  "keywords": [
    "NEET NCERT exact line questions",
    "most important NCERT biology chapters word for word",
    "hidden NCERT lines NEET"
  ],
  "h1": "NEET Exact-Line NCERT Questions: Which Chapters Get Tested Word-for-Word?",
  "readTime": "3 min read",
  "quickSummary": "Not every NCERT chapter is tested the same way: Genetics tests conceptual crosses, whereas chapters like Biological Classification, Plant Kingdom, Microbes, Biomolecules, and Ecology get tested word-for-word from exact NCERT sentences, numbers, and tables!",
  "sections": [
    {
      "heading": "1. Top Word-for-Word NCERT Chapters & Hidden Zones",
      "paragraphs": [
        "In these high-verbatim chapters, changing ONE adjective or swapping two fungal/algal examples breaks the statement—so reading summaries or coaching notes fails completely.",
        "Keep your pure NCERT textbook highlighted cleanly for these chapters."
      ],
      "table": {
        "headers": [
          "Chapter Group",
          "Verbatim Line Testing Intensity",
          "Hidden NCERT Zones NTA Lifts From"
        ],
        "rows": [
          [
            "Biological Classification, Plant & Animal Kingdom",
            "Extreme (95%+ word-for-word)",
            "Exact fungal/algal/phylum examples & exception sentences"
          ],
          [
            "Morphology & Anatomy of Flowering Plants",
            "Extreme",
            "Aestivation, placentation, vascular bundle & tissue examples"
          ],
          [
            "Biotechnology, Microbes & Human Health",
            "Very High",
            "Microbe-product match tables, restriction enzymes & drug names"
          ],
          [
            "Ecology (Organisms, Ecosystem, Biodiversity)",
            "Extreme",
            "Exact numbers (1.5 million species, Amazon 20% O2, 34 hotspots, Z=0.1–0.2)!"
          ],
          [
            "Inorganic & Biomolecules (Chemistry)",
            "Very High",
            "Table values, vitamin deficiencies, d-block/coordination colors & uses"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. Five Overlooked NCERT Pages That Give Free +16 Marks",
      "paragraphs": [
        "1) Chapter-opening Scientist Biography boxes (e.g., Katherine Esau, G.N. Ramachandran, Ernst Mayr, Herbert Boyer). 2) Italicized figure captions. 3) Chapter 'Summary' box at the end (often holds extra stats not in main text!). 4) NCERT Supplementary Material pages. 5) Exact bolded definitions."
      ],
      "formulaBox": {
        "label": "The Verbatim Audit Rule",
        "formula": "Never Replace Verbatim Chapters With Coaching Notes -> Read Pure NCERT 8–10x!",
        "example": "Spend 15 minutes every weekend scanning ONLY chapter summaries, scientist boxes, and ecology numbers."
      },
      "bullets": [
        {
          "lead": "Underline Exact Numbers",
          "text": "Circle every percentage, year, mmHg, and pH value inside Biology NCERT."
        },
        {
          "lead": "Keep Updated NCERT PDF",
          "text": "Verify rationalized 2026–2027 NCERT changes on ncert.nic.in."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which NEET Biology chapters are asked word-for-word from NCERT?",
      "answer": "Biological Classification, Plant & Animal Kingdom, Morphology/Anatomy, Microbes in Human Welfare, Biotechnology, Human Health & Disease, and all Ecology chapters are heavily tested verbatim from NCERT."
    },
    {
      "question": "Do NEET questions come from NCERT scientist biography pages and chapter summaries?",
      "answer": "Yes—NTA has repeatedly lifted facts from chapter-opening scientist pages, figure captions, and end-of-chapter NCERT summaries."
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
  ],
  "officialResources": [
    {
      "label": "NCERT Official Textbooks (Free Chapter-Wise PDFs)",
      "url": "https://ncert.nic.in/textbook.php",
      "note": "Download authentic Class 11 & 12 textbooks free from NCERT."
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
