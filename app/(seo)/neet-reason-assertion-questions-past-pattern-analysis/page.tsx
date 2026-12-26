import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-reason-assertion-questions-past-pattern-analysis",
  "breadcrumbLabel": "NEET Assertion-Reason Pattern Analysis",
  "examFocus": "NEET",
  "metaTitle": "NEET Assertion-Reason & Statement Questions",
  "metaDescription": "Analyze how NTA's Assertion-Reason & Statement I/II frequency surged post-2022—which chapters get hit most, common traps, and daily practice drills.",
  "keywords": [
    "NEET assertion reason pattern analysis",
    "statement 1 statement 2 NEET frequency",
    "how to master assertion reason NEET"
  ],
  "h1": "NEET Assertion-Reason & Statement Questions: Past Pattern Analysis (2022–2027)",
  "readTime": "3 min read",
  "quickSummary": "Since NTA re-introduced Assertion-Reason (A-R) and Statement I / Statement II formats in 2022, their count surged to 15–25+ questions per NEET paper across Biology, Chemistry, and Physics! Understanding which chapters attract A-R traps lets you target your preparation precisely.",
  "sections": [
    {
      "heading": "1. Where NTA Concentrated Assertion-Reason & Statement Questions",
      "paragraphs": [
        "Notice NTA's clear favorite pattern: any NCERT chapter containing 'cause-and-effect' explanations (e.g., Bohr effect, Counter-current mechanism, C4 Kranz anatomy, Lanthanoid contraction, Photoelectric graph slopes) turns straight into Assertion-Reason!",
        "Meanwhile, list-heavy NCERT paragraphs turn into Statement I / Statement II pairs."
      ],
      "table": {
        "headers": [
          "Subject",
          "Top A-R / Statement Hotspots",
          "Classic NTA Distractor Trick"
        ],
        "rows": [
          [
            "Biology",
            "Plant Physiology, Human Physiology, Molecular Basis, Genetics, Ecology",
            "Swapping 'only', 'always', 'higher', or inverting cause & effect"
          ],
          [
            "Chemistry",
            "Chemical Bonding, Coordination, d/f-Block, Electrochemistry, GOC, Biomolecules",
            "True NCERT facts from different paragraphs paired as false 'because'"
          ],
          [
            "Physics",
            "Dual Nature, Nuclei, Ray/Wave Optics, Semiconductors, Electrostatics, Thermo",
            "Confusing 'independent of intensity' vs 'independent of frequency'"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Assertion-Reason 4-Step Technique",
        "href": "/neet-assertion-reason-questions-solving-technique"
      }
    },
    {
      "heading": "2. How to Turn Every NCERT Page Into A-R Practice Automatically",
      "paragraphs": [
        "Whenever you read words like 'because', 'therefore', 'due to', 'hence', or 'consequently' inside NCERT, draw a box around that sentence—you are literally looking at a future NTA Assertion-Reason question!",
        "Practice 20 A-R and Statement questions daily using our 4-step independent-truth + 'because' rule."
      ],
      "formulaBox": {
        "label": "NCERT 'Because' Detector",
        "formula": "Spot 'due to / because / therefore' in NCERT -> Box Sentence -> Instant Future A-R Question!",
        "example": "Pay special attention to NCERT Physics 'Points to Ponder'—several Physics A-R stems come straight from there."
      },
      "bullets": [
        {
          "lead": "Never Bias A With R",
          "text": "Cover Reason completely while marking Assertion True/False, then cover Assertion while checking Reason."
        },
        {
          "lead": "Check Both Option Orders",
          "text": "Always read Option (1) through (4) carefully—NTA sometimes swaps which option is 'R is NOT correct explanation'!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why did Assertion-Reason questions become so important in NEET?",
      "answer": "Since 2022, NTA has steadily expanded Assertion-Reason and Statement I/II questions to test deep conceptual understanding of exact NCERT cause-and-effect rather than rote memory."
    },
    {
      "question": "Which NCERT sections are most tested in Physics Assertion-Reason?",
      "answer": "NCERT Physics Chapter Summaries, 'Points to Ponder', and conceptual chapters like Dual Nature, Semiconductors, Optics, and Electrostatics."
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
