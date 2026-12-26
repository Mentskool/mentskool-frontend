import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-section-a-vs-section-b-strategy-analysis",
  "breadcrumbLabel": "NEET Section A vs Section B Evolution",
  "examFocus": "NEET",
  "metaTitle": "NEET Section A vs Section B Strategy",
  "metaDescription": "Why old Section A vs Section B advice no longer applies—and how to use a Two-Round Pass filter across all 180 compulsory NEET 2027 questions instead.",
  "keywords": [
    "NEET section A vs section B strategy",
    "NEET 2027 no section B strategy",
    "how to attempt 180 compulsory questions NEET"
  ],
  "h1": "NEET Section A vs Section B Strategy: How to Adapt to Compulsory 180 Qs (2027)",
  "readTime": "3 min read",
  "quickSummary": "If you solved 2021–2024 NEET PYQs or used older guidebooks, you saw 'Section A (35 Qs) + Section B (Attempt 10 of 15)'. With NTA removing Section B optionality and restoring 180 compulsory questions in 180 minutes, your question-selection strategy must evolve into a Two-Pass Triage.",
  "sections": [
    {
      "heading": "1. Old Section A/B Mindset vs Modern 2-Pass Compulsory Strategy",
      "paragraphs": [
        "In the Section B era, students waited for Q36–Q50 to cherry-pick easier options. Today, tough conceptual questions can sit anywhere from Q1 to Q45—and you have 20 fewer minutes!",
        "Instead of structural sections, create your OWN 'Mental Section A (Pass 1)' and 'Mental Section B (Pass 2)'."
      ],
      "table": {
        "headers": [
          "Pass",
          "Which Questions You Solve",
          "Time Cap Per Question",
          "Action on Tough Qs"
        ],
        "rows": [
          [
            "Pass 1 (Your Instant +4 Sweep)",
            "1-line Biology, direct Chem, 1-step Physics formulas",
            "30–55 seconds max",
            "Circle doubtful/lengthy Qs & keep moving!"
          ],
          [
            "Pass 2 (Focused Numerical Sweep)",
            "2-step Physics numericals, Physical Chem, tricky A-R",
            "60–110 seconds max",
            "Leave genuine blanks blank—protect +4s!"
          ],
          [
            "Final 10-Min OMR Audit",
            "Verify all bubbled rows & attempt 1–2 final 50-50s",
            "Last 10 minutes",
            "Zero wild blind guesses at 4:58 PM"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 2027 Exam Pattern & Marking",
        "href": "/neet-exam-pattern-2027-marking-scheme-changes"
      }
    },
    {
      "heading": "2. How to Practice Older 2021–2024 PYQ Papers Today",
      "paragraphs": [
        "When solving 2021–2024 past papers as timed mocks, don't give yourself 200 minutes! Keep a strict 180-minute clock and treat Q1–Q45 (or solve all 50 in 190 mins only for practice) so your pacing matches 2027.",
        "Remember: skipping 5 impossible Physics questions intentionally in Pass 1 is still a winning 660+ strategy!"
      ],
      "formulaBox": {
        "label": "Two-Pass Triage Rule",
        "formula": "Pass 1 Banks ~135–145 Sure +4s -> Pass 2 Targets Best 20 Remaining Qs -> Leave Traps Blank",
        "example": "Never let Q14 in Physics steal 4 minutes while Q38–Q45 contain 6 easy formula questions."
      },
      "bullets": [
        {
          "lead": "Mark Circle vs Star on Paper",
          "text": "Use 'O' for 'Solvable in Pass 2' and 'X' for 'Skip completely' so Pass 2 wastes zero scanning time."
        },
        {
          "lead": "Train 180-Min Stamina",
          "text": "Take every Sunday mock under strict 2:00–5:00 PM 180-minute timing."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How should I solve 2021–2024 NEET papers that had 200 questions?",
      "answer": "Use a 180-minute timer and practice strict Two-Pass question selection rather than taking 200 minutes, so your pacing aligns with NEET 2027's 180-minute format."
    },
    {
      "question": "Should I still skip questions if all 180 are compulsory?",
      "answer": "Yes—in Round 1, skip any question taking > 60–90 seconds so you reach all easy questions first, and leave genuinely unknown questions blank in Round 2 to avoid -1 penalties."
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
