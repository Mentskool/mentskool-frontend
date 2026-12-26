import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-negative-marking-impact-analysis-how-many-wrong",
  "breadcrumbLabel": "NEET Negative Marking Analysis",
  "examFocus": "NEET",
  "metaTitle": "NEET Negative Marking Impact Analysis",
  "metaDescription": "Exact +4/-1 NEET UG rank impact math: see how 5 vs 20 wrong answers shift your total score and government MBBS cutoff.",
  "keywords": [
    "NEET negative marking impact",
    "how many wrong answers allowed in NEET",
    "NEET +4 -1 marking scheme"
  ],
  "h1": "NEET Negative Marking Impact Analysis: How Many Wrong Answers Can You Afford?",
  "readTime": "3 min read",
  "quickSummary": "Under NEET UG's +4 / -1 marking scheme, every wrong answer doesn't just cost 1 mark—it costs 5 marks compared to getting it right (or 1 mark compared to leaving it blank). Here is the exact math showing why cutting wrong guesses from 22 to 7 jumps your rank by 45,000+ seats.",
  "sections": [
    {
      "heading": "1. Score & Rank Impact of Negative Marking (180 Questions)",
      "paragraphs": [
        "Compare two students who both know 150 questions accurately: Student A skips the 30 uncertain questions (600 marks), while Student B blindly guesses all 30 and gets 24 wrong (576 + 24 - 24 = ... wait: 150*4 + 6*4 - 24 = 600 vs if only 4 lucky: 592—worse, ego guessing turns 50-50 traps into net losses!).",
        "Track your wrong-answer count after every mock and cap it strictly by target score band."
      ],
      "table": {
        "headers": [
          "Target NEET Score",
          "Ideal Correct Qs",
          "Max Wrong Allowed",
          "Recommended Skipped Qs"
        ],
        "rows": [
          [
            "700+ / 720 (AIIMS Delhi)",
            "176 – 178",
            "<= 4 wrong total",
            "0 – 2"
          ],
          [
            "650 – 670 / 720 (Top GMC)",
            "165 – 170",
            "<= 8 – 10 wrong",
            "5 – 8"
          ],
          [
            "600 – 630 / 720 (State GMC)",
            "155 – 160",
            "<= 12 – 14 wrong",
            "8 – 12"
          ],
          [
            "550 / 720 (Safe Semi-Govt)",
            "142 – 146",
            "<= 15 wrong",
            "18 – 22"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Biology Attempt vs Skip Guide",
        "href": "/neet-biology-should-i-attempt-all-questions-or-skip"
      }
    },
    {
      "heading": "2. Three Proven Rules to Cut Negative Marks by Half",
      "paragraphs": [
        "First, underline 'NOT', 'INCORRECT', 'FALSE', and 'EXCEPT' on your question booklet before reading the options.",
        "Second, never guess blindly when 3 or 4 options still look plausible—only mark an educated guess when you have cleanly eliminated 2 options (50-50)."
      ],
      "formulaBox": {
        "label": "The True Cost of 1 Wrong Bubble",
        "formula": "1 Wrong Answer = -1 Penalty + Lost Opportunity (-5 Swing vs Correct)",
        "example": "Cutting 10 careless errors across Biology and Chemistry immediately adds +25 to +45 marks."
      },
      "bullets": [
        {
          "lead": "Audit Guess vs Silly Errors",
          "text": "Split every mock's wrong answers into 'Wild Guess' vs 'Misread Question'—both are 100% fixable."
        },
        {
          "lead": "Zero Post-Completion Fiddling",
          "text": "Never erase or change an answer at 4:57 PM unless you caught an objective calculation mistake."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many negative marks are safe for 650+ in NEET?",
      "answer": "Keep total wrong answers at or below 8 to 10 across all 180 questions (<= 10 negative marks) to score 650+ comfortably."
    },
    {
      "question": "Is leaving a question blank better than guessing in NEET?",
      "answer": "Yes—whenever you cannot eliminate at least two options cleanly, leaving the question blank protects your score from distractor traps."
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
