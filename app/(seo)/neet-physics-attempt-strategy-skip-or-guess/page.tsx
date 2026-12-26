import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-attempt-strategy-skip-or-guess",
  "breadcrumbLabel": "NEET Physics Attempt Strategy",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Attempt Strategy: When to Solve, Skip, or Guess",
  "metaDescription": "Maximize your NEET Physics score with the 3-tier question filter, dimensional-analysis sanity checks, and strict guess-prevention rules.",
  "keywords": [
    "NEET physics attempt strategy",
    "how to attempt NEET physics",
    "skip or guess NEET physics"
  ],
  "h1": "NEET Physics Attempt Strategy: When to Solve, Skip, or Guess",
  "readTime": "3 min read",
  "quickSummary": "NEET Physics rewards smart selection far more than brute speed. A student who skips 5 brutal numericals and solves 38 clean questions with 95% accuracy beats someone rushing all 45 and bleeding -12 in negatives.",
  "sections": [
    {
      "heading": "1. Three-Tier Physics Selection Filter",
      "paragraphs": [
        "Scan Physics in two passes: Pass 1 banks every 1-line theory, graph, and single-formula numerical (~25–28 questions in 35 minutes); Pass 2 tackles medium-length 2-step problems.",
        "Never blindly guess numerical values in Physics—NTA examiners specifically put common sign-error and unit-conversion traps (cm vs m, g vs kg) in the other 3 options!"
      ],
      "table": {
        "headers": [
          "Question Tier",
          "Time Budget",
          "Example Topics",
          "Action"
        ],
        "rows": [
          [
            "Tier 1: Instant (+4)",
            "30–60 sec",
            "Dual Nature, Nuclei, Logic Gates, Graphs, Units",
            "Solve & bubble in Pass 1"
          ],
          [
            "Tier 2: Standard (+4)",
            "60–110 sec",
            "Current circuits, Ray Optics, Electrostatics, Thermo",
            "Solve carefully in Pass 2"
          ],
          [
            "Tier 3: Heavy/Trap",
            "> 2.5 mins",
            "Multi-body Rotation, messy Capacitor networks",
            "Skip in Pass 1; attempt only if buffer remains"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Time Management (180 Mins)",
        "href": "/neet-time-management-180-questions-in-200-minutes"
      }
    },
    {
      "heading": "2. Unit & Limiting-Case Sanity Checks",
      "paragraphs": [
        "Before bubbling any symbolic-formula option, test a quick extreme case (e.g., set theta = 0 or m1 = m2) or check dimensional consistency—this catches 70% of sign flips in 10 seconds.",
        "Always underline unit prefixes (mA, uC, cm, km/h) before plugging numbers into your rough column."
      ],
      "formulaBox": {
        "label": "Physics Net Score Reality",
        "formula": "38 Correct + 2 Wrong + 5 Skipped = 150 / 180 (Zero Panic)",
        "example": "45 rushed attempts with 10 traps = 140/180—skipping smartly actually scores higher!"
      },
      "bullets": [
        {
          "lead": "Zero Blind Numerical Guessing",
          "text": "Distractor options in Physics are engineered from common student mistakes—never guess blindly."
        },
        {
          "lead": "Neat Rough Work",
          "text": "Number your rough calculations cleanly so you can spot arithmetic slips in Pass 2."
        },
        {
          "lead": "Dimension Elimination",
          "text": "Use [M L T] checks to eliminate 2 wrong symbolic options in 15 seconds."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many Physics questions should I aim to attempt for 650+ in NEET?",
      "answer": "Attempting 38 to 42 Physics questions with 90%+ accuracy yields 145–160 marks, which pairs with 340+ Biology and 160+ Chemistry for 650+."
    },
    {
      "question": "Should I guess in NEET Physics if I can't solve a numerical?",
      "answer": "Never guess blindly on Physics numericals because NTA options specifically include common formula and unit-conversion error values."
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
