import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "study-plan-for-working-parents-child-preparing-for-jee",
  "breadcrumbLabel": "JEE Plan With Working Parents",
  "examFocus": "JEE",
  "metaTitle": "JEE Study Plan When Both Parents Work (Self-Discipline",
  "metaDescription": "Practical self-accountability system for JEE aspirants whose parents work full-time: blocking distractions, meal prep shortcuts, and weekly mentor check-ins.",
  "keywords": [
    "JEE preparation working parents",
    "self study without supervision JEE",
    "JEE accountability at home"
  ],
  "h1": "JEE Study Plan When Both Parents Work (Self-Discipline Without Supervision)",
  "readTime": "3 min read",
  "quickSummary": "When both parents work full-time and you study alone at home from 9 AM to 6 PM, freedom can quietly turn into 4-hour YouTube binges or afternoon naps. Replace external supervision with simple structural guardrails and daily check-ins.",
  "sections": [
    {
      "heading": "Self-Supervision System for Empty-House Study Hours",
      "paragraphs": [
        "Without someone physically around, willpower alone fails by 1 PM. Use environmental friction and visible end-of-day proof so you stay locked in effortlessly."
      ],
      "table": {
        "caption": "Daily Guardrail Checklist for Unsupervised Study",
        "headers": [
          "Time Window",
          "Common Trap Alone",
          "Structural Fix"
        ],
        "rows": [
          [
            "9:00 AM – 1:00 PM",
            "Sleeping in or scrolling phone in bed",
            "Leave phone in kitchen; send 9 AM desk photo to parent/mentor"
          ],
          [
            "1:00 – 2:00 PM",
            "2-hour Netflix lunch break",
            "Pre-plated tiffin ready; 35-min lunch + 15-min walk only"
          ],
          [
            "2:00 – 5:30 PM",
            "Long afternoon nap",
            "Sit upright at desk solving timed Physics/Maths MCQs"
          ],
          [
            "6:30 PM (Parents Home)",
            "Hiding wasted day",
            "Show parents 2-line daily log: pages solved + mock %"
          ]
        ]
      },
      "mustRead": {
        "label": "Distraction-Free Home Study Setup",
        "href": "/distraction-free-study-environment-setup-at-home"
      }
    },
    {
      "heading": "Why External Peer or Mentor Accountability Works Wonders",
      "paragraphs": [
        "Consider studying 4 hours at a nearby quiet reading library during daytime hours if an empty house triggers loneliness or phone overuse, or join a structured mentor cohort for daily check-ins."
      ],
      "formulaBox": {
        "label": "The 2-Proof Evening Check-In",
        "formula": "Completed Question Count + 1 Concept Summary Shown at 7 PM = Self-Respect & Trust",
        "example": "Showing your parents real solved sheets every evening eliminates nagging and builds independence."
      },
      "bullets": [
        {
          "lead": "Use Website/App Blockers",
          "text": "Lock Shorts, Reels, and gaming apps with a parent-held PIN between 8 AM and 8 PM."
        },
        {
          "lead": "Join a Mentor Cohort",
          "text": "Weekly IITian mentor check-ins on Mentskool replace the missing daytime coaching structure."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I avoid wasting time when studying alone at home for JEE?",
      "answer": "Keep your phone outside the study room, use app blockers during 9 AM–6 PM, and send a daily solved-question photo to your parent or mentor every evening."
    },
    {
      "question": "Is a local reading library better than an empty house?",
      "answer": "Yes, for many students—seeing 30 quiet peers studying around you naturally eliminates afternoon naps and phone scrolling."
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
