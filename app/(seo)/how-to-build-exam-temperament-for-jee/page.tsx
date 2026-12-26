import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-build-exam-temperament-for-jee",
  "breadcrumbLabel": "Building JEE Exam Temperament",
  "examFocus": "JEE",
  "metaTitle": "How to Build Unshakable Exam Temperament for JEE Main ",
  "metaDescription": "Freeze up in the exam hall despite knowing the syllabus? Learn proven techniques to build calm JEE exam temperament, handle surprise tough papers, and stop panic spirals.",
  "keywords": [
    "how to build exam temperament for JEE",
    "exam anxiety panic JEE",
    "how to stay calm in JEE exam hall",
    "JEE mental toughness"
  ],
  "h1": "How to Build Unshakable Exam Temperament for JEE",
  "readTime": "3 min read",
  "quickSummary": "Exam temperament—the ability to stay calm when the first three questions look alien—separates students who outperform their mocks from those who choke. You cannot wish for calm on exam day; you build it systematically during practice tests.",
  "sections": [
    {
      "heading": "4 Proven Drills to Build Exam-Hall Composure",
      "paragraphs": [
        "If you only solve comfortable questions untimed with music playing, your nervous system will panic when a real NTA timer ticks down."
      ],
      "table": {
        "caption": "Temperament Builders vs Panic Habits",
        "headers": [
          "Situation",
          "Panic Habit",
          "Topper Temperament Habit"
        ],
        "rows": [
          [
            "First 4 Qs look tough",
            "Panics: 'My paper is ruined, I'll fail'",
            "Smiles: 'Tough shift = lower 99%ile cutoff; hunt Q5–Q15!'"
          ],
          [
            "Stuck at 2.5 mins",
            "Stubbornly forces 6 mins out of ego",
            "Drops it cleanly at 2.5 mins & banks easier +4 elsewhere"
          ],
          [
            "Mock Practice Conditions",
            "Paused timer, phone nearby, AC comfort",
            "Strict 3-hour uninterrupted CBT simulation"
          ],
          [
            "Noise / Distractions",
            "Gets irritated by invigilator or mouse clicks",
            "Practices occasional mocks in slightly noisy study rooms"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Time Management: 30 Questions Per Hour Drill",
        "href": "/jee-main-time-management-30-questions-per-hour-drill"
      }
    },
    {
      "heading": "The 30-Second Physiological Reset in the Exam Hall",
      "paragraphs": [
        "If your heart races mid-exam, put the pen down for just 20 seconds: take 3 slow breaths (4-second inhale, 6-second exhale), relax your shoulders, and jump straight to an easy Chemistry or Modern Physics question."
      ],
      "formulaBox": {
        "label": "Tough-Paper Mindset",
        "formula": "Tougher Paper = Lower Cutoff for Everyone (Not Just You!)",
        "example": "Remember: JEE is a relative percentile/rank exam—a brutal paper actually rewards calm accuracy!"
      },
      "bullets": [
        {
          "lead": "Simulate Real Exam Stress",
          "text": "Take at least 10 mocks strictly from 9 AM–12 PM with zero breaks or phone checks."
        },
        {
          "lead": "Review With an IITian",
          "text": "Debriefing mock stress with a senior normalizes tough papers."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do I forget formulas I know well as soon as the JEE timer starts?",
      "answer": "Sympathetic fight-or-flight stress narrows working memory—built-in 20-second breathing resets and starting with easy Chemistry questions restore calm."
    },
    {
      "question": "How many full-length mocks build solid exam temperament?",
      "answer": "15 to 20 strict, uninterrupted 3-hour mocks over the final 3 months."
    },
    {
      "question": "What if my mouse or computer lags at the test center?",
      "answer": "Alert the invigilator immediately—NTA's server timer automatically pauses during hardware swaps and restores all saved answers."
    },
    {
      "question": "How can Mentskool help improve my exam temperament?",
      "answer": "Mentskool IITian mentors coach you through mock-anxiety patterns 1-on-1 every week."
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
