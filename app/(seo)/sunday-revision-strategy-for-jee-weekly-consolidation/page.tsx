import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "sunday-revision-strategy-for-jee-weekly-consolidation",
  "breadcrumbLabel": "Sunday Revision Strategy for JEE",
  "examFocus": "JEE",
  "metaTitle": "Sunday Revision Strategy for JEE",
  "metaDescription": "Turn Sundays into a +40-mark compounding engine for JEE Main & Advanced: 3-hour mock, 90-minute error audit, and Monday–Saturday note consolidation.",
  "keywords": [
    "Sunday revision strategy JEE",
    "weekly revision plan JEE",
    "how to revise on Sunday JEE"
  ],
  "h1": "Sunday Revision Strategy for JEE: The Weekly Consolidation Framework",
  "readTime": "3 min read",
  "quickSummary": "Most JEE aspirants either waste Sunday completely or try to learn brand-new chapters and forget Monday's syllabus by Friday. A structured Sunday consolidation routine locks 100% of your Monday–Saturday learning and prevents backlog buildup.",
  "sections": [
    {
      "heading": "Optimal Hour-by-Hour JEE Sunday Schedule",
      "paragraphs": [
        "Treat Sunday as a zero-new-syllabus day: your only job is testing, auditing mistakes, and compressing the past 6 days into crisp short notes."
      ],
      "table": {
        "caption": "High-ROI Sunday Consolidation Timetable",
        "headers": [
          "Time Block",
          "Activity",
          "Subject / Output",
          "Why It Matters"
        ],
        "rows": [
          [
            "8:30 – 11:30 AM",
            "Full / Cumulative Mock Test (9 AM slot)",
            "PCM under strict CBT timer",
            "Matches official JEE Main morning slot"
          ],
          [
            "12:00 – 1:30 PM",
            "Deep Error Log Audit",
            "Tag Concept vs Silly vs Calculation",
            "Turns 1 mock into +15 marks next week"
          ],
          [
            "2:30 – 5:00 PM",
            "Weekly Active Recall & Short Notes",
            "Mon–Sat chapters without peeking",
            "Cuts forgetting curve by 70%"
          ],
          [
            "5:30 – 7:00 PM",
            "Buffer Backlog Cleanup + Weekly Plan",
            "Pending 15 PYQs + Mon–Sat targets",
            "Zero guilt entering Monday morning"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Analyze JEE Mock Tests Properly",
        "href": "/how-to-analyze-jee-mock-test-properly-step-by-step"
      }
    },
    {
      "heading": "The 6+1 Rule That Stops Forgetting",
      "paragraphs": [
        "Studying new material for 6 days and consolidating on Day 7 beats studying 7 days straight with zero revision—retention after 30 days jumps from ~20% to ~75%."
      ],
      "formulaBox": {
        "label": "Sunday Retention Formula",
        "formula": "6 Days Forward Progress + 1 Day Testing & Compression = Zero Syllabus Decay",
        "example": "Never skip Sunday's 90-minute Error Log review—that single habit separates 99%ilers from 92%ilers."
      },
      "bullets": [
        {
          "lead": "No New Lectures on Sunday",
          "text": "Unless you are clearing a tiny 30-minute backlog clip, keep Sunday lecture-free."
        },
        {
          "lead": "Evening Reset",
          "text": "Take 7:30–9:30 PM completely off for family dinner, music, or a walk so Monday starts fresh."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I take a mock test every Sunday for JEE?",
      "answer": "Yes—even a 90-minute cumulative chapter test early in Class 11, scaling to full 3-hour mocks by Class 12/drop year."
    },
    {
      "question": "How much time should I spend revising vs resting on Sunday?",
      "answer": "Aim for 6 to 7 focused hours (test + error audit + weekly recall) and take Sunday night completely off to recharge."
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
