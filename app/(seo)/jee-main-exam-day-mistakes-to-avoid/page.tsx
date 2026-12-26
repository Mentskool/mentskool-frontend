import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-exam-day-mistakes-to-avoid",
  "breadcrumbLabel": "JEE Main Exam-Day Mistakes",
  "examFocus": "JEE",
  "metaTitle": "10 JEE Main Exam-Day Mistakes to Avoid",
  "metaDescription": "Don't throw away 25+ marks on JEE Main exam day! Avoid these 10 common CBT blunders: ego battles, 'Save & Next' slips, wrong rough-sheet layout, and morning panic.",
  "keywords": [
    "JEE Main exam day mistakes to avoid",
    "CBT exam mistakes JEE Main",
    "negative marking traps JEE",
    "JEE Main exam hall tips"
  ],
  "h1": "10 JEE Main Exam-Day Mistakes That Cost 25+ Marks (And How to Avoid Them)",
  "readTime": "3 min read",
  "quickSummary": "Every year, thousands of well-prepared students score 30 marks below their potential simply due to preventable exam-hall blunders. Avoiding ego battles on tough questions, mastering the NTA CBT color palette, and keeping a neat rough pad instantly protects +20 to +30 marks.",
  "sections": [
    {
      "heading": "Top 6 Exam-Hall Mistakes & Instant Preventions",
      "paragraphs": [
        "Your behavior in the first 15 minutes and final 15 minutes determines whether you beat your mock average or choke under pressure."
      ],
      "table": {
        "caption": "Critical JEE Main Exam-Day Blunders vs Smart Protocol",
        "headers": [
          "Exam-Day Mistake",
          "Marks Lost",
          "Smart Topper Protocol"
        ],
        "rows": [
          [
            "Fighting a 5-min Ego Question early",
            "-15 to -25 Marks (time drain)",
            "Strict 2.5-min cap: Mark for Review & move on immediately"
          ],
          [
            "Clicking 'Mark for Review' WITHOUT Saving",
            "0 Marks if unanswered",
            "Note: 'Answered & Marked for Review' IS evaluated; unanswered is NOT"
          ],
          [
            "Wild guessing in final 5 minutes",
            "-8 to -15 Marks",
            "Only attempt numericals/MCQs with ≥ 50% eliminated options"
          ],
          [
            "Messy diagonal rough sheets",
            "-10 Marks (dropped minus signs)",
            "Divide every scribble page into neat numbered boxes"
          ],
          [
            "Checking difficult Maths section first",
            "Triggers panic across Physics/Chem",
            "Start with your strongest, fastest subject (usually Chemistry)"
          ]
        ]
      },
      "mustRead": {
        "label": "Final 48 Hours Exam Readiness Checklist (JEE & NEET)",
        "href": "/final-48-hours-exam-readiness-checklist-jee-neet"
      }
    },
    {
      "heading": "Mastering the NTA CBT Interface Before Exam Day",
      "paragraphs": [
        "Practice on official NTA CBT-style mocks so 'Save & Next', 'Clear Response', and 'Marked for Review' feel automatic."
      ],
      "formulaBox": {
        "label": "First-15-Minute Rule",
        "formula": "Hunt 6–8 Easy Guaranteed Questions First to Build Momentum",
        "example": "Locking +24 to +32 marks in the opening 15 minutes calms exam nerves immediately."
      },
      "bullets": [
        {
          "lead": "Check Rough Pad Request Early",
          "text": "Ask the invigilator for an extra scribble pad BEFORE your current one is 100% full."
        },
        {
          "lead": "Skip Pre-Exam Hall Chatter",
          "text": "Ignore nervous peers discussing scary formulas outside the test center gate."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are questions marked 'Answered and Marked for Review' evaluated in JEE Main?",
      "answer": "Yes! Per NTA rules, any question that is 'Answered & Marked for Review' WILL be evaluated unless you clear the response."
    },
    {
      "question": "Which subject should I attempt first in JEE Main?",
      "answer": "Most top rankers start with Chemistry (35–40 mins) to bank fast marks, move to Physics (60–65 mins), and finish with Maths (75–80 mins)."
    },
    {
      "question": "What should I do if the first 3 questions in a section look super tough?",
      "answer": "Skip them calmly without panicking—NTA randomizes question order, so easy +4 questions are often sitting at Q10–Q20!"
    },
    {
      "question": "How can Mentskool help build exam-day composure?",
      "answer": "Mentskool IITian mentors run timed mock-audit drills 1-on-1 to lock your personal question-triage rhythm."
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
      "label": "Download Free JEE Error Log Template (CSV)",
      "url": "/downloads/jee-error-log-template.csv",
      "note": "Ready for Excel & Google Sheets — tracks error types and 7-day re-attempts.",
      "download": true
    },
    {
      "label": "Download Free JEE Mock Test Analysis Sheet (CSV)",
      "url": "/downloads/jee-mock-test-analysis-template.csv",
      "note": "Track subject accuracy, silly errors, and weekly revision targets.",
      "download": true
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
