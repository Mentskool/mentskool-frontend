import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "managing-social-media-fomo-during-jee-preparation",
  "breadcrumbLabel": "Managing Social Media & FOMO",
  "examFocus": "JEE",
  "metaTitle": "Managing Social Media & College FOMO During JEE Preparation",
  "metaDescription": "Distracted by Instagram, YouTube Shorts, or friends' college FOMO during JEE prep? Practical digital boundaries and dopamine resets that actually stick.",
  "keywords": [
    "managing social media FOMO JEE",
    "phone addiction during JEE preparation",
    "college FOMO JEE dropper",
    "social media detox JEE"
  ],
  "h1": "Managing Social Media & FOMO During JEE Preparation (Practical Detox)",
  "readTime": "3 min read",
  "quickSummary": "Scrolling through college fest reels and friends' weekend hangouts while you sit with HC Verma and Irodov triggers instant FOMO (Fear of Missing Out). Every 30-minute scroll doesn't just cost 30 minutes—it steals 2 hours of focus by making study feel boring by comparison.",
  "sections": [
    {
      "heading": "4 Friction-Based Rules That Beat Willpower",
      "paragraphs": [
        "Deleting an app for 2 days and reinstalling it on Day 3 is exhausting. Use structural friction so opening social media takes too much effort."
      ],
      "table": {
        "caption": "Zero-Willpower Digital Detox System",
        "headers": [
          "Habit Trigger",
          "Weak Fix",
          "Structural High-Success Fix"
        ],
        "rows": [
          [
            "Instagram / Snapchat FOMO",
            "Promises 'only 10 mins after lunch'",
            "Deactivate accounts temporarily + hand password to a trusted parent/sibling"
          ],
          [
            "YouTube Shorts Trap",
            "Watches lectures on phone app",
            "Study strictly on desktop/browser with Shorts/Recommendations blocked"
          ],
          [
            "Telegram Study Groups",
            "Chats 40 mins in 'doubt groups'",
            "Leave large chatty groups; use 1:1 mentor or trusted doubt portal only"
          ],
          [
            "Bedtime Scrolling",
            "Charges phone on pillow",
            "Charge phone outside bedroom; use a ₹300 analog alarm clock"
          ]
        ]
      },
      "mustRead": {
        "label": "Distraction-Free Study Environment Setup at Home",
        "href": "/distraction-free-study-environment-setup-at-home"
      }
    },
    {
      "heading": "Remember: Temporary Sacrifice for Permanent Freedom",
      "paragraphs": [
        "College life, fests, and trips are waiting on the other side of JEE—giving 10–12 focused months now unlocks 4 incredible years at an IIT, NIT, or BITS campus!"
      ],
      "formulaBox": {
        "label": "Dopamine Baseline Reset",
        "formula": "48 Hours Without Short-Form Video Restores Textbook Focus",
        "example": "After just 2–3 days off Reels/Shorts, your brain naturally enjoys solving puzzles and Physics problems again."
      },
      "bullets": [
        {
          "lead": "Replace Scrolling With Real Connection",
          "text": "Call one supportive friend or talk to your family at dinner instead of lurking online."
        },
        {
          "lead": "Track Screen-Time Weekly",
          "text": "Keep non-study phone screen time under 30 minutes/day."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I delete Instagram and Snapchat completely during JEE prep?",
      "answer": "Yes—temporarily deactivating accounts (and removing apps from your phone) removes FOMO triggers instantly."
    },
    {
      "question": "How do I use YouTube for JEE lectures without getting sucked into Shorts?",
      "answer": "Watch lectures on a laptop browser with a YouTube distraction-blocker extension that hides the Home feed, Shorts shelf, and Up Next sidebar."
    },
    {
      "question": "Why does studying feel boring right after scrolling social media?",
      "answer": "Rapid-fire short videos spike dopamine artificially, making slower analytical tasks feel dull for the next 1–2 hours."
    },
    {
      "question": "How can Mentskool help keep me focused and accountable?",
      "answer": "Mentskool pairs you 1:1 with an IITian senior and daily task dashboard so your focus stays locked on real progress."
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
