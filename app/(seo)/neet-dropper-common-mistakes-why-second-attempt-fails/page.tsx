import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-common-mistakes-why-second-attempt-fails",
  "breadcrumbLabel": "Why NEET 2nd Attempt Fails",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Common Mistakes",
  "metaDescription": "Avoid the 6 traps that make NEET droppers score the exact same marks in Attempt #2: overconfidence in Biology, lecture addiction, and skipping mocks.",
  "keywords": [
    "why NEET droppers fail",
    "NEET dropper common mistakes",
    "second attempt NEET mistakes"
  ],
  "h1": "NEET Dropper Common Mistakes: Why the Second Attempt Fails (And Fixes)",
  "readTime": "3 min read",
  "quickSummary": "Nothing hurts more than spending 10 months in a drop year only to score 518 after scoring 505 the year before. Almost every stagnant second attempt traces back to six predictable mistakes—fix them in Month 1 and your score moves fast.",
  "sections": [
    {
      "heading": "1. Six Traps That Keep Dropper Scores Flat",
      "paragraphs": [
        "Repeaters rarely fail from lack of intelligence—they fail because comfort ('I already know this chapter') makes them coast through August–November until panic returns in February.",
        "Spot which of these six traps is sneaking into your week right now."
      ],
      "table": {
        "headers": [
          "Dropper Trap",
          "How It Shows Up",
          "Exact Antidote"
        ],
        "rows": [
          [
            "'I got 310 in Bio, I'll skip NCERT'",
            "Bio drops to 295 on exam day",
            "Read pure NCERT 8+ times even if Bio feels easy"
          ],
          [
            "Re-watching 100% basic lectures",
            "Leaves zero hours for self-solving",
            "Watch lectures ONLY where PYQ accuracy < 55%"
          ],
          [
            "Avoiding Physics again",
            "Physics stays stuck at 65–85",
            "Force 45 daily timed Physics numericals at 2–5 PM"
          ],
          [
            "Skipping mocks out of score fear",
            "Zero 180-min OMR stamina by May",
            "Take bi-weekly tests early, 2–3/week from Feb"
          ],
          [
            "Isolation & afternoon naps",
            "2–5 PM brain fog + loneliness",
            "Stay awake 2–5 PM daily + join mentor cohort"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Dropper Monthly Plan (June–May)",
        "href": "/neet-dropper-monthly-milestone-plan-june-to-may"
      }
    },
    {
      "heading": "2. The Monthly Reality Audit Every Dropper Needs",
      "paragraphs": [
        "At the end of every month, check two objective numbers: cumulative syllabus % completed AND 3-mock moving average score. If either stalls for 3 weeks, pivot immediately.",
        "Book a quick 1-on-1 check-in with an AIIMS/GMC mentor (/book-call) to catch blind spots before winter."
      ],
      "formulaBox": {
        "label": "The Anti-Stagnation Rule",
        "formula": "Different Year Must Mean Different Daily System -> Not Same Lectures on Repeat",
        "example": "If your daily timetable looks identical to last year's losing routine, expect the same scorecard."
      },
      "bullets": [
        {
          "lead": "60% Time = Self-Solving",
          "text": "Spend at least 6 of every 10 study hours with pen, PYQs, and NCERT—not videos."
        },
        {
          "lead": "Never Fear Ugly Mock Scores",
          "text": "A 470 mock in October is free feedback; hiding from mocks guarantees a 470 in May."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do many NEET droppers fail to improve in their second attempt?",
      "answer": "Most stagnate because they repeat passive lecture-watching, neglect NCERT Biology due to overconfidence, avoid weak Physics chapters, and skip mock-test analysis."
    },
    {
      "question": "How do I guarantee a +150 mark jump in my NEET drop year?",
      "answer": "Cut passive lectures in strong chapters, read NCERT Biology 8+ times actively, solve 45 Physics numericals daily at 2–5 PM, and analyze every OMR mock."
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
      "label": "Download Free NEET Error Log Template (CSV)",
      "url": "/downloads/neet-error-log-template.csv",
      "note": "Track NCERT lines, statement traps, and OMR slips.",
      "download": true
    },
    {
      "label": "Download Free NEET Mock Test Tracker (CSV)",
      "url": "/downloads/neet-mock-test-tracker-template.csv",
      "note": "Track Bio/Chem/Physics scores, time split, and OMR errors.",
      "download": true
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
