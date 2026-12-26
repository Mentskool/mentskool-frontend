import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-answer-key-challenge-process-and-fee-refund",
  "breadcrumbLabel": "JEE Main Answer Key Challenge Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Answer Key Challenge Process, Fee (₹200/Q) & Bonus",
  "metaDescription": "Step-by-step guide to challenging the provisional JEE Main answer key on jeemain.nta.nic.in: ₹200 non-refundable fee, proof PDF rules, and bonus marks distribution.",
  "keywords": [
    "JEE Main answer key challenge process",
    "NTA answer key challenge fee refund",
    "JEE Main dropped question bonus marks",
    "how to challenge JEE Main answer key"
  ],
  "h1": "JEE Main Answer Key Challenge Process, Fee & Bonus Rules (2027)",
  "readTime": "4 min read",
  "quickSummary": "Within 2–4 days after JEE Main concludes, NTA releases your recorded Response Sheet and the Provisional Answer Key. Knowing how to accurately cross-check your Question IDs, submit valid NCERT/standard proof within the 48-hour window, and understand NTA's Dropped Question bonus rules protects your percentile.",
  "sections": [
    {
      "heading": "Step-by-Step Answer Key Challenge Process",
      "paragraphs": [
        "NTA opens the challenge window for only 48 hours—always download your Response Sheet PDF immediately before the link expires!"
      ],
      "table": {
        "caption": "NTA Answer Key Challenge & Dropped Question Rules",
        "headers": [
          "Rule / Step",
          "Official NTA Policy",
          "Important Student Note"
        ],
        "rows": [
          [
            "Challenge Fee",
            "₹200 per question challenged",
            "Non-refundable processing fee (even if accepted!)"
          ],
          [
            "Question & Option IDs",
            "Match 11-digit Question ID & Option IDs",
            "Options are shuffled per candidate—NEVER match 'A/B/C/D' letters!"
          ],
          [
            "Dropped MCQ (All wrong)",
            "+4 marks awarded to ALL candidates in that shift",
            "Even if you didn't attempt that MCQ!"
          ],
          [
            "Dropped Numerical Question",
            "+4 marks ONLY to candidates who ATTEMPTED it",
            "Crucial difference from MCQs—always check if attempted"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Shift Analysis: Morning vs Afternoon Difficulty",
        "href": "/jee-main-shift-analysis-morning-vs-afternoon-difficulty"
      }
    },
    {
      "heading": "When Should You Actually Pay ₹200 to Challenge?",
      "paragraphs": [
        "Do NOT challenge a question just because your memory disagrees—verify with a clean NCERT page scan or step-by-step textbook derivation first. Also check if major coaching institutes have already filed challenges for obvious errors."
      ],
      "formulaBox": {
        "label": "Option ID Matching Rule",
        "formula": "Compare Recorded 'Chosen Option ID' vs NTA's 'Correct Option ID'",
        "example": "Because NTA scrambles option order for every student, matching Option 1/2/3/4 blindly will give you a false score!"
      },
      "bullets": [
        {
          "lead": "Save Your Response Sheet",
          "text": "Download and save your Response Sheet PDF on Day 1—NTA removes the link after the challenge window closes."
        },
        {
          "lead": "Two Correct Options",
          "text": "If an MCQ has 2 valid options in the revised key, +4 is given to anyone who marked either correct option."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much is the JEE Main answer key challenge fee per question?",
      "answer": "₹200 per question, and it is non-refundable."
    },
    {
      "question": "Who gets +4 marks if a Numerical Value question is dropped?",
      "answer": "Per NTA policy, +4 marks for a dropped numerical question are awarded ONLY to candidates who attempted that question (unlike dropped MCQs, where all candidates get +4)."
    },
    {
      "question": "How do I calculate my JEE Main raw score from the Response Sheet?",
      "answer": "Match your 11-digit Question ID and Chosen Option ID against NTA's Provisional Key IDs (+4 for right, -1 for wrong)."
    },
    {
      "question": "Do all students in a shift benefit if ONE student's challenge is accepted?",
      "answer": "Yes! Once NTA accepts a correction or drops a question, the Final Answer Key updates for everyone in that shift."
    },
    {
      "question": "How can Mentskool help after my January JEE Main score comes out?",
      "answer": "Mentskool IITian mentors review your shift score 1-on-1 and build your April improvement or JoSAA rank roadmap."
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
