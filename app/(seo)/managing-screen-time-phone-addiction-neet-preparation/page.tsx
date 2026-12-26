import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "managing-screen-time-phone-addiction-neet-preparation",
  "breadcrumbLabel": "Phone Addiction & Screen Time NEET",
  "examFocus": "NEET",
  "metaTitle": "Managing Screen Time & Phone Addiction During NEET Preparation",
  "metaDescription": "Break Reels, Shorts, and Telegram scrolling without willpower burnout: greyscale mode, app timers, and physical phone parking for NEET aspirants.",
  "keywords": [
    "phone addiction NEET preparation",
    "managing screen time NEET",
    "how to stop using phone while studying NEET"
  ],
  "h1": "Managing Screen Time & Phone Addiction During NEET Preparation",
  "readTime": "3 min read",
  "quickSummary": "Picking up your phone 'just to check one NCERT doubt' and losing 90 minutes to YouTube Shorts or Instagram Reels is the #1 silent killer of NEET ranks. Fix it with physical friction—not guilt.",
  "sections": [
    {
      "heading": "1. Four High-Friction Phone Rules That Work Immediately",
      "paragraphs": [
        "Trying to rely on willpower while a bright notification-filled phone sits 10 cm from your Biology NCERT never works—social apps are engineered to hijack attention.",
        "Create physical distance during study blocks and strip dopamine cues from your device."
      ],
      "table": {
        "headers": [
          "Habit",
          "Why Willpower Fails",
          "High-Friction Fix"
        ],
        "rows": [
          [
            "Phone on study desk",
            "1 buzz breaks 25 mins of deep focus",
            "Park phone in living room / with parents during 8–1 & 2–5 PM"
          ],
          [
            "Checking doubts mid-chapter",
            "Turns into 45 mins of Shorts",
            "Write doubts on sticky note; batch-search ALL at 5:30 PM"
          ],
          [
            "Bedtime scrolling",
            "Delays sleep & ruins morning recall",
            "Charge phone outside bedroom after 10:00 PM"
          ],
          [
            "Colorful social apps",
            "Visual triggers pull thumb automatically",
            "Turn phone to Greyscale mode + uninstall Instagram until May"
          ]
        ]
      },
      "mustRead": {
        "label": "Study Break Activities for NEET",
        "href": "/study-break-activities-for-neet-aspirants"
      }
    },
    {
      "heading": "2. Handling Online Classes Without Falling Into YouTube Traps",
      "paragraphs": [
        "If you watch lectures on a phone or tablet, download the class offline or use a dedicated 'Study Focus' profile with zero social apps installed.",
        "Use a simple digital alarm clock instead of your phone alarm so you don't start 7 AM in bed scrolling."
      ],
      "formulaBox": {
        "label": "The Sticky-Note Doubt Batch",
        "formula": "Spot Doubt -> Write on Margin/Note -> Solve All 5 Doubts Together at 5:30 PM",
        "example": "Batching phone lookups cuts interruptions from 15 per day down to 1."
      },
      "bullets": [
        {
          "lead": "Swap Phone Alarm for Rs 200 Clock",
          "text": "Removing your phone from your bedside table fixes both night scrolling and morning snooze traps."
        },
        {
          "lead": "Track Weekly Screen Time",
          "text": "Keep non-lecture recreational screen time under 45 minutes/day."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I stop watching YouTube Shorts during NEET prep?",
      "answer": "Disable YouTube watch history (which turns off the Shorts/Home recommendation feed), use a browser distraction blocker, and park your phone outside the room during study blocks."
    },
    {
      "question": "Is 2 hours of phone use okay for a NEET dropper?",
      "answer": "If it's purely downloaded/scheduled lectures, yes; if it's 2 hours of social media/Reels, it fragments focus and hurts NCERT retention."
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
