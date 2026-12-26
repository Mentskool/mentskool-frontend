import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "competishun-vs-mohit-tyagi-for-jee-advanced-youtube",
  "breadcrumbLabel": "Competishun & Mohit Tyagi JEE Review",
  "examFocus": "JEE",
  "metaTitle": "Competishun (Mohit Tyagi Sir) for JEE Advanced",
  "metaDescription": "Honest 2027 review of Mohit Tyagi / Competishun (ABJ Sir, ALK Sir, NS Sir, MT Sir) free YouTube playlists vs paid Pratham/Prakhar/Praveen batches.",
  "keywords": [
    "Competishun Mohit Tyagi JEE review",
    "Mohit Tyagi YouTube JEE Advanced",
    "ABJ sir ALK sir NS sir review"
  ],
  "h1": "Competishun (Mohit Tyagi Sir) for JEE Advanced: YouTube vs Paid Batch Review",
  "readTime": "3 min read",
  "quickSummary": "Among serious JEE Advanced aspirants, the Mohit Tyagi YouTube channel (Competishun)—featuring MT Sir (Maths), ABJ Sir (Physics), ALK Sir (Physical/Inorganic), and NS Sir (Organic)—hosts arguably the most complete, zero-fluff, Kota-level free JEE Advanced lecture archive on the internet.",
  "sections": [
    {
      "heading": "Free YouTube Playlists vs Paid Competishun Batches",
      "paragraphs": [
        "Because the YouTube playlists have zero jokes, zero clickbait, and pure board-work rigor, they feel slower/drier at first—yet students who finish them build rock-solid JEE Advanced depth."
      ],
      "table": {
        "caption": "Mohit Tyagi Free YouTube vs Paid Competishun",
        "headers": [
          "Aspect",
          "Free Mohit Tyagi YouTube",
          "Paid Competishun (Praveen/Prakhar)"
        ],
        "rows": [
          [
            "Lecture Depth",
            "Full Kota-level JEE Advanced theory (100% free!)",
            "Same core faculty + updated structured planner"
          ],
          [
            "Practice & Doubts",
            "Must pair with your own sheets/PYQ books",
            "Includes Resonance-style DPPs/sheets + doubt support + tests"
          ],
          [
            "Cost",
            "Rs 0",
            "Moderate-high (affordable vs offline Kota)"
          ],
          [
            "Best Fit For",
            "Self-disciplined learners with coaching sheets/PYQs",
            "Droppers/Class 11–12 needing fixed schedule + DPPs"
          ]
        ]
      },
      "mustRead": {
        "label": "Best Physics Teachers on YouTube for JEE",
        "href": "/best-physics-teacher-on-youtube-for-jee-main-2027"
      }
    },
    {
      "heading": "Who Thrives With ABJ Sir / MT Sir / ALK Sir / NS Sir",
      "paragraphs": [
        "If you dislike loud entertainment and prefer calm, methodical derivation from basic to JEE Advanced level, Competishun's quartet is gold. Pair their YouTube lectures directly with HC Verma, NCERT, and 2015–2026 PYQs."
      ],
      "formulaBox": {
        "label": "No-Fluff Execution Rule",
        "formula": "Watch at 1.25x -> Pause & Solve Every Illustration -> Finish PYQs Immediately",
        "example": "Do NOT binge 5 hours passively—solve 40 problems after every 2 hours of Mohit Tyagi playlists."
      },
      "bullets": [
        {
          "lead": "ABJ Sir Physics Standout",
          "text": "Amit Bijarnia (ABJ Sir) explains Mechanics and Electrodynamics with extraordinary clarity."
        },
        {
          "lead": "Check Latest Syllabus",
          "text": "Skip deleted JEE Main-only subtopics if targeting Session 1 first."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are Mohit Tyagi YouTube playlists enough for JEE Advanced?",
      "answer": "Yes—their complete Physics (ABJ Sir), Maths (MT Sir), Physical/Inorganic (ALK Sir), and Organic (NS Sir) playlists cover full JEE Advanced theory; pair them with standard sheets/PYQs and an All-India test series."
    },
    {
      "question": "Why do some students find Mohit Tyagi lectures slow?",
      "answer": "They have zero classroom banter and teach rigorously from scratch to Advanced level—watching at 1.25x and pausing to solve examples makes them super efficient."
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
  ],
  "officialResources": [
    {
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
