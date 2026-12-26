import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-fitness-and-weight-gain-prevention",
  "breadcrumbLabel": "JEE Dropper Fitness & Health",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Fitness & Weight Gain Prevention",
  "metaDescription": "Sitting 12 hours a day in a drop year causes weight gain, back pain, and brain fog. Stay fit in 25 minutes/day without hurting JEE study hours.",
  "keywords": [
    "JEE dropper fitness routine",
    "prevent weight gain during JEE drop",
    "exercise for JEE droppers"
  ],
  "h1": "JEE Dropper Fitness & Weight Gain Prevention: 25-Minute Daily Desk-Recovery Routine",
  "readTime": "3 min read",
  "quickSummary": "Physical stagnation quietly kills your afternoon focus and triggers sleep issues by November. A 25-minute brisk walk or bodyweight routine plus clean hydration boosts cognitive stamina and prevents drop-year weight gain.",
  "sections": [
    {
      "heading": "1. The 25-Minute Zero-Equipment Dropper Fitness Plan",
      "paragraphs": [
        "You do not need a 90-minute gym membership that drains your energy. Twenty-five minutes of brisk walking, skipping, or basic pushups/squats/stretches at 6:30 PM clears mental fatigue before your night block.",
        "Fixing posture and getting 15 minutes of morning sunlight also regulates melatonin so you fall asleep quickly at 11:30 PM."
      ],
      "table": {
        "caption": "Simple Health Guardrails for 12-Hour Desk Students",
        "headers": [
          "Habit",
          "Common Dropper Mistake",
          "25-Minute Daily Fix"
        ],
        "rows": [
          [
            "Movement",
            "Sitting 12 hrs straight",
            "5-min stretch every 90 mins + 25-min 6:30 PM walk/workout"
          ],
          [
            "Snacking",
            "Late-night chips, namkeen, biscuits",
            "Roasted chana, peanuts, fruit, or plain curd"
          ],
          [
            "Liquid Calories",
            "3 sugary coffees/chai + packaged juices",
            "Plain water (3L) + max 1–2 low-sugar tea/coffee before 4 PM"
          ],
          [
            "Back & Eye Strain",
            "Studying on bed hunched over",
            "Chair + eye-level desk; 20-20-20 eye rule"
          ]
        ]
      },
      "mustRead": {
        "label": "6 AM to 11 PM Dropper Timetable",
        "href": "/jee-dropper-daily-timetable-6am-to-11pm-realistic"
      }
    },
    {
      "heading": "2. Why Exercise Directly Raises Your Mock Accuracy",
      "paragraphs": [
        "Moderate daily movement increases blood flow to the prefrontal cortex and cuts afternoon drowsiness—meaning fewer silly sign errors in Maths and Physics.",
        "Treat those 25 minutes as study-efficiency maintenance, never as 'wasted time'."
      ],
      "formulaBox": {
        "label": "Dropper Energy Equation",
        "formula": "25-Min Evening Walk + No Caffeine After 4 PM + 7 Hrs Sleep = Peak 9 AM Exam Alertness",
        "example": "Students who walk 25 minutes daily report 30% fewer late-night insomnia and headache episodes."
      },
      "bullets": [
        {
          "lead": "Never Study on the Bed",
          "text": "Your brain associates the bed with sleep; studying there triggers slouching and sluggishness."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should a JEE dropper join a gym?",
      "answer": "Only if it is within 5 minutes of home and capped at 40 minutes total. Otherwise, a brisk 25-minute walk/run + home bodyweight stretches saves commute time."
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
