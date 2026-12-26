import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-time-management-30-questions-per-hour-drill",
  "breadcrumbLabel": "JEE Time Management 30 Qs/Hr Drill",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Time Management",
  "metaDescription": "Build exam-hall speed for JEE Main with the 30-questions-per-hour drill. Learn optimal Chemistry-Physics-Maths time allocation and Two-Pass question triage.",
  "keywords": [
    "JEE Main time management 30 questions per hour",
    "PCM time split JEE Main",
    "how to increase speed in JEE Main",
    "two pass strategy JEE"
  ],
  "h1": "JEE Main Time Management: The 30-Questions-Per-Hour Drill",
  "readTime": "3 min read",
  "quickSummary": "With 75 scored questions in 180 minutes, JEE Main gives you an average of 2.4 minutes per question—but Maths routinely takes 3–4 minutes each! To survive without rushing, you must train Chemistry at 40+ questions/hour so Maths gets the extra 25 minutes it needs.",
  "sections": [
    {
      "heading": "Optimal 180-Minute PCM Time Allocation",
      "paragraphs": [
        "Never give 60 minutes equally to Chemistry, Physics, and Maths—Chemistry is 2x faster than Maths!"
      ],
      "table": {
        "caption": "Topper 180-Minute JEE Main Time Split",
        "headers": [
          "Subject",
          "Target Questions",
          "Ideal Time Budget",
          "Speed Rate"
        ],
        "rows": [
          [
            "Chemistry (First)",
            "22–25 Qs",
            "35 – 42 Minutes",
            "~38–42 Qs / hour"
          ],
          [
            "Physics (Second)",
            "20–24 Qs",
            "55 – 65 Minutes",
            "~22–25 Qs / hour"
          ],
          [
            "Mathematics (Third)",
            "14–18 Qs",
            "70 – 80 Minutes",
            "~12–15 Qs / hour"
          ],
          [
            "Pass-2 Review Buffer",
            "4–6 Marked Qs",
            "10 – 15 Minutes",
            "Verify numericals & marked Qs"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Exam-Day Mistakes to Avoid",
        "href": "/jee-main-exam-day-mistakes-to-avoid"
      }
    },
    {
      "heading": "How to Run the Weekly 30-Questions-Per-Hour Speed Drill",
      "paragraphs": [
        "Pick 30 mixed PYQs (15 Chem + 15 Physics, or 30 single-subject Qs) and force yourself to finish inside 60 minutes—zero pausing on ego problems!"
      ],
      "formulaBox": {
        "label": "2.5-Minute Skip Rule",
        "formula": "If a question has no clear path at 120 seconds (150s in Maths) → Mark & Move On!",
        "example": "Protecting 15 minutes for easy Pass-2 questions is worth far more than stubbornly fighting one messy integral."
      },
      "bullets": [
        {
          "lead": "Scan Numericals Early",
          "text": "In each subject's 5 Numerical Value questions, pick the cleanest 3–4 first instead of solving in order."
        },
        {
          "lead": "Avoid Clock-Watching Every Q",
          "text": "Check the screen timer only every 15 questions (or at subject switches)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much time should I spend on Chemistry in JEE Main?",
      "answer": "Aim for 35 to 42 minutes for all 25 Chemistry questions so you preserve 70–80 minutes for Maths."
    },
    {
      "question": "What is the Two-Pass strategy?",
      "answer": "Pass 1 locks all easy/medium questions under 2 minutes each; Pass 2 returns calmly to marked lengthier problems."
    },
    {
      "question": "How do I speed up JEE Main Mathematics?",
      "answer": "Prioritize Vectors, 3D, Matrices, Stats, and Definite Integration in Pass 1 before touching lengthy Coordinate or Conic algebra."
    },
    {
      "question": "How can Mentskool help fix my exam pacing?",
      "answer": "Mentskool IITian mentors audit your question-by-question time logs on mocks 1-on-1."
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
