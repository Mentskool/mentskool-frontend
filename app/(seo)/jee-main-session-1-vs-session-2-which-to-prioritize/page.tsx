import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-session-1-vs-session-2-which-to-prioritize",
  "breadcrumbLabel": "JEE Session 1 vs Session 2 Strategy",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Session 1 (January) vs Session 2 (April)",
  "metaDescription": "Data-backed case for targeting Session 1 (January) as your #1 peak—lower marks for 99%ile, zero CBSE board clash, and 3 extra months for JEE Advanced.",
  "keywords": [
    "JEE Main January vs April attempt",
    "Session 1 vs Session 2 which is easier",
    "marks vs percentile Jan vs Apr JEE"
  ],
  "h1": "JEE Main Session 1 (January) vs Session 2 (April): Which Should You Prioritize?",
  "readTime": "3 min read",
  "quickSummary": "Every year, students tell themselves 'January is just a free—I'll peak in April.' That single mindset costs millions of ranks! Historically, January (Session 1) consistently requires 15 to 25 FEWER marks for 99 percentile than April—and frees up Feb–May completely for Class 12 boards and JEE Advanced.",
  "sections": [
    {
      "heading": "January (Session 1) vs April (Session 2) Comparison",
      "paragraphs": [
        "By April, droppers and CBSE Class 12 students have finished 100% syllabus—pushing 99 percentile thresholds noticeably higher across almost every shift."
      ],
      "table": {
        "caption": "Session 1 (Jan) vs Session 2 (Apr) Reality",
        "headers": [
          "Factor",
          "Session 1 (January)",
          "Session 2 (April)"
        ],
        "rows": [
          [
            "Marks Needed for 99 %ile",
            "Noticeably LOWER (~15–25 marks lower avg)",
            "HIGHER due to full-syllabus preparedness"
          ],
          [
            "Class 12 Board Pressure",
            "Manageable pre-board gap",
            "Right after/alongside CBSE & State boards"
          ],
          [
            "JEE Advanced Prep Window",
            "Securing 99%ile in Jan gives 4 FULL months for Adv!",
            "Leaves only ~5–6 weeks before JEE Advanced"
          ],
          [
            "Strategic Role",
            "YOUR PRIMARY ALL-OUT TARGET",
            "Backup / Second-gear upgrade shot"
          ]
        ]
      },
      "mustRead": {
        "label": "Recover From Failed JEE January Attempt",
        "href": "/how-to-recover-from-failed-jee-main-january-attempt"
      }
    },
    {
      "heading": "What If Your Syllabus Is Only 75% Done in January?",
      "paragraphs": [
        "Still treat January like your final exam! 75% of the syllabus mastered cleanly with 2019–2026 PYQs easily scores 97–98.5 percentile in January—giving you massive psychological peace before February boards and April's final push."
      ],
      "formulaBox": {
        "label": "The January Peak Rule",
        "formula": "Lock 98.5–99+%ile in January -> Spend Feb–May Purely on Boards + JEE Advanced / BITSAT!",
        "example": "Even if you only improve slightly in April, your higher January score stays locked automatically."
      },
      "bullets": [
        {
          "lead": "Give Both Sessions Always",
          "text": "Always appear in both January and April—zero downside since NTA takes your best overall score."
        },
        {
          "lead": "Don't Wait Until Jan 10 for Mocks",
          "text": "Start full 3-hour CBT mocks by late November."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is it easier to score 99 percentile in JEE Main January or April?",
      "answer": "Historically, Session 1 (January) requires 15 to 25 fewer raw marks for 99 percentile because fewer candidates have fully revised 100% of the syllabus compared to April."
    },
    {
      "question": "Does appearing in Session 1 reduce my remaining JEE attempts?",
      "answer": "No—Session 1 and Session 2 of the same calendar year count together as one academic year out of your 3-year eligibility window."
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
