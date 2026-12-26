import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-recover-from-long-study-break-during-jee",
  "breadcrumbLabel": "Restart After Long Study Break",
  "examFocus": "JEE",
  "metaTitle": "How to Recover from a Long Study Break During JEE (Restart",
  "metaDescription": "Lost 2 to 6 weeks due to illness, burnout, or family events? Use this 10-day ramp-up protocol to restart JEE preparation cleanly without quitting.",
  "keywords": [
    "recover from long study break JEE",
    "restart JEE preparation after gap",
    "missed weeks of JEE study"
  ],
  "h1": "How to Recover from a Long Study Break During JEE (Restart Without Panic)",
  "readTime": "3 min read",
  "quickSummary": "After 2 to 6 weeks of zero study—whether from illness, boards, or burnout—the hardest part is the crushing guilt that makes you delay restarting for another week. Forget trying to 'cover everything in 3 days' and follow this calm 10-day ramp-up.",
  "sections": [
    {
      "heading": "10-Day Gentle Ramp-Up Schedule (Zero Burnout)",
      "paragraphs": [
        "Jumping straight from 0 hours to 13 hours on Day 1 causes an immediate Day-3 crash. Build back up from 4 hours to 9+ hours over 10 days."
      ],
      "table": {
        "caption": "10-Day Post-Break Restart Ladder",
        "headers": [
          "Days",
          "Daily Hours",
          "What to Study",
          "Goal"
        ],
        "rows": [
          [
            "Days 1 – 3",
            "4 – 5 hrs",
            "Revise 2 favorite chapters + short notes only",
            "Rebuild desk habit without frustration"
          ],
          [
            "Days 4 – 6",
            "6 – 7 hrs",
            "1 backlog chapter/day + 30 easy/medium PYQs",
            "Restore problem-solving confidence"
          ],
          [
            "Days 7 – 10",
            "8 – 9 hrs",
            "Resume full PCM routine + Sunday mini-test",
            "Back to normal steady cruise"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Backlog Clearance Calculator",
        "href": "/tools/jee-neet-backlog-clearance-calculator"
      }
    },
    {
      "heading": "Triaging Missed Chapters Without Trying to Do Everything at Once",
      "paragraphs": [
        "List every missed topic in a 2-column table: 'Prerequisite for Next Chapters' (do first via concise one-shots) vs 'Standalone Chapters' (slot 1 per weekend)."
      ],
      "formulaBox": {
        "label": "Restart Momentum Formula",
        "formula": "Forgive Lost Weeks + 4 Easy Hours Day 1 + Triage Prerequisites = Full Recovery",
        "example": "One clean 4-hour restart today beats seven days of guilty planning."
      },
      "bullets": [
        {
          "lead": "Do Prerequisites First",
          "text": "Catch up on GOC, Mole Concept, Vectors, or Calculus basics before touching advanced modules."
        },
        {
          "lead": "Skip Old Full-Length Recordings",
          "text": "Use crisp revision notes + PYQs for missed standalone chapters instead of 40 hours of backlog videos."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I restart JEE prep after wasting 1 month?",
      "answer": "Start with 4–5 hours of familiar revision for 3 days, triage missed chapters by prerequisite priority, and scale back to 8–9 hours over 10 days."
    },
    {
      "question": "Should I watch every missed 2-hour coaching lecture?",
      "answer": "No—watch full lectures only for core prerequisite topics; use concise notes and solved PYQs for standalone chapters."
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
