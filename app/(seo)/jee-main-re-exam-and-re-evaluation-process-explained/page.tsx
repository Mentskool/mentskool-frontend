import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-re-exam-and-re-evaluation-process-explained",
  "breadcrumbLabel": "JEE Main Re-Exam & Revaluation Rules",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Re-Exam & Revaluation Process Explained",
  "metaDescription": "Official NTA policy on JEE Main revaluation, score verification, and the rare circumstances (power/server outages) when NTA grants a re-test.",
  "keywords": [
    "JEE Main re evaluation process",
    "does NTA recheck JEE Main score",
    "when does NTA grant re exam JEE Main"
  ],
  "h1": "JEE Main Re-Exam & Revaluation Process Explained: Does NTA Recheck Scores?",
  "readTime": "3 min read",
  "quickSummary": "Because JEE Main is a 100% computer-based test (CBT) graded automatically from final answer keys, NTA enforces a strict zero-revaluation policy after final results drop. However, knowing when NTA DOES grant a same-session re-exam for center-wide glitches protects your rights.",
  "sections": [
    {
      "heading": "Re-Evaluation vs Center Re-Exam: Exact NTA Rules (2027)",
      "paragraphs": [
        "Do not expect manual score rechecking after the April CRL comes out—NTA explicitly states in the Information Bulletin that there is NO provision for re-checking or re-evaluation of the final NTA Score."
      ],
      "table": {
        "caption": "NTA Policy on Score Rechecking vs Re-Exam",
        "headers": [
          "Situation",
          "NTA Action / Policy",
          "Student Right"
        ],
        "rows": [
          [
            "Post-Final-Result 'My marks look wrong'",
            "NO re-evaluation / rechecking permitted",
            "Always verify your Response Sheet during Provisional Key window BEFORE final result!"
          ],
          [
            "Center-wide Server Crash / Power Failure",
            "NTA can reschedule affected candidates/center",
            "Document incident with Center Superintendent & file NTA grievance same day!"
          ],
          [
            "Individual Mouse / Monitor Lag (5 mins)",
            "Terminal swapped + timer usually pauses/resumes",
            "Demand immediate terminal swap—don't sit silent for 20 minutes!"
          ]
        ]
      },
      "mustRead": {
        "label": "Technical Glitch During Exam: What to Do",
        "href": "/jee-main-technical-glitch-during-exam-what-to-do"
      }
    },
    {
      "heading": "Why Downloading Your Provisional Response Sheet Is Your Only Safeguard",
      "paragraphs": [
        "Before NTA closes the 2-day provisional window, download your Response Sheet PDF AND calculate your exact raw score manually against the Provisional Key, then compare again when the Final Key releases—so zero discrepancy goes unverified."
      ],
      "formulaBox": {
        "label": "Provisional Verification Rule",
        "formula": "Download Response Sheet PDF + Screenshot Every Challenged Q Before Window Closes!",
        "example": "NTA removes response sheets from the login dashboard right after final results."
      },
      "bullets": [
        {
          "lead": "Keep Session 2 as Built-In Backup",
          "text": "Because JEE Main runs two sessions (Jan & Apr), an unfortunate shift issue in Jan can be cleanly replaced by April."
        },
        {
          "lead": "Report Center Issues in Writing",
          "text": "Never leave an affected exam center without logging an official written complaint."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I apply for re-evaluation or rechecking of my JEE Main result?",
      "answer": "No—NTA strictly specifies in the JEE Main Information Bulletin that no re-evaluation or re-checking request is entertained after the declaration of final results."
    },
    {
      "question": "When does NTA conduct a re-exam for JEE Main?",
      "answer": "NTA only grants a re-test in rare cases of verified center-wide technical failures, severe network outages, or natural/administrative disruptions officially reported by the Center Superintendent."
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
