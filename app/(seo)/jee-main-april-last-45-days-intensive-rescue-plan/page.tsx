import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-april-last-45-days-intensive-rescue-plan",
  "breadcrumbLabel": "JEE April 45-Day Rescue Plan",
  "examFocus": "JEE",
  "metaTitle": "JEE Main April Last 45 Days Intensive Rescue Plan",
  "metaDescription": "Follow this day-by-day 45-day intensive rescue plan for JEE Main Session 2 (April). Includes 12-hour daily schedule, high-yield PCM chapters, and mock cadence.",
  "keywords": [
    "JEE Main April last 45 days plan",
    "45 day rescue plan JEE Main",
    "JEE Session 2 timetable",
    "high weightage chapters last 45 days JEE"
  ],
  "h1": "JEE Main April Last 45 Days: Intensive Rescue Plan & Timetable",
  "readTime": "3 min read",
  "quickSummary": "With just 45 days remaining before JEE Main Session 2, perfectionism is your worst enemy. You cannot master every corner of the syllabus in 6 weeks—instead, this structured 45-day sprint locks the top 60% of high-yield PCM chapters responsible for 80% of marks.",
  "sections": [
    {
      "heading": "45-Day 3-Phase Execution Calendar",
      "paragraphs": [
        "Divide your final 45 days into three crisp 15-day blocks: High-Yield Locking, PYQ Speed Conditioning, and Full-Mock Shift Simulation."
      ],
      "table": {
        "caption": "45-Day JEE Main Session 2 Sprint Calendar",
        "headers": [
          "Days",
          "Phase",
          "Daily Split (11–12 Hours)",
          "Core Target"
        ],
        "rows": [
          [
            "Days 1–15",
            "High-Yield Chapter Lock",
            "4h Chem + 4h Physics + 3h Maths + 1h Formulas",
            "Finish top 25 highest-ROI PCM chapters + 2022–2026 PYQs"
          ],
          [
            "Days 16–30",
            "Timed PYQ & Alternate-Day Mocks",
            "3-hr Mock (alt days) + 3h Error Audit + 5h Weak Fixes",
            "Cut silly mistakes in half; hit 150–180+ consistently"
          ],
          [
            "Days 31–45",
            "Shift Simulation & Rapid Recall",
            "Daily morning/afternoon mock + NCERT & Formula cards",
            "Peak exam temperament & zero new confusing material"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Recover From a Failed JEE Main January Attempt",
        "href": "/how-to-recover-from-failed-jee-main-january-attempt"
      }
    },
    {
      "heading": "Top 15 High-ROI Chapters to Prioritize in 45 Days",
      "paragraphs": [
        "Focus strictly on chapters that take 1–2 days to revise yet guarantee 4–8 marks per shift."
      ],
      "formulaBox": {
        "label": "80/20 Marks Rule",
        "formula": "25 High-ROI Chapters ≈ 170–200 Marks in JEE Main",
        "example": "Modern Physics, Semiconductors, Current, Thermo, Chemical Bonding, Coordination, Electrochemistry, GOC, Vectors, 3D, Matrices, Stats & Definite Integration!"
      },
      "bullets": [
        {
          "lead": "Use 2022–2026 PYQs Only",
          "text": "Skip giant 300-question coaching sheets—solve recent shift PYQs under a stopwatch."
        },
        {
          "lead": "Protect 7 Hours Sleep",
          "text": "Exhausted brains make silly arithmetic slips; never sacrifice sleep in the final 45 days."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is 45 days enough to clear JEE Main cutoff or hit 97+ percentile?",
      "answer": "Yes, if you focus strictly on the top 25 high-ROI chapters, NCERT Chemistry, and 2022–2026 official PYQs."
    },
    {
      "question": "Should I watch long 8-hour one-shot videos in the last 45 days?",
      "answer": "Only for unstudied high-yield chapters; spend 70% of your time solving timed PYQs, not passively watching videos."
    },
    {
      "question": "How many full mocks should I take in the last 15 days?",
      "answer": "Take 5 to 7 full-length mocks in your exact allotted shift window, leaving the final 2 days light for formula revision."
    },
    {
      "question": "How can Mentskool help during a 45-day crunch?",
      "answer": "Mentskool IITian mentors give you daily accountability and cut out low-yield clutter so every hour counts."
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
