import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-handle-breakup-during-jee-preparation",
  "breadcrumbLabel": "Handle Breakup During JEE Prep",
  "examFocus": "JEE",
  "metaTitle": "How to Handle a Breakup During JEE Preparation Without Losing",
  "metaDescription": "Practical, empathetic recovery plan for JEE aspirants dealing with a breakup: managing emotional shock, stopping obsessive checking, and rebuilding 8-hour study momentum.",
  "keywords": [
    "breakup during JEE preparation",
    "how to focus on JEE after breakup",
    "relationship distraction JEE"
  ],
  "h1": "How to Handle a Breakup During JEE Preparation Without Losing Your Rank",
  "readTime": "3 min read",
  "quickSummary": "A breakup in Class 11, Class 12, or your drop year hits harder than most adults admit because your daily routine is already isolating. Give yourself 48 hours to process the shock, lock a clean no-contact boundary, and use structured mechanical study blocks until your focus stabilizes.",
  "sections": [
    {
      "heading": "48-Hour Emotional Stabilization & 14-Day Study Recovery Plan",
      "paragraphs": [
        "Trying to force 10 hours of Rotational Mechanics while crying usually backfires—instead, switch to low-friction mechanical tasks for 3 days so you protect momentum without burning out."
      ],
      "table": {
        "caption": "Phase-by-Phase Post-Breakup Recovery Protocol",
        "headers": [
          "Phase",
          "Emotional Boundary",
          "Academic Task Type",
          "Daily Target"
        ],
        "rows": [
          [
            "Days 1–2 (Shock)",
            "Mute/archive chats; zero late-night scrolling",
            "Formula copying, NCERT Chem reading, easy PYQs",
            "4–5 calm hours"
          ],
          [
            "Days 3–7 (Stabilize)",
            "No stalking social profiles; talk to 1 trusted friend",
            "Timed 25-MCQ sets + lecture notes review",
            "6–7 focused hours"
          ],
          [
            "Days 8–14 (Rebuild)",
            "Remove photo/chat triggers from study desk",
            "Full PCM blocks + Sunday mock test",
            "8–9 hours steady"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Dropper Mental Health Guide",
        "href": "/jee-dropper-depression-and-mental-health-guide"
      }
    },
    {
      "heading": "Why Mechanical Action Beats Waiting to 'Feel Motivated'",
      "paragraphs": [
        "Motivation disappears after heartbreak, but habit stays. Sit at your desk at 8:00 AM sharp with a 45-minute timer and start with Chemistry or solved examples—action pulls emotion forward, not the other way around."
      ],
      "formulaBox": {
        "label": "The No-Check Boundary Rule",
        "formula": "Zero Profile Checks + Phone in Another Room = 3x Faster Emotional Recovery",
        "example": "Every time you check their 'last seen' or stories, your brain resets the grief loop for another 24 hours."
      },
      "bullets": [
        {
          "lead": "Switch Study Location Temporarily",
          "text": "If your bedroom triggers memories, study at a quiet local library or living-room desk for two weeks."
        },
        {
          "lead": "Channel Emotion Into One Clear Goal",
          "text": "Write your target IIT/NIT and next 7-day syllabus checklist on an index card—focus strictly on today."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How long does it take to regain JEE study focus after a breakup?",
      "answer": "With strict no-contact and mechanical 45-minute study blocks, most students regain normal concentration within 7 to 14 days."
    },
    {
      "question": "Should I study tough Maths right after a breakup?",
      "answer": "Start with Chemistry NCERT, formula revision, and medium Physics problems for the first 3 days while working memory settles."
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
