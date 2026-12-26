import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "best-jee-main-previous-year-paper-book-2027",
  "breadcrumbLabel": "Best JEE Main PYQ Book 2027",
  "examFocus": "JEE",
  "metaTitle": "Best JEE Main Previous Year Paper (PYQ) Book 2027",
  "metaDescription": "Honest 2027 comparison of Disha 164+ Shifts, Arihant Chapterwise PYQs, MTG, and digital PYQ platforms (Marks App / MathonGo) for JEE Main.",
  "keywords": [
    "best JEE Main PYQ book 2027",
    "Disha vs Arihant JEE Main PYQ",
    "chapterwise PYQ book JEE Main"
  ],
  "h1": "Best JEE Main Previous Year Paper (PYQ) Book 2027: Disha vs Arihant vs Marks App",
  "readTime": "3 min read",
  "quickSummary": "Because NTA runs 10 to 20 shifts per JEE Main session every year, 2019–2026 alone gives over 4,500+ official NTA questions! Choosing a clean, error-free chapter-wise PYQ book (or digital CBT archive) with deleted-syllabus tags saves hours of wasted practice.",
  "sections": [
    {
      "heading": "Top JEE Main PYQ Books & Digital Archives Compared (2027)",
      "paragraphs": [
        "Check two crucial features before buying any PYQ book in 2027: 1) Does it clearly mark or separate rationalized/deleted topics? 2) Does it include 2024–2026 NTA shifts cleanly?"
      ],
      "table": {
        "caption": "Best JEE Main PYQ Resources (2027)",
        "headers": [
          "Resource",
          "Best Feature",
          "Watch-Out"
        ],
        "rows": [
          [
            "Disha 164+ / Updated NTA Shifts",
            "Massive shift coverage + clear chapter split",
            "Very thick—focus on 2021–2026 shifts first"
          ],
          [
            "Arihant Chapterwise-Topicwise",
            "Clean topic tagging & concise solutions",
            "Verify it covers latest 2025–2026 shifts"
          ],
          [
            "MathonGo / Marks App (Digital)",
            "Real CBT interface + shift-wise timer + bookmarks",
            "Don't let phone notifications distract you"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main PYQ PDF Usage Strategy",
        "href": "/jee-main-pyq-chapter-wise-pdf-how-to-use-effectively"
      }
    },
    {
      "heading": "How to Solve 4,500+ PYQs Without Getting Overwhelmed",
      "paragraphs": [
        "Never try to solve 2002–2018 AIEEE questions first—start BACKWARD from 2026 -> 2025 -> 2024 -> 2023 -> 2022 -> 2021! The last 5 years match NTA's exact current numerical-value pattern and difficulty."
      ],
      "formulaBox": {
        "label": "The Reverse-Chronology PYQ Rule",
        "formula": "Solve 2026 -> 2021 First (Last 5 Years) -> Touch 2019–2020 Only If Time Remains",
        "example": "Focusing on recent 5-year shifts captures 100% of NTA's modern question DNA."
      },
      "bullets": [
        {
          "lead": "Use 2-Pass Bookmarking",
          "text": "Circle every PYQ you missed or took > 3 mins on—re-solve ONLY those starred Qs in January/March."
        },
        {
          "lead": "Simulate Full Shifts Too",
          "text": "Keep 6–8 recent papers unsolved as full 3-hour CBT mock tests."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many years of JEE Main PYQs are enough for 99 percentile?",
      "answer": "Mastering the last 5 to 7 years of official NTA shifts (2019–2026) thoroughly—and re-solving your mistakes twice—is completely sufficient for 99+ percentile."
    },
    {
      "question": "Should I buy a physical PYQ book or use an app?",
      "answer": "Physical books reduce screen fatigue during daily chapter practice, while digital CBT platforms are great for timed mock-shift practice."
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
