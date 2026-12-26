import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "handling-parents-expectation-pressure-during-neet",
  "breadcrumbLabel": "Handling Parents' Pressure",
  "examFocus": "NEET",
  "metaTitle": "Handling Parents' Expectation Pressure During NEET Preparation",
  "metaDescription": "How to talk calmly with parents about mock scores, drop-year stress, and realistic timelines without constant conflict.",
  "keywords": [
    "parents pressure NEET",
    "handling parents expectations NEET",
    "how to talk to parents about NEET marks"
  ],
  "h1": "Handling Parents' Expectation Pressure During NEET Preparation",
  "readTime": "3 min read",
  "quickSummary": "Most Indian parents pressure NEET aspirants out of fear and love—not malice—because they do not understand percentile swings or mock difficulty. Use these practical scripts to turn tension into calm support.",
  "sections": [
    {
      "heading": "1. Why Mock Conflicts Happen & How to Defuse Them",
      "paragraphs": [
        "Parents often equate a single 480/720 hard coaching mock with your final May result. Explaining test difficulty and your specific error-fix plan calms them down immediately.",
        "Never argue mid-panic right after a low test score; wait until evening and present data instead of excuses."
      ],
      "table": {
        "headers": [
          "Parent Concern",
          "What They Actually Fear",
          "Calm Response Script"
        ],
        "rows": [
          [
            "'Why did marks drop in Sunday test?'",
            "Fear that you stopped studying",
            "'This paper had tough Physics; here is my error log and next week's fix.'"
          ],
          [
            "'Sharma ji's son got 640'",
            "Social comparison & anxiety",
            "'Everyone's peak timeline differs; my Biology is up +35 marks this month.'"
          ],
          [
            "'You are always on the phone'",
            "Fear of distraction",
            "'I use phone only 30 min at 8 PM; during study blocks it stays outside.'"
          ],
          [
            "'What if you don't clear?'",
            "Worry about your future security",
            "'I am giving 100% now, and we also have solid backup options if needed.'"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Dropper Mental Health Guide",
        "href": "/neet-dropper-dealing-with-depression-and-anxiety"
      }
    },
    {
      "heading": "2. Weekly 10-Minute Progress Update Habit",
      "paragraphs": [
        "Give your parents a short 5-minute update every Sunday evening showing chapters finished and mistakes fixed—transparency stops daily interrogation.",
        "If family conflict stays overwhelming, let a trusted senior mentor speak with your parents about realistic score progression."
      ],
      "formulaBox": {
        "label": "The Calm Update Formula",
        "formula": "1 Win + 1 Honest Weak Area + Exact Next-Week Action = Parent Reassurance",
        "example": "Parents trust visible structure far more than vague promises like 'I'll do better next time'."
      },
      "bullets": [
        {
          "lead": "Share Your Timetable",
          "text": "Pin your daily 7 AM–10 PM routine on your desk so parents see your discipline."
        },
        {
          "lead": "Protect Study Boundaries",
          "text": "Politely request quiet study hours between 8 AM–1 PM and 2–5 PM."
        },
        {
          "lead": "Mentor Bridge",
          "text": "An IIT/AIIMS mentor on Mentskool can help align realistic monthly targets with your family."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I explain a low mock score to strict parents?",
      "answer": "Show them your subject-wise breakdown and the exact 2 chapters you are fixing that week—actionable plans reassure parents more than apologies."
    },
    {
      "question": "How do I handle relatives asking about my NEET prep?",
      "answer": "Keep answers polite and brief ('Preparation is going steady, results will speak in May') and let parents handle extended family calls."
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
