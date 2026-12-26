import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-pg-preparation-when-to-start-during-mbbs",
  "breadcrumbLabel": "When to Start NEET PG Prep?",
  "examFocus": "NEET",
  "metaTitle": "NEET PG / NExT Preparation",
  "metaDescription": "Avoid Year-1 burnout: exact year-by-year guide to starting NEET PG / NExT prep from 1st year to Internship without ruining clinical ward learning.",
  "keywords": [
    "when to start NEET PG preparation",
    "NEET PG prep during MBBS",
    "Marrow PrepLadder when to buy MBBS"
  ],
  "h1": "NEET PG / NExT Preparation: When Should You Actually Start During MBBS?",
  "readTime": "3 min read",
  "quickSummary": "Buying expensive 3-year PG video subscriptions on Day 1 of 1st-year MBBS is one of the biggest traps medical freshers fall into. You don't need full PG coaching in Year 1—build textbook depth in Year 1–2 and start structured integrated PG prep cleanly in 3rd Year!",
  "sections": [
    {
      "heading": "1. Year-by-Year NEET PG / NExT Readiness Plan",
      "paragraphs": [
        "In 1st and 2nd year, standard textbooks + University Prof exams build the conceptual base that MCQ coaching alone can never replace.",
        "Starting structured QBank + clinical video integration in 3rd year (Part 1) gives you 2+ calm years before Internship ends."
      ],
      "table": {
        "headers": [
          "MBBS Year",
          "Primary Focus (80%)",
          "Smart PG Prep (20%)"
        ],
        "rows": [
          [
            "1st Year",
            "Pass Profs cleanly with BD/Vishram/GK Pal/Vasudevan",
            "Zero heavy PG coaching needed—just understand concepts deeply"
          ],
          [
            "2nd Year",
            "Master Robbins Patho, KD Tripathi Pharma, Apurba Micro!",
            "2nd year IS the foundation of clinical medicine—solve light Qs"
          ],
          [
            "3rd Year (Part 1)",
            "PSM, FMT, ENT, Ophthal + daily clinical ward postings",
            "Start structured PG QBank + weak-subject videos systematically"
          ],
          [
            "Final Year & Internship",
            "Medicine, Surgery, OBG, Paeds + high-yield QBank/GTs",
            "Give 20+ Grand Tests (GTs) & revise rapid notes"
          ]
        ]
      },
      "mustRead": {
        "label": "Highest-Paying Medical Specializations",
        "href": "/highest-paying-medical-specializations-in-india-2027"
      }
    },
    {
      "heading": "2. Why 2nd-Year Pathology & Pharmacology Decide Your PG Rank",
      "paragraphs": [
        "Seniors across AIIMS and MAMC agree: students who read Robbins Pathology and standard Pharmacology deeply in 2nd year breeze through Medicine and Surgery in Final Year and crack Top-2,000 NEET PG / INI-CET effortlessly.",
        "Keep enjoying college fests, sports, and friendships in Years 1–2—medical school is meant to be lived, not spent hidden in a hostel room watching 2x videos!"
      ],
      "formulaBox": {
        "label": "Sweet-Spot PG Start Rule",
        "formula": "Years 1–2: Textbooks + Clinics  ->  Year 3 Onward: Integrated QBank + Grand Tests",
        "example": "Starting structured PG prep in 3rd year prevents burnout and catches all 19 subjects once."
      },
      "bullets": [
        {
          "lead": "Never Skip Ward Postings",
          "text": "Exam trends test real bedside clinical vignettes—ward history-taking beats rote notes."
        },
        {
          "lead": "Use QBank Actively",
          "text": "Solving 25–40 clinical MCQs daily in 3rd/4th year compounds to 20,000+ MCQs before Internship."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I buy Marrow or PrepLadder in 1st year MBBS?",
      "answer": "Wait until at least 2nd or 3rd year for full PG subscriptions—in 1st year, focus on standard textbooks, dissection, and enjoying campus transition without burnout."
    },
    {
      "question": "Which MBBS year is best to begin dedicated NEET PG preparation?",
      "answer": "Third Year (Part 1) is the sweet spot to begin structured QBank and Grand Test preparation while completing clinical subjects."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET 650+ Marks Strategy",
      "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
    },
    {
      "label": "NCERT Line-by-Line Habit",
      "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
    },
    {
      "label": "Book Free 1:1 Mentor Call",
      "href": "/book-call"
    },
    {
      "label": "Join NEET Mentor Cohort",
      "href": "/mentors"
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
