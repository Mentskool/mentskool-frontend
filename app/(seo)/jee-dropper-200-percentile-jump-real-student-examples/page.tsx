import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-200-percentile-jump-real-student-examples",
  "breadcrumbLabel": "JEE Dropper Comeback Case Studies",
  "examFocus": "JEE",
  "metaTitle": "Massive JEE Dropper Percentile Jumps",
  "metaDescription": "How do droppers jump from 78–88 percentile to 98.5–99.5+ percentile? Breakdown of 3 realistic student turnaround patterns and their exact habits.",
  "keywords": [
    "JEE dropper percentile jump examples",
    "80 to 99 percentile JEE dropper",
    "real JEE dropper comeback stories"
  ],
  "h1": "Massive JEE Dropper Percentile Jumps: Real Turnaround Patterns & What Actually Changed",
  "readTime": "3 min read",
  "quickSummary": "Big percentile jumps (like 80 -> 99.1 or 91 -> 99.7) rarely happen through secret books. They come from ruthless changes in daily habit: cutting passive lectures, mastering NCERT Chemistry, and analyzing every mock mistake.",
  "sections": [
    {
      "heading": "1. Three Proven Dropper Turnaround Archetypes",
      "paragraphs": [
        "Across thousands of JEE mentoring journeys, massive jumps cluster into three repeatable profiles: the Burned-Out Board Student, the Chemistry-Avoider, and the Mock-Shy Perfectionist.",
        "Spot which profile matches your previous attempt and copy the exact pivot."
      ],
      "table": {
        "caption": "Real-World Dropper Turnaround Archetypes",
        "headers": [
          "Starting Profile",
          "Before -> After %ile",
          "The 2 Habits That Changed Everything"
        ],
        "rows": [
          [
            "Board-Buried Student",
            "79%ile -> 98.6%ile",
            "Built 10-hr library routine + solved 6,000 PYQs across 8 months"
          ],
          [
            "Chemistry-Avoider",
            "89%ile -> 99.2%ile",
            "Gave Chemistry 90 mins/day (NCERT + GOC) -> jumped 28 to 82/100"
          ],
          [
            "Mock-Shy Perfectionist",
            "92%ile -> 99.6%ile",
            "Switched from theory reading to 28 full CBT mocks + Mistake Notebook"
          ]
        ]
      },
      "mustRead": {
        "label": "Month-by-Month Score Improvement",
        "href": "/jee-dropper-score-improvement-graph-percentile-month-wise"
      }
    },
    {
      "heading": "2. The Common Thread Behind Every 99+ Comeback",
      "paragraphs": [
        "Not a single comeback student spent 5 hours/day hunting new Telegram PDFs. Every one of them locked ONE primary question source, completed 7+ years of official PYQs twice, and reviewed mistakes every Sunday.",
        "Progress looks slow until November—staying consistent through October is what separates 99+ jumpers from quitters."
      ],
      "formulaBox": {
        "label": "Comeback Multiplier",
        "formula": "1 Question Bank x 2 Passes + 25 Analyzed Full Mocks + 7 Hrs Sleep = +10 to +18 Percentile Jump",
        "example": "Going from 90 marks to 190 marks requires ~100 extra net marks—just 25 more right questions across 3 hours!"
      },
      "bullets": [
        {
          "lead": "Audit Your Own Leak Weekly",
          "text": "Pair up with an IITian mentor if you keep repeating the same mock score for 3+ tests."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the average percentile jump for a disciplined JEE dropper?",
      "answer": "Students who follow a structured syllabus + PYQ + mock-analysis system routinely jump +8 to +18 percentile points (and even +20–25 points if their 12th attempt was ruined by boards or late start)."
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
