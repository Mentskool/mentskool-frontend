import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-biology-should-i-attempt-all-questions-or-skip",
  "breadcrumbLabel": "NEET Biology Attempt vs Skip",
  "examFocus": "NEET",
  "metaTitle": "NEET Biology: Should I Attempt All 90 Questions or Skip Tough",
  "metaDescription": "Data-backed expected-value math for NEET Biology: when to attempt, when to eliminate 2 options, and when to leave blank.",
  "keywords": [
    "NEET biology attempt all questions",
    "negative marking biology NEET",
    "when to skip in NEET biology"
  ],
  "h1": "NEET Biology: Should I Attempt All 90 Questions or Skip Tough Ones?",
  "readTime": "3 min read",
  "quickSummary": "Many students blindly attempt all 90 Biology questions thinking 'Biology is supposed to be 360/360', and lose 18–25 marks in negative marking. Use this simple probability rule to decide when to bubble vs skip.",
  "sections": [
    {
      "heading": "1. Expected Value Math: 50-50 Guess vs Blind Guess",
      "paragraphs": [
        "In NEET's +4 / -1 scheme, guessing blindly among 4 options gives an expected value of +0.25 theoretically, which drops negative under exam-trap distractors.",
        "However, once you confidently eliminate TWO options (50-50 choice), expected value jumps to +1.5 per question!"
      ],
      "table": {
        "headers": [
          "Confidence Level",
          "Options Eliminated",
          "Expected Marks / Q",
          "Exact Action"
        ],
        "rows": [
          [
            "100% / 85% Sure",
            "3 options ruled out",
            "+3.25 to +4.0",
            "Attempt immediately"
          ],
          [
            "Genuine 50-50",
            "2 options 100% ruled out",
            "+1.50 (Positive EV)",
            "Attempt after 2nd careful NCERT recall"
          ],
          [
            "3 Options Left",
            "Only 1 option ruled out",
            "+0.67 (High trap risk)",
            "Skip unless 1 option is clearly weakest"
          ],
          [
            "Total Blank / Out of NCERT",
            "0 options ruled out",
            "-1.0 (Trap distractors)",
            "Leave blank—protect +4 wins"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Attempt Strategy",
        "href": "/neet-physics-attempt-strategy-skip-or-guess"
      }
    },
    {
      "heading": "2. High-Trap Biology Question Types to Double-Check",
      "paragraphs": [
        "Be extra careful with 'How many of the following statements are correct?' and multi-column Match-the-Following questions—one wrong pair flips the entire +4 to -1.",
        "For 650+ targets, leaving 2–4 genuinely unfamiliar Biology questions blank is far smarter than donating -4 negative marks."
      ],
      "formulaBox": {
        "label": "The 2-Elimination Rule",
        "formula": "2 Options Eliminated (50-50) = Mark  |  0–1 Eliminated = Skip",
        "example": "Tracking your 50-50 accuracy across 5 mocks tells you whether your intuition hits > 55%."
      },
      "bullets": [
        {
          "lead": "Audit Guess Accuracy",
          "text": "In your next mock, star every 50-50 guess and calculate net gain afterward."
        },
        {
          "lead": "Watch 'NOT / INCORRECT'",
          "text": "Circle negative prompt words so you never lose +4 on an easy question."
        },
        {
          "lead": "Aim for 85–88 Clean",
          "text": "86 correct + 2 wrong + 2 skipped = 342/360 (elite score!)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I attempt all 90 Biology questions in NEET?",
      "answer": "Only attempt questions where you are sure or have cleanly eliminated at least 2 options. Leaving 2–4 genuinely unknown questions blank is better than taking blind -1 penalties."
    },
    {
      "question": "Is 50-50 guessing profitable in NEET?",
      "answer": "Statistically yes: eliminating 2 options gives +1.5 expected marks per question under +4/-1 marking, provided your eliminations are genuinely solid."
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
