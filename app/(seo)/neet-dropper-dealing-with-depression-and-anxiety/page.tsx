import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-dealing-with-depression-and-anxiety",
  "breadcrumbLabel": "Dropper Mental Health Guide",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper: Dealing with Depression, Isolation & Anxiety",
  "metaDescription": "Actionable mental health guide for NEET droppers facing loneliness, parental guilt, mock-test dread, and burnout.",
  "keywords": [
    "NEET dropper depression",
    "NEET anxiety mental health",
    "dropper loneliness NEET"
  ],
  "h1": "NEET Dropper: Dealing with Depression, Isolation & Anxiety",
  "readTime": "3 min read",
  "quickSummary": "The NEET drop year can feel deeply isolating—friends are in college, relatives ask awkward questions, and every low mock feels personal. Here is how to protect your mental health and rebuild steady momentum.",
  "sections": [
    {
      "heading": "1. Recognizing Drop-Year Burnout vs Clinical Exhaustion",
      "paragraphs": [
        "Studying 10 hours alone in a closed room for months triggers real emotional fatigue. First, normalize the struggle: almost every topper hits 2 or 3 emotional troughs during a drop year.",
        "If you feel persistent hopelessness, severe sleep disruption, or thoughts of self-harm for more than two weeks, please speak immediately with your parents, a doctor, or a counselor (Tele-MANAS 14416 in India)."
      ],
      "table": {
        "headers": [
          "Emotional Trigger",
          "Why It Happens",
          "Immediate Practical Reset"
        ],
        "rows": [
          [
            "Friends posting college photos",
            "Social media comparison bias",
            "Uninstall Instagram/YouTube Shorts until May"
          ],
          [
            "Fear of wasting another year",
            "All-or-nothing catastrophizing",
            "Shift focus to today's 3-hour task block only"
          ],
          [
            "Loneliness at home",
            "Zero peer interaction for weeks",
            "Study at a quiet library or join a mentor cohort"
          ],
          [
            "Guilt during breaks",
            "Treating rest as laziness",
            "Schedule 1 guilt-free hour daily + Sunday evening off"
          ]
        ]
      },
      "mustRead": {
        "label": "Handling Parents' Expectation Pressure",
        "href": "/handling-parents-expectation-pressure-during-neet"
      }
    },
    {
      "heading": "2. Five Daily Habits That Stabilize Mood & Focus",
      "paragraphs": [
        "Get 20 minutes of morning sunlight and a brisk walk—physical movement lowers cortisol faster than forcing yourself to stare at NCERT while crying.",
        "Share your weekly struggles honestly with a senior mentor who has lived through the exact same drop-year pressure."
      ],
      "formulaBox": {
        "label": "The 24-Hour Horizon Rule",
        "formula": "Don't carry May's result today -> Win ONLY Today's 3 Study Blocks",
        "example": "Breaking a 300-day wait into single-day checklists cuts anticipatory anxiety sharply."
      },
      "bullets": [
        {
          "lead": "Morning Sunlight & Movement",
          "text": "20 minutes outdoors every morning regulates sleep and mood."
        },
        {
          "lead": "Talk, Don't Bottle Up",
          "text": "Speak to a supportive parent, friend, or Mentskool mentor instead of isolating completely."
        },
        {
          "lead": "Helpline Support",
          "text": "If anxiety feels unmanageable, call India's free 24x7 Tele-MANAS helpline at 14416 or 1800-891-4416."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do NEET droppers feel so lonely?",
      "answer": "Peers move on to college while droppers stay in the same room repeating syllabus, creating social isolation and comparison pressure."
    },
    {
      "question": "How do I stop feeling guilty when taking a break?",
      "answer": "Pre-schedule a 45–60 minute daily break and a Sunday evening rest block in your timetable so rest is part of your plan, not a failure."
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
