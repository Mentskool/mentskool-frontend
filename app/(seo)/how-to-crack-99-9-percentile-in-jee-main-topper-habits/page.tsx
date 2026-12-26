import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-crack-99-9-percentile-in-jee-main-topper-habits",
  "breadcrumbLabel": "99.9 Percentile Topper Habits",
  "examFocus": "JEE",
  "metaTitle": "How to Crack 99.9 Percentile in JEE Main",
  "metaDescription": "Inside the daily habits, 250+ score math, zero-silly-error discipline, and 100% syllabus depth required for 99.9 percentile (Top 1,500 AIR) in JEE Main.",
  "keywords": [
    "99.9 percentile JEE Main",
    "250+ marks in JEE Main",
    "JEE Main topper habits"
  ],
  "h1": "How to Crack 99.9 Percentile in JEE Main: Top 0.1% Habits & Routine",
  "readTime": "3 min read",
  "quickSummary": "Crossing 99.9 percentile (~245–265+ marks out of 300) puts you in the top ~1,200–1,500 candidates nationwide—unlocking CSE at top NITs and IIIT Hyderabad. At this level, there is zero room for skipped chapters or careless arithmetic.",
  "sections": [
    {
      "heading": "99.9 Percentile Score Architecture & Accuracy Standards",
      "paragraphs": [
        "To hit 250+, you need roughly 63–66 net correct answers out of 75—meaning you must attempt ~68–70 questions with 94%+ accuracy."
      ],
      "table": {
        "caption": "Subject Targets for 99.9 Percentile (250–265 Marks)",
        "headers": [
          "Subject",
          "Target Score",
          "Time Budget",
          "Non-Negotiable Standard"
        ],
        "rows": [
          [
            "Chemistry",
            "88 – 96 / 100",
            "30 – 35 mins",
            "100% NCERT + zero Organic mechanism slips"
          ],
          [
            "Physics",
            "88 – 96 / 100",
            "50 – 55 mins",
            "Every formula + graph + edge case mastered"
          ],
          [
            "Mathematics",
            "72 – 84 / 100",
            "80 – 90 mins",
            "High-speed algebra + clean integration without calculation errors"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Time Management Paper 1 vs 2",
        "href": "/jee-advanced-time-management-paper-1-vs-paper-2"
      }
    },
    {
      "heading": "Five Habits That Separate 99.9%ilers From 99.0%ilers",
      "paragraphs": [
        "Top 0.1% students solve standard JEE Main problems in their head before writing step 1, verify boundary values on symbolic answers, and keep a razor-sharp Mistake Notebook even when scoring 230+."
      ],
      "formulaBox": {
        "label": "Top 0.1% Accuracy Standard",
        "formula": "66 Correct + 3 Wrong = 261 / 300 (<= 3 Errors Across All 3 Hours)",
        "example": "At 250+, every single silly -5 swing (losing +4 and getting -1) costs 150+ ranks."
      },
      "bullets": [
        {
          "lead": "Zero Left-Out Chapters",
          "text": "Never skip 'small' topics like Semiconductors, Statistics, Biomolecules, or Error Analysis—they are guaranteed +4s."
        },
        {
          "lead": "Train With JEE Advanced Logic",
          "text": "Solving medium JEE Advanced problems makes JEE Main Physics & Maths feel routine and slow-motion."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many marks are needed for 99.9 percentile in JEE Main?",
      "answer": "Typically 245 to 270 marks out of 300, depending on the toughness of your specific shift."
    },
    {
      "question": "Can I reach 99.9 percentile if my Maths is around 65 marks?",
      "answer": "Only if Chemistry and Physics are both 92–96+; ideally target 75+ in Maths alongside 90+ in Chemistry and Physics."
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
