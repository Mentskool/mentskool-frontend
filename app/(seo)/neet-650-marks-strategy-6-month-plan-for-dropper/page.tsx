import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-650-marks-strategy-6-month-plan-for-dropper",
  "breadcrumbLabel": "NEET 650+ 6-Month Dropper Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET 650+ Marks Strategy: 6-Month Intensive Plan for Droppers",
  "metaDescription": "Realistic 6-month NEET UG 650+ strategy for droppers: high-weightage chapter order, NCERT revision loops, and Physics score rescue.",
  "keywords": [
    "NEET 650 marks strategy",
    "6 month NEET plan for dropper",
    "NEET dropper strategy"
  ],
  "h1": "NEET 650+ Marks Strategy: 6-Month Intensive Plan for Droppers",
  "readTime": "3 min read",
  "quickSummary": "With 6 months left, droppers do not need to re-watch every basic lecture from scratch. Use this high-ROI 24-week roadmap to push Biology to 340+, Chemistry to 160+, and Physics to 150+.",
  "sections": [
    {
      "heading": "1. Six-Month Dropper Execution Calendar",
      "paragraphs": [
        "As a dropper, your biggest advantage is prior exposure to the syllabus—stop re-watching 2-hour lectures for chapters you already score 70%+ in.",
        "Audit your last NEET scorecard immediately, fix your weakest subject first, and run parallel daily Biology NCERT + Physics numerical blocks."
      ],
      "table": {
        "headers": [
          "Timeline",
          "Focus Area",
          "Daily Hours Split",
          "Milestone Target"
        ],
        "rows": [
          [
            "Months 1–2",
            "High-weightage Class 11 + weak Physics chapters",
            "4h Bio + 3.5h Phy + 2.5h Chem",
            "60% core syllabus locked"
          ],
          [
            "Months 3–4",
            "Class 12 Genetics, Biotech, Modern Phy, Organic",
            "3.5h Bio + 3.5h Phy + 3h Chem",
            "100% syllabus + 2016–2026 PYQs"
          ],
          [
            "Month 5",
            "2 full-syllabus OMR mocks/week + weak-chapter repair",
            "2h NCERT + 6h Practice/Mocks",
            "Cross 610–635 consistently"
          ],
          [
            "Month 6",
            "3 full mocks/week + 30-day rapid NCERT cycle",
            "Full OMR simulation at 2–5 PM",
            "Lock 650–675 exam readiness"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Dropper Daily Timetable (7 AM–10 PM)",
        "href": "/neet-dropper-daily-timetable-7am-to-10pm-realistic"
      }
    },
    {
      "heading": "2. How Droppers Fix Physics Without Sacrificing Biology",
      "paragraphs": [
        "Never neglect Biology thinking 'I got 310 last year'—310 to 345 is the easiest +35 marks jump via line-by-line NCERT + Assertion-Reason drills.",
        "In Physics, lock Modern Physics, Current Electricity, Electrostatics, Optics, and Kinematics first before chasing tough Rotational Mechanics edge cases."
      ],
      "formulaBox": {
        "label": "650+ Target Split",
        "formula": "Biology (340) + Chemistry (160) + Physics (150) = 650 / 720",
        "example": "Skipping 4–5 ultra-lengthy Physics questions while hitting 92% accuracy in Biology easily clears 650."
      },
      "bullets": [
        {
          "lead": "Skip Passive Re-Lectures",
          "text": "Only watch targeted one-shots for concepts where your PYQ accuracy is below 50%."
        },
        {
          "lead": "2:00 PM – 5:00 PM Conditioning",
          "text": "Never nap in the afternoon; train your brain to peak during actual NEET hours."
        },
        {
          "lead": "1:1 Accountability",
          "text": "Use Mentskool 1:1 mentorship or a dropper cohort to avoid mid-year burnout."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is 6 months enough for a NEET dropper to jump from 450 to 650+?",
      "answer": "Yes. Fixing NCERT Biology gaps (+60 marks) and mastering high-weightage Physics/Chemistry PYQs (+140 marks) is achievable in 24 focused weeks."
    },
    {
      "question": "Should droppers solve new coaching modules or repeat PYQs?",
      "answer": "Prioritize NCERT + last 10 years of NEET PYQs + one standard MCQ bank rather than starting fresh heavy modules."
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
