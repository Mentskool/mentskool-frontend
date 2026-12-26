import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-shift-analysis-morning-vs-afternoon-difficulty",
  "breadcrumbLabel": "Morning vs Afternoon Shift Analysis",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Shift Analysis",
  "metaDescription": "Debunking the JEE Main morning vs afternoon shift myth with NTA percentile data. Understand why an 'easy' shift actually hurts careless students and how normalization works.",
  "keywords": [
    "JEE Main morning vs afternoon shift difficulty",
    "NTA shift normalization marks vs percentile",
    "is morning shift easier in JEE Main",
    "JEE Main shift comparison 2027"
  ],
  "h1": "JEE Main Morning vs Afternoon Shift: Difficulty & Normalization Truth",
  "readTime": "4 min read",
  "quickSummary": "Every JEE Main season, students stress over whether Morning (9 AM–12 PM) or Afternoon (3 PM–6 PM) shifts are easier. NTA data proves two critical facts: difficulty varies randomly across days (not by time of day), AND an easier shift actually requires 30–40 MORE marks for the same 99th percentile!",
  "sections": [
    {
      "heading": "Morning vs Afternoon Shift Reality (2024–2026 NTA Trends)",
      "paragraphs": [
        "NTA uses separate raw-score-to-percentile normalization independently within each shift—meaning your rank depends strictly on how you perform relative to students in YOUR exact shift."
      ],
      "table": {
        "caption": "Easy Shift vs Tough Shift: 99th Percentile Marks Reality",
        "headers": [
          "Shift Difficulty",
          "Typical 99%ile Raw Score",
          "Biggest Risk for Students"
        ],
        "rows": [
          [
            "Easy / Moderate Shift",
            "195 – 225 / 300",
            "High cutoff! Even 3–4 silly mistakes drop you from 99.2 to 97.5%ile"
          ],
          [
            "Balanced Standard Shift",
            "175 – 195 / 300",
            "Fair separation across Physics, Chem & Maths"
          ],
          [
            "Tough / Lengthy Shift",
            "150 – 170 / 300",
            "Students panic over tough Maths & waste time instead of locking Chem/Physics"
          ]
        ]
      },
      "mustRead": {
        "label": "Safe Score for 99 Percentile in JEE Main by Shift",
        "href": "/safe-score-for-99-percentile-in-jee-main-by-shift"
      }
    },
    {
      "heading": "How to Sync Your Biological Clock for Your Assigned Shift",
      "paragraphs": [
        "Once your JEE Main admit card announces Morning (9 AM) or Afternoon (3 PM), immediately shift all your full-length mock tests to that exact 3-hour window for the final 10 days!"
      ],
      "formulaBox": {
        "label": "NTA Percentile Formula",
        "formula": "Percentile = 100 × (Candidates in your shift with raw score ≤ yours) / (Total candidates in your shift)",
        "example": "Because each shift has ~1–1.5 lakh equally distributed candidates, tough shifts reward calm accuracy even at 160/300!"
      },
      "bullets": [
        {
          "lead": "Never Hope for an Easy Shift",
          "text": "Tough shifts are actually better for prepared, calm students because silly-mistake margins are wider."
        },
        {
          "lead": "Afternoon Sleepiness Guard",
          "text": "If allotted the 3–6 PM shift, eat a light lunch at 1 PM and take zero afternoon naps during the final 2 weeks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is the JEE Main morning shift easier than the afternoon shift?",
      "answer": "No! NTA randomizes paper difficulty across all 10 shifts; neither morning nor afternoon is consistently easier or harder."
    },
    {
      "question": "Why does an easier shift require higher marks for 99 percentile?",
      "answer": "Because percentiles are calculated relative to peers in the exact same shift—when questions are easier, everyone scores higher, pushing the 99%ile mark up."
    },
    {
      "question": "How should I prepare once my shift timing is announced?",
      "answer": "Take all final mock tests strictly during your exact allotted 3-hour slot (9 AM–12 PM or 3 PM–6 PM)."
    },
    {
      "question": "Is Session 1 (January) better for scoring high percentile than Session 2 (April)?",
      "answer": "Historically yes, because fewer droppers and board-focused students have reached peak syllabus completion in January."
    },
    {
      "question": "How can Mentskool help me hit 99+ percentile regardless of shift?",
      "answer": "Mentskool IITian mentors train your exam-hall pacing and negative-mark control so you stay calm in both easy and tough shifts."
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
