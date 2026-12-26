import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-wrong-answer-key-by-nta-past-instances",
  "breadcrumbLabel": "NTA Wrong Answer Key History",
  "examFocus": "JEE",
  "metaTitle": "Wrong Answer Keys by NTA in JEE Main",
  "metaDescription": "Look at recurring types of NTA JEE Main provisional key errors and dropped questions—and how final keys affect shift percentiles.",
  "keywords": [
    "wrong answer key by NTA JEE Main",
    "NTA dropped questions JEE Main history",
    "bonus marks JEE Main dropped question"
  ],
  "h1": "Wrong Answer Keys by NTA in JEE Main: Past Instances & How Scores Adjust",
  "readTime": "3 min read",
  "quickSummary": "Across 10 to 20 shifts per JEE Main session, it is completely normal for NTA's provisional answer key to contain a handful of calculation typos, ambiguous numerical rounding, or dropped questions. Knowing how NTA's final key recalculates dropped questions keeps post-exam anxiety in check.",
  "sections": [
    {
      "heading": "Common NTA Key Error Patterns & Dropped-Question Scoring Rules",
      "paragraphs": [
        "Remember: even when NTA drops a question in your shift, everybody in that same shift shares the exact same recalculation—so relative percentile inside your shift stays fair!"
      ],
      "table": {
        "caption": "How NTA Resolves Defective Questions in Final Key",
        "headers": [
          "Defect Category",
          "NTA Resolution",
          "Score Impact in Shift"
        ],
        "rows": [
          [
            "All 4 options wrong / Broken stem (MCQ)",
            "Question DROPPED in Final Key",
            "Full +4 marks awarded to ALL candidates in that shift (Verify 2027 bulletin!)"
          ],
          [
            "Numerical Value Question broken/ambiguous",
            "Question DROPPED (or dual values accepted)",
            "In recent NTA rules, dropped Numericals grant +4 ONLY to those who attempted it (check 2027 exact rule!)"
          ],
          [
            "Wrong Option marked in Provisional Key",
            "Corrected to right Option ID in Final Key",
            "Swings +5 marks (+4 gained, -1 removed) for those who solved right"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Answer Key Objection Tips",
        "href": "/jee-main-answer-key-objection-success-rate-and-tips"
      }
    },
    {
      "heading": "Don't Spiral Over Viral Unofficial Coaching Keys on Exam Evening!",
      "paragraphs": [
        "Coaching memory-based answer keys released 3 hours after your shift frequently misremember signs, numerical options, or conditions—causing pointless panic! Wait calmly for NTA's official Response Sheet before tallying your score."
      ],
      "formulaBox": {
        "label": "Provisional-to-Final Rule",
        "formula": "Check Memory Keys Lightly -> Wait for Official NTA Response Sheet -> Verify Final Key PDF",
        "example": "Also note that dropped-question rules for MCQs vs Section B Numericals can differ slightly—read the 2027 bulletin!"
      },
      "bullets": [
        {
          "lead": "Focus on April Immediately",
          "text": "Never burn 10 days arguing over 1 ambiguous January question—start April/Advanced prep the next morning."
        },
        {
          "lead": "Keep Official Final Key PDF",
          "text": "Always cross-check NTA's 'Final Answer Key' PDF before calculating your raw score."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do all students get bonus marks if a question is dropped in JEE Main?",
      "answer": "Under recent NTA Information Bulletins, for dropped Section A MCQs full +4 marks are awarded to all candidates in that shift, whereas for dropped Section B Numericals +4 is typically awarded to candidates who attempted the question (always verify the exact 2027 bulletin rule)."
    },
    {
      "question": "Why do coaching memory-based keys differ from NTA's official key?",
      "answer": "Memory-based questions reconstructed by students right after the exam often miss subtle conditions or constants, leading to temporary key mismatches."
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
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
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
