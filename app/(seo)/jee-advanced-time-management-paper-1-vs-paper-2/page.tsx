import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-time-management-paper-1-vs-paper-2",
  "breadcrumbLabel": "JEE Advanced Paper 1 vs 2 Timing",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Time Management",
  "metaDescription": "Master the 6-hour JEE Advanced marathon (Paper 1 + 2.5h break + Paper 2). Learn subject-cutoff protection, partial marking, and how to beat the Paper 2 afternoon slump.",
  "keywords": [
    "JEE Advanced time management paper 1 vs paper 2",
    "how to manage 2.5 hour break JEE Advanced",
    "subject cutoff strategy JEE Advanced",
    "Paper 2 fatigue JEE"
  ],
  "h1": "JEE Advanced Time Management: Paper 1 vs Paper 2 Strategy",
  "readTime": "4 min read",
  "quickSummary": "JEE Advanced is a 6-hour cognitive marathon: 3 hours of Paper 1 (9 AM–12 PM), a 2.5-hour midday gap, and 3 hours of Paper 2 (2:30 PM–5:30 PM). Many brilliant students score well in Paper 1 and collapse in Paper 2 due to heavy lunches, post-Paper-1 rumination, and fatigue.",
  "sections": [
    {
      "heading": "Paper 1 vs Paper 2: Strategic Differences",
      "paragraphs": [
        "You do NOT need to score 80% in JEE Advanced—scoring ~50% across both papers lands inside Top 1,500 AIR!"
      ],
      "table": {
        "caption": "6-Hour JEE Advanced Day Execution Blueprint",
        "headers": [
          "Window",
          "Action Plan",
          "Critical Rule"
        ],
        "rows": [
          [
            "9:00 AM – 12:00 PM (Paper 1)",
            "First 30 mins per subject = lock safe cutoff marks; then hunt high-value partial marks",
            "Read marking scheme header carefully—it changes every year!"
          ],
          [
            "12:00 PM – 2:30 PM (Break)",
            "Light, non-greasy lunch + 20-min eyes-closed rest; ZERO Paper-1 discussion",
            "NEVER check answers or discuss Paper 1 with friends during the break!"
          ],
          [
            "2:30 PM – 5:30 PM (Paper 2)",
            "Start with fastest/favorite subject to wake up brain; protect accuracy in Multiple Correct",
            "Do not gamble on -2 options out of afternoon fatigue"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Topic-Wise Analysis (2020–2026)",
        "href": "/jee-advanced-topic-wise-analysis-2020-to-2026"
      }
    },
    {
      "heading": "Subject Cutoff Protection in the First 30 Minutes",
      "paragraphs": [
        "Spend the first 25–30 minutes of your weakest subject hunting strictly for 3–4 solvable single-correct or zero-negative integer questions to guarantee crossing the mandatory 8–10 mark subject cutoff."
      ],
      "formulaBox": {
        "label": "Partial Marking Discipline",
        "formula": "In +4 / -2 Multiple Correct: 2 certain options = +2 Safe Marks!",
        "example": "Never guess a shaky 3rd option if it risks turning +2 into -2 (a 4-mark swing!)."
      },
      "bullets": [
        {
          "lead": "Practice Full 6-Hour Sundays",
          "text": "Simulate exact 9–12 and 2:30–5:30 dual papers at least 6–8 times before exam day."
        },
        {
          "lead": "Carry Electrolyte Water",
          "text": "Stay hydrated during the afternoon paper to keep mental sharpness high."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should I eat between Paper 1 and Paper 2 of JEE Advanced?",
      "answer": "Eat a light, easily digestible meal (like fruits, idli, or light dal-rice/sandwich)—avoid heavy fried/oily food that causes 3 PM drowsiness."
    },
    {
      "question": "Should I discuss Paper 1 questions during the 2.5-hour break?",
      "answer": "Never! Discovering one silly mistake in Paper 1 ruins focus for Paper 2, which counts for 50% of your rank."
    },
    {
      "question": "How much time per subject in a 3-hour JEE Advanced paper?",
      "answer": "Roughly 50–55 mins Chemistry, 60 mins Physics, and 65–70 mins Maths, leaving no time wasted on hopeless setups."
    },
    {
      "question": "How can Mentskool help me prepare for JEE Advanced?",
      "answer": "Mentskool pairs you 1:1 with top 500 IIT rankers who train your dual-paper stamina and partial-marking judgment."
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
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
