import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-weekly-off-day-what-to-do",
  "breadcrumbLabel": "JEE Dropper Weekly Break",
  "examFocus": "JEE",
  "metaTitle": "Should a JEE Dropper Take a Weekly Off Day? What Toppers",
  "metaDescription": "Should you take a full Sunday off during your JEE drop year or study 7 days straight? Learn the half-day reset routine that prevents burnout.",
  "keywords": [
    "JEE dropper weekly off day",
    "should JEE dropper take Sunday off",
    "Sunday routine JEE dropper"
  ],
  "h1": "Should a JEE Dropper Take a Weekly Off Day? What Toppers Actually Do on Sundays",
  "readTime": "3 min read",
  "quickSummary": "Never take a completely zero-study Sunday every week (it kills Monday momentum), and never grind 12 hours non-stop for 300 days (it causes November burnout). Use a structured half-day Sunday reset instead.",
  "sections": [
    {
      "heading": "1. Full Off vs Non-Stop Grind vs Half-Day Sunday Reset",
      "paragraphs": [
        "A full Sunday of binge-watching movies often makes Monday morning sluggish and leaves you guilty about pending backlogs.",
        "The sweet spot used by top droppers is working 9 AM–4 PM on Sunday (Mock Test + Analysis + Backlog), then taking 4 PM–10 PM completely guilt-free."
      ],
      "table": {
        "caption": "Comparing Weekly Break Models for JEE Droppers",
        "headers": [
          "Model",
          "Pros",
          "Cons",
          "Verdict"
        ],
        "rows": [
          [
            "Zero Breaks (7x12 hrs)",
            "High short-term hours",
            "Severe burnout & brain fog by Oct–Nov",
            "Avoid"
          ],
          [
            "Full Sunday Off",
            "Good rest",
            "Monday restart friction + backlog pileup",
            "Only once a month"
          ],
          [
            "Half-Day Sunday Reset (Off after 4 PM)",
            "Mock + analysis done; 6 hrs guilt-free rest",
            "Requires discipline at 9 AM Sunday",
            "Best Sustainable Model"
          ]
        ]
      },
      "mustRead": {
        "label": "6 AM to 11 PM Dropper Timetable",
        "href": "/jee-dropper-daily-timetable-6am-to-11pm-realistic"
      }
    },
    {
      "heading": "2. What to Actually Do During Your Sunday Evening Break",
      "paragraphs": [
        "Spend your 4 PM–10 PM reset off-screen if possible: go for a long walk, play an outdoor sport, eat dinner with family, clean your desk, and prep Monday's to-do list.",
        "Avoid heavy gaming or late-night series marathons that push your sleep past midnight and ruin Monday's 7 AM block."
      ],
      "formulaBox": {
        "label": "Sunday Reset Formula",
        "formula": "Sunday Morning Mock (3h) + Analysis (1.5h) + Desk Reset -> Guilt-Free Evening Off",
        "example": "Knowing Sunday 4 PM is your guaranteed reward makes Monday–Saturday focus 2x easier."
      },
      "bullets": [
        {
          "lead": "Clean Your Desk Sunday Night",
          "text": "Walking to an organized desk on Monday at 7 AM removes startup friction."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I take one full day off after every major test series milestone?",
      "answer": "Yes—taking 1 full rest day every 4–6 weeks after a major syllabus block refreshes your brain without hurting your rank."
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
