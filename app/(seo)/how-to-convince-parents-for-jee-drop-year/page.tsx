import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-convince-parents-for-jee-drop-year",
  "breadcrumbLabel": "Convincing Parents for JEE Drop Year",
  "examFocus": "JEE",
  "metaTitle": "How to Convince Parents for a JEE Drop Year",
  "metaDescription": "Want to take a drop year for IIT/NIT but parents are hesitant? Present a mature, structured 12-month milestone plan, accountability system, and backup safety net.",
  "keywords": [
    "how to convince parents for JEE drop year",
    "parents not allowing drop year JEE",
    "JEE dropper plan for parents",
    "should I take a drop for JEE"
  ],
  "h1": "How to Convince Parents for a JEE Drop Year (With a Real Plan)",
  "readTime": "4 min read",
  "quickSummary": "Parents rarely say 'no' to a JEE drop year because they doubt your intelligence—they hesitate because they fear another unfocused year of isolation, phone distraction, and wasted fees. The fastest way to win their trust is to present a written 12-month milestone plan with weekly external accountability.",
  "sections": [
    {
      "heading": "Why Parents Hesitate (And What Reassures Them Instantly)",
      "paragraphs": [
        "Emotional arguments ('Trust me, I'll study 14 hours!') rarely work. Show them concrete numbers, monthly mock targets, and a mentor supervision system."
      ],
      "table": {
        "caption": "What Parents Worry About vs What You Should Present",
        "headers": [
          "Parent Concern",
          "Weak Emotional Reply",
          "Mature Data-Backed Answer"
        ],
        "rows": [
          [
            "'What if you waste another year?'",
            "'I promise I'll work hard this time'",
            "Show exact Jan→May gap analysis & 60-day score checkpoints"
          ],
          [
            "'You'll get depressed alone at home'",
            "'No I won't'",
            "Join a structured 1:1 mentorship / cohort with weekly video check-ins"
          ],
          [
            "'What if JEE still goes wrong?'",
            "'It won't'",
            "Register for BITSAT, state CETs & backup exams as built-in safety nets"
          ],
          [
            "'Coaching costs another ₹1.5 Lakh'",
            "'We have to pay'",
            "Use affordable online lectures + month-to-month 1:1 mentorship"
          ]
        ]
      },
      "mustRead": {
        "label": "Should I Take a Drop for JEE? Complete Decision Framework",
        "href": "/should-i-take-a-drop-for-jee-complete-decision-framework"
      }
    },
    {
      "heading": "The 3-Month Probation Agreement (Proves Your Commitment)",
      "paragraphs": [
        "Propose a clear 90-day free milestone? No—propose a clear 90-day **score checkpoint** with your parents: if your full-syllabus mock score climbs steadily by +40 marks in 90 days, continue full speed!"
      ],
      "formulaBox": {
        "label": "Drop-Year Viability Check",
        "formula": "Best Drop Candidates: First-time test-takers who missed 95%ile due to Boards or late start",
        "example": "If you already scored 85–95%ile without a full revision cycle, 1 focused drop year regularly unlocks top NITs and IITs!"
      },
      "bullets": [
        {
          "lead": "Invite Parents to a 1:1 Mentor Call",
          "text": "Let an IIT Bombay/Delhi senior explain your realistic rank path directly to your parents on a free Mentskool call."
        },
        {
          "lead": "Commit to Daily Logs",
          "text": "Share your weekly Sunday mock score card openly with your parents."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I convince my parents if I scored under 75 percentile?",
      "answer": "Show an honest audit of why you scored low (e.g., missed Class 11 basics or Board overlap) and present a structured 1:1 mentored timetable with 60-day mock checkpoints."
    },
    {
      "question": "Is taking a 1-year drop for JEE worth it in 2027?",
      "answer": "Yes, for disciplined students who improve by 50–80 marks to upgrade from tier-3 private colleges to top IITs, NITs, or IIITs."
    },
    {
      "question": "How can Mentskool help reassure my parents?",
      "answer": "Your parents can join your free 15-minute 1:1 Mentskool call to speak directly with a verified IITian mentor."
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
