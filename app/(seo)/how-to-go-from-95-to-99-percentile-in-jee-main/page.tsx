import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-go-from-95-to-99-percentile-in-jee-main",
  "breadcrumbLabel": "95 to 99 Percentile Plateau Fix",
  "examFocus": "JEE",
  "metaTitle": "How to Go from 95 to 99 Percentile in JEE Main (Breaking the",
  "metaDescription": "Stuck around 120–145 marks (95–97 percentile)? Learn how to add +50 marks to cross 185–200 (99+ percentile) via Maths triage, Inorganic speed, and negative-mark elimination.",
  "keywords": [
    "95 to 99 percentile JEE Main",
    "how to break 95 percentile plateau",
    "increase marks from 130 to 190 JEE"
  ],
  "h1": "How to Go from 95 to 99 Percentile in JEE Main (Breaking the Plateau)",
  "readTime": "3 min read",
  "quickSummary": "Jumping from 95 percentile (~130 marks) to 99 percentile (~185–200 marks) is harder than jumping from 60 to 95 because your basics already work. Crossing 99 percentile requires surgical error reduction, 35-minute Chemistry speed, and pushing Maths from 30 to 55+ marks.",
  "sections": [
    {
      "heading": "Where the Extra +55 Marks Actually Come From",
      "paragraphs": [
        "Audit your last 3 mocks: students at 95 percentile almost always lose 20–25 marks to silly negatives and leave 30 marks on the table in medium Maths and Physics."
      ],
      "table": {
        "caption": "95%ile vs 99%ile Score Breakdown",
        "headers": [
          "Subject",
          "95%ile (~130 Marks)",
          "99%ile (~190 Marks)",
          "Exact Upgrade Lever"
        ],
        "rows": [
          [
            "Chemistry",
            "50 – 55 marks",
            "72 – 80 marks",
            "Zero NCERT Inorganic slips + 35-min finish time"
          ],
          [
            "Physics",
            "48 – 55 marks",
            "70 – 78 marks",
            "Formula accuracy in Optics, EMI, Rotational, Fluids"
          ],
          [
            "Mathematics",
            "25 – 32 marks",
            "48 – 56 marks",
            "75–80 min budget + Calculus, Conics & Algebra speed"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Time Management 30 Qs/Hr Drill",
        "href": "/jee-main-time-management-30-questions-per-hour-drill"
      }
    },
    {
      "heading": "Three Specific Habits That Break the 95-Percentile Ceiling",
      "paragraphs": [
        "First, compress Chemistry under 38 minutes so Maths gets 75+ minutes. Second, review your Error Log 24 hours before every mock. Third, practice Mixed-Topic 25-Q timed sets in Maths instead of chapter-wise comfort solving."
      ],
      "formulaBox": {
        "label": "99 Percentile Target Equation",
        "formula": "Chemistry (76) + Physics (72) + Maths (48) = 196 / 300 (~99.1–99.4 %ile)",
        "example": "Notice you still don't need 80 in Maths—48–56 marks in Maths paired with 75+ in Phy & Chem clears 99%ile comfortably."
      },
      "bullets": [
        {
          "lead": "Kill Silly Negative Marks",
          "text": "Drop wrong answers from 10–12 per paper down to <= 4 per paper (+20 marks instant gain)."
        },
        {
          "lead": "Audit 2024–2026 Tough Shifts",
          "text": "Solve the hardest JEE Main shifts of 2024–2026 to build composure under calculation pressure."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many marks are required for 99 percentile in JEE Main?",
      "answer": "Across recent JEE Main sessions, 99 percentile typically falls between 175 and 205 marks out of 300 depending on shift difficulty."
    },
    {
      "question": "Why do students get stuck at 95–97 percentile?",
      "answer": "Usually due to spending 55+ minutes on Chemistry, losing 20+ marks in negative marking, and running out of time in Mathematics."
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
