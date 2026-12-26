import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-study-14-hours-a-day-without-burnout",
  "breadcrumbLabel": "Sustainable 14-Hour JEE Routine",
  "examFocus": "JEE",
  "metaTitle": "How to Study 12–14 Hours a Day for JEE Without Burnout",
  "metaDescription": "Learn how top IIT rankers sustain 12–14 hour study days without mental exhaustion. Covers 90-minute focus blocks, active switching, sleep hygiene, and burnout prevention.",
  "keywords": [
    "how to study 14 hours a day for JEE",
    "JEE topper daily routine without burnout",
    "sustainable study schedule JEE",
    "how to increase study hours JEE"
  ],
  "h1": "How to Study 12–14 Hours a Day for JEE Without Burnout",
  "readTime": "3 min read",
  "quickSummary": "Trying to jump overnight from 5 hours to 14 hours of passive reading leads straight to exhaustion and zero retention within 5 days. Top IIT rankers sustain high-volume study days not through brute willpower, but by alternating heavy numerical sessions with lighter NCERT/formula blocks and protecting 7 hours of sleep.",
  "sections": [
    {
      "heading": "The 4-Block Sustainable High-Output Schedule",
      "paragraphs": [
        "Never study the exact same subject for 6 hours straight—cognitive fatigue drops problem-solving speed sharply after 90–110 minutes."
      ],
      "table": {
        "caption": "Realistic 12–13 Hour High-Efficiency JEE Daily Schedule",
        "headers": [
          "Time Block",
          "Activity",
          "Why It Prevents Burnout"
        ],
        "rows": [
          [
            "6:30 AM – 9:30 AM",
            "Maths / Heavy Physics Numericals",
            "Fresh morning willpower tackles hardest derivations cleanly"
          ],
          [
            "10:00 AM – 1:00 PM",
            "Coaching / Lecture + Immediate 15-min Notes",
            "Active note-taking prevents passive zoning out"
          ],
          [
            "2:00 PM – 5:00 PM",
            "Physics / Physical Chem Timed Practice",
            "Matches afternoon JEE shift focus hours"
          ],
          [
            "5:30 PM – 8:30 PM",
            "Organic / Inorganic NCERT + Error Log Review",
            "Lower-math recall keeps evening energy steady"
          ],
          [
            "9:15 PM – 10:30 PM",
            "Light Formula Recall + Next-Day Plan",
            "Decompresses brain before 7+ hrs quality sleep"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Use Pomodoro Technique for JEE Preparation",
        "href": "/how-to-use-pomodoro-technique-for-jee-preparation"
      }
    },
    {
      "heading": "5 Warning Signs of Burnout (And Immediate Fixes)",
      "paragraphs": [
        "If you stare at the same question for 15 minutes without processing words, pushing harder wastes time. Take a 20-minute screen-free walk or power nap instead."
      ],
      "formulaBox": {
        "label": "Sustainable Output Rule",
        "formula": "Effective Hours = (Focused Problem-Solving Hours) × Accuracy",
        "example": "10 focused, phone-free hours beat 15 distracted hours with WhatsApp/YouTube open beside you!"
      },
      "bullets": [
        {
          "lead": "Keep Phone Out of Reach",
          "text": "Put your smartphone in another room during every 90-minute study block."
        },
        {
          "lead": "Half-Day Sunday Reset",
          "text": "Keep Sunday evening light (walk, music, family dinner) so Monday starts fresh."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do IIT toppers really study 14 hours every single day?",
      "answer": "Most top IIT rankers average 10 to 12 focused self-study/coaching hours daily (up to 13–14 hours only during final 60-day sprints), while protecting 7 hours of sleep."
    },
    {
      "question": "Why do I feel sleepy in the afternoon while studying?",
      "answer": "Heavy carb lunches and passive reading trigger afternoon slumps—switch to timed MCQ sprints between 2 PM and 5 PM."
    },
    {
      "question": "Should I sacrifice sleep to hit 14 hours?",
      "answer": "Never! Sleeping under 6.5 hours destroys memory consolidation and spikes silly calculation mistakes."
    },
    {
      "question": "How can Mentskool help me build a sustainable routine?",
      "answer": "Mentskool IITian mentors design a realistic daily schedule tailored to your school/coaching hours and check in weekly."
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
