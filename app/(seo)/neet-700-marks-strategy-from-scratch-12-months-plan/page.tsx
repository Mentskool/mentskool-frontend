import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-700-marks-strategy-from-scratch-12-months-plan",
  "breadcrumbLabel": "NEET 700+ 12-Month Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET 700+ Marks Strategy from Scratch",
  "metaDescription": "Complete 12-month NEET UG 700+ marks roadmap covering subject targets, NCERT mastery, PYQ cycles, and AIIMS mentor-backed mock testing.",
  "keywords": [
    "NEET 700 marks strategy",
    "12 month NEET plan",
    "how to score 700 in NEET"
  ],
  "h1": "NEET 700+ Marks Strategy from Scratch: 12-Month Blueprint (2027)",
  "readTime": "3 min read",
  "quickSummary": "Scoring 700+ out of 720 in NEET UG leaves room for at most 4–5 errors across 180 questions. This 12-month plan breaks your year into syllabus completion, multi-cycle NCERT revision, and full-mock accuracy tuning.",
  "sections": [
    {
      "heading": "1. Subject-Wise Score Target & 12-Month Phase Split",
      "paragraphs": [
        "To cross 700/720, you cannot rely on Biology alone—you need 350–360 in Biology, 175+ in Chemistry, and 170+ in Physics.",
        "Divide your 12 months into three crisp phases so syllabus finishes by January and February–April is dedicated purely to full-syllabus mocks and NCERT line-by-line polishing."
      ],
      "table": {
        "headers": [
          "Phase",
          "Months",
          "Primary Goal",
          "Target Output"
        ],
        "rows": [
          [
            "Phase 1: Foundation",
            "Months 1–5",
            "Finish Class 11 + early Class 12 NCERT & modules",
            "150 MCQs/day + Mistake Notebook"
          ],
          [
            "Phase 2: Acceleration",
            "Months 6–8",
            "Complete remaining Class 12 syllabus by Jan",
            "Full syllabus 1st pass + PYQs 2015–2026"
          ],
          [
            "Phase 3: Peak Revision",
            "Months 9–10",
            "3x NCERT Bio/Inorganic + Formula Sheet drills",
            "2 full mocks/week + error tagging"
          ],
          [
            "Phase 4: Exam Mastery",
            "Months 11–12",
            "180-min OMR simulation + 720-mark stamina",
            "3 mocks/week; target 680+ -> 700+"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ Marks Strategy (6-Month Plan)",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. Weekly Routine & Accuracy Guardrails for 700+",
      "paragraphs": [
        "Top 700+ scorers read Biology NCERT 8 to 10 times before exam day and never leave Physics formula derivations unchecked.",
        "Every Sunday mock must be followed by a 90-minute error audit separating silly OMR/calculation slips from conceptual gaps."
      ],
      "formulaBox": {
        "label": "700+ Subject Score Equation",
        "formula": "Biology (355) + Chemistry (175) + Physics (170) = 700 / 720",
        "example": "Target <= 3 negative marks total in Biology and <= 2 in Chemistry/Physics combined."
      },
      "bullets": [
        {
          "lead": "NCERT Is Non-Negotiable",
          "text": "95%+ of NEET Biology and Inorganic/Organic Chemistry comes directly from NCERT lines, diagrams, and tables."
        },
        {
          "lead": "Daily Physics Practice",
          "text": "Solve 45–60 timed Physics numericals daily without checking solutions prematurely."
        },
        {
          "lead": "Weekly Mentor Review",
          "text": "Review mock accuracy trends weekly with an AIIMS/top-GMC mentor on Mentskool."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a student score 700+ in NEET in 12 months from scratch?",
      "answer": "Yes, if you finish the syllabus by January, read NCERT Biology 8+ times, solve 10+ years of PYQs, and maintain strict weekly mock analysis."
    },
    {
      "question": "How many hours should I study daily for 700+ in NEET?",
      "answer": "9 to 11 focused hours of active problem-solving and NCERT recall (excluding passive scrolling) is sufficient."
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
