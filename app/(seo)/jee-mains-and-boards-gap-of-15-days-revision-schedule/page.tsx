import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-mains-and-boards-gap-of-15-days-revision-schedule",
  "breadcrumbLabel": "15-Day Gap Between Boards & JEE",
  "examFocus": "JEE",
  "metaTitle": "15-Day Gap Between Class 12 Boards & JEE Main Session 2",
  "metaDescription": "Convert the 15-day window between your final CBSE/State Board paper and JEE Main April into a +40-mark sprint covering Class 11 + CBT speed.",
  "keywords": [
    "15 days gap between boards and JEE Main",
    "revision schedule after boards for JEE",
    "JEE Main April plan after boards"
  ],
  "h1": "15-Day Gap Between Class 12 Boards & JEE Main Session 2: Revision Schedule",
  "readTime": "3 min read",
  "quickSummary": "The moment your last Class 12 Board exam ends, your brain is sharp on Class 12 theory—but rusty on Class 11 Mechanics, Thermodynamics, and 180-minute CBT MCQ pacing! Use this exact 15-day post-board sprint to bridge Class 11 back into peak form.",
  "sections": [
    {
      "heading": "Exact 15-Day Post-Board JEE Main Revision Calendar",
      "paragraphs": [
        "Don't waste days re-reading Class 12 chapters you just wrote boards for! Spend 70% of Days 1–10 rescuing high-weightage Class 11 topics and running full CBT mocks."
      ],
      "table": {
        "caption": "15-Day Post-Board to JEE Main Sprint",
        "headers": [
          "Days",
          "Class 11 Focus (70%)",
          "Class 12 & Testing Focus (30%)"
        ],
        "rows": [
          [
            "Days 1 – 4",
            "Physics: Kinematics, NLM, Work-Energy, Thermo/KTG | Chem: Mole, Atomic, Bonding, GOC",
            "2 Full 3-Hr CBT Mocks (calibrate MCQ speed immediately!)"
          ],
          [
            "Days 5 – 8",
            "Maths: Quadratic, Sequence, Straight Lines, Circles, P&C | Chem: Equilibrium, Hydrocarbons",
            "2 Full CBT Mocks + 12th Organic/Modern Phy rapid scan"
          ],
          [
            "Days 9 – 12",
            "Physics: Rotational basics, Gravitation, Waves/SHM | Maths: Conics basics, Binomial",
            "2 Full CBT Mocks + Mistake Notebook audit"
          ],
          [
            "Days 13 – 15",
            "Pure Formula Sheets + Inorganic NCERT Tables + Error Log",
            "Light 1-hr PYQ warmups; zero heavy mocks on Day 15!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main April Last 45 Days Rescue Plan",
        "href": "/jee-main-april-last-45-days-intensive-rescue-plan"
      }
    },
    {
      "heading": "Switching From Subjective Board Writing Back to 2-Minute MCQ Triage",
      "paragraphs": [
        "Board exams train you to write 10 slow lines for every 3-mark derivation—in JEE Main, that habit kills your clock! Taking a full 3-hour CBT mock on Day 2 snaps your brain back into fast option-elimination and skipping."
      ],
      "formulaBox": {
        "label": "Post-Board Priority Split",
        "formula": "70% Class 11 High-ROI Chapters & CBT Mocks + 30% Class 12 Formula Polish",
        "example": "Class 12 boards already locked your 12th base—now rescue Class 11 marks cleanly."
      },
      "bullets": [
        {
          "lead": "Focus on Easy Class 11 Wins",
          "text": "Units, KTG/Thermo, Chemical Bonding, GOC, Quadratic, and Sequence give massive ROI in 10 days."
        },
        {
          "lead": "Protect Sleep Before Exam",
          "text": "Avoid post-board all-nighters; shift back to 9 AM shift alertness."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How should I revise Class 11 in just 15 days after Class 12 boards?",
      "answer": "Prioritize high-weightage, fast-scoring Class 11 chapters (Thermodynamics, Bonding, GOC, Hydrocarbons, Kinematics, Quadratic, Sequence, Straight Lines) using crisp short notes and 2022–2026 PYQs."
    },
    {
      "question": "How many mock tests should I take in the 15 days after boards?",
      "answer": "Take 5 to 6 full 3-hour CBT mocks across Days 1–12, leaving the final 3 days strictly for calm formula and Mistake Notebook revision."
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
