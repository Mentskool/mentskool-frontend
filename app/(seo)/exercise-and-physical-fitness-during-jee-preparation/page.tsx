import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "exercise-and-physical-fitness-during-jee-preparation",
  "breadcrumbLabel": "Exercise & Fitness During JEE",
  "examFocus": "JEE",
  "metaTitle": "Exercise & Physical Fitness During JEE Preparation (20-Minute",
  "metaDescription": "Why 20–30 minutes of daily exercise boosts JEE memory, reduces exam anxiety, and improves sitting stamina without wasting study hours.",
  "keywords": [
    "exercise during JEE preparation",
    "fitness for JEE aspirants",
    "workout routine JEE students"
  ],
  "h1": "Exercise & Physical Fitness During JEE Preparation (20-Minute Sharpness)",
  "readTime": "3 min read",
  "quickSummary": "Sitting hunched over a desk for 11 hours daily causes neck pain, sluggish mood, and poor sleep. Just 20 to 30 minutes of brisk walking, bodyweight exercise, or stretching acts like natural focus fuel for your brain.",
  "sections": [
    {
      "heading": "Zero-Equipment 25-Minute Daily Routine for JEE Aspirants",
      "paragraphs": [
        "You do not need a 2-hour gym membership that leaves you exhausted—moderate aerobic movement increases BDNF, which directly supports memory consolidation."
      ],
      "table": {
        "caption": "25-Minute Study-Safe Fitness Routine",
        "headers": [
          "Block",
          "Duration",
          "Activity",
          "Benefit"
        ],
        "rows": [
          [
            "Outdoor Sunlight Walk / Jog",
            "15 mins",
            "Brisk walk or light jog at 6:30 AM or 5:30 PM",
            "Resets circadian clock & lowers cortisol"
          ],
          [
            "Posture & Mobility",
            "5 mins",
            "Neck rolls, shoulder openers, cat-cow stretch",
            "Fixes desk-hunch backache"
          ],
          [
            "Light Bodyweight",
            "5 mins",
            "Pushups, squats, plank (moderate effort)",
            "Builds stamina for 3-hour exam sitting"
          ]
        ]
      },
      "mustRead": {
        "label": "Meditation & Breathing for Exam Stress",
        "href": "/meditation-and-breathing-exercises-for-exam-stress"
      }
    },
    {
      "heading": "When to Schedule Exercise for Maximum Study Gain",
      "paragraphs": [
        "Slot your 25-minute movement either right after waking up (with sunlight) or at 5:30 PM as a clean mental divider between afternoon problem solving and evening revision."
      ],
      "formulaBox": {
        "label": "The 25-Min Sharpness ROI",
        "formula": "25 Mins Movement = +2 Hours Higher Evening Concentration + Better Deep Sleep",
        "example": "Skipping movement to 'save 25 minutes' usually costs 90 minutes of foggy staring at books."
      },
      "bullets": [
        {
          "lead": "Avoid Exhausting Max-Out Workouts",
          "text": "Heavy 90-minute gym sessions before Maths leave you too drained to focus."
        },
        {
          "lead": "Stand During Formula Recall",
          "text": "Pace your room for 10 minutes while reciting Inorganic trends or Physics formulas."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does exercising during JEE prep waste study time?",
      "answer": "No—20 to 30 minutes of moderate daily movement improves sleep quality, lowers stress hormones, and sharpens focus for the remaining 10 study hours."
    },
    {
      "question": "What is the best time to exercise for JEE students?",
      "answer": "Early morning (in sunlight) or late afternoon around 5:30 PM as a refreshing break between study blocks."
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
