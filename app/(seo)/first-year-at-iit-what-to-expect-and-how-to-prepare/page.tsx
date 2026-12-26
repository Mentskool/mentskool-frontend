import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "first-year-at-iit-what-to-expect-and-how-to-prepare",
  "breadcrumbLabel": "First Year at IIT Survival Guide",
  "examFocus": "JEE",
  "metaTitle": "First Year at IIT: Academics, Relative Grading, Clubs & How",
  "metaDescription": "What actually happens in your first two semesters at an IIT/NIT: relative grading CGPA shock, 1st-year PCM+C coding courses, clubs, and avoiding Year-1 burnout.",
  "keywords": [
    "first year at IIT what to expect",
    "IIT relative grading CGPA",
    "how to prepare before joining IIT"
  ],
  "h1": "First Year at IIT: Academics, Relative Grading, Clubs & How to Prepare",
  "readTime": "3 min read",
  "quickSummary": "Walking onto an IIT or top NIT campus feels magical—until Mid-Sem 1 hits and you realize relative grading against 1,000 other top rankers is real! Knowing how 1st-year academics, relative grading, and clubs work lets you enjoy campus life while protecting an 8.5+ CGPA.",
  "sections": [
    {
      "heading": "4 Big Surprises of First Year at IIT / NIT",
      "paragraphs": [
        "Everyone in your lecture hall cleared the same brutal exam—so scoring 55/100 might still earn a B or A- under relative grading, while skipping classes drops you to a C rapidly."
      ],
      "table": {
        "caption": "First-Year IIT Reality vs JEE Habits",
        "headers": [
          "Area",
          "What Changes in Sem 1",
          "Smart Sem-1 Strategy"
        ],
        "rows": [
          [
            "Relative Grading",
            "Grades depend on class average, not fixed 90%",
            "Stay slightly above average in EVERY quiz & lab; never miss 10% attendance"
          ],
          [
            "Core Courses",
            "Multivariable Calculus, Linear Algebra, Mechanics, Intro to C/Python",
            "Attend tutorials—1st-year math builds directly on JEE Calculus!"
          ],
          [
            "Clubs & Fests",
            "Robotics, Coding, Finance, Dance, Drama recruit in Month 1",
            "Join max 2 clubs deeply—over-committing to 6 clubs wrecks Sem-1 CGPA"
          ],
          [
            "Coding / DSA",
            "Half the wing already knows C++/Python",
            "Don't panic! A 4-week Python/C++ warmup puts everyone even"
          ]
        ]
      },
      "mustRead": {
        "label": "IIT Hostel & Monthly Expenses Breakdown",
        "href": "/iit-hostel-mess-fee-and-monthly-expenses-breakdown"
      }
    },
    {
      "heading": "Why Protecting Your Sem 1–2 CGPA Matters for All 4 Years",
      "paragraphs": [
        "Your Year-1 CGPA sets your baseline for 2nd-year branch changes (where offered), 3rd-year intern shortlists (companies filter >= 7.5 or >= 8.0 CGPA!), and foreign research internships."
      ],
      "formulaBox": {
        "label": "Golden Sem-1 Formula",
        "formula": "8.2+ CGPA + 2 Active Clubs + Learn C++/Python Cleanly = Unstoppable 4 Years",
        "example": "It is 5x easier to maintain an 8.5 CGPA from Sem 1 than to drag a 6.4 CGPA up in Sem 5."
      },
      "bullets": [
        {
          "lead": "Use Pre-College Vacation Wisely",
          "text": "Spend 2 weeks before orientation learning basic C++ or Python syntax—zero stress."
        },
        {
          "lead": "Talk to Helpful Wing Seniors",
          "text": "Seniors share past-year mid-sem papers, prof notes, and club tips freely."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How is grading done in the first year at IITs?",
      "answer": "Most IIT courses use relative grading (comparing your total marks against the batch distribution and mean), so consistent attendance and quiz marks matter hugely."
    },
    {
      "question": "What should I learn in the summer break before joining IIT/NIT?",
      "answer": "Learn basic programming (C/C++ or Python), touch-typing, and rest well—you don't need to study engineering textbooks early."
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
