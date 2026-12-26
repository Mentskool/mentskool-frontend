import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "notion-template-for-jee-preparation-tracking",
  "breadcrumbLabel": "Notion Tracker for JEE Prep",
  "examFocus": "JEE",
  "metaTitle": "Notion Template for JEE Preparation",
  "metaDescription": "Build a clean, distraction-free Notion JEE tracker in 10 minutes: syllabus status (Theory/Sheet/PYQ), revision dates, and mock-score trends.",
  "keywords": [
    "Notion template for JEE preparation",
    "JEE syllabus tracker Notion",
    "digital study planner JEE"
  ],
  "h1": "Notion Template for JEE Preparation: Simple Chapter, Backlog & Mock Tracker",
  "readTime": "3 min read",
  "quickSummary": "A clean digital syllabus tracker stops you from endlessly revising Electrostatics while silently forgetting Polymers, Statistics, or Thermodynamics. Keep your Notion JEE setup ultra-simple—if maintaining your tracker takes more than 5 minutes a day, it's too complex!",
  "sections": [
    {
      "heading": "The Minimalist 3-Database Notion Setup for JEE 2027",
      "paragraphs": [
        "Skip aesthetic widgets, anime GIFs, and 15 nested dashboards—all you need is one Master Syllabus Table, one Mock Test Log, and one Weekly To-Do view."
      ],
      "table": {
        "caption": "3-Database Minimalist JEE Notion Structure",
        "headers": [
          "Database",
          "Essential Columns Only",
          "Update Frequency"
        ],
        "rows": [
          [
            "1. Master PCM Syllabus (~75 rows)",
            "Subject | Chapter | Theory Done | Sheet/Book | 2021–26 PYQs | Last Revised | Confidence (Red/Yellow/Green)",
            "2 mins after finishing a block"
          ],
          [
            "2. Mock Test Log",
            "Date | Test Name | Physics | Chem | Maths | Total (/300) | Silly Marks Lost | Top 2 Fixes",
            "Once/twice weekly after mock"
          ],
          [
            "3. Daily 3-Task Sprint",
            "Today's Top 3 Targets (Bio/Phy/Chem/Maths) + Done checkbox",
            "2 mins every night before sleep"
          ]
        ]
      },
      "mustRead": {
        "label": "Google Sheets JEE Mock Tracker",
        "href": "/google-sheets-jee-mock-test-tracker-template"
      }
    },
    {
      "heading": "Using Red / Yellow / Green Filters for Instant Sunday Planning",
      "paragraphs": [
        "Every Sunday evening, filter your Master Syllabus Table by 'Confidence = Red' or 'Last Revised > 30 days'—your next week's revision targets appear automatically in 5 seconds!"
      ],
      "formulaBox": {
        "label": "The 5-Minute Maintenance Cap",
        "formula": "Max 5 Mins/Day Updating Notion -> Spend 99% Time Actually Studying!",
        "example": "Don't turn Notion customization into productive procrastination."
      },
      "bullets": [
        {
          "lead": "Prefer Google Sheets If Slow",
          "text": "If Notion feels sluggish or distracting, a 2-tab Google Sheet works just as well."
        },
        {
          "lead": "Use Interactive Calculators Too",
          "text": "Pair your tracker with /tools/jee-neet-backlog-clearance-calculator."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Notion good for tracking JEE syllabus and backlogs?",
      "answer": "Yes—if kept minimal (1 Syllabus table with Theory/PYQ/Revision checkboxes + 1 Mock Log), Notion gives instant visibility into weak Red chapters."
    },
    {
      "question": "What is the biggest mistake students make with Notion study planners?",
      "answer": "Spending hours decorating aesthetic templates instead of solving PYQs—cap Notion setup/updates strictly under 5 minutes daily."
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
  ],
  "officialResources": [
    {
      "label": "Download Free JEE Error Log Template (CSV)",
      "url": "/downloads/jee-error-log-template.csv",
      "note": "Ready for Excel & Google Sheets — tracks error types and 7-day re-attempts.",
      "download": true
    },
    {
      "label": "Download Free JEE Mock Test Analysis Sheet (CSV)",
      "url": "/downloads/jee-mock-test-analysis-template.csv",
      "note": "Track subject accuracy, silly errors, and weekly revision targets.",
      "download": true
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
