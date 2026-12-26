import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-monthly-milestone-plan-april-to-january",
  "breadcrumbLabel": "JEE Dropper Monthly Plan",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Monthly Milestone Plan (April to January)",
  "metaDescription": "Month-by-month JEE dropper roadmap from April to January Session 1—covering syllabus deadlines, PYQ completion, and mock test frequency.",
  "keywords": [
    "JEE dropper monthly plan",
    "April to January JEE roadmap",
    "JEE dropper syllabus completion timeline"
  ],
  "h1": "JEE Dropper Monthly Milestone Plan (April to January): Exact Chapter & Mock Targets",
  "readTime": "3 min read",
  "quickSummary": "The #1 reason droppers fail January Session 1 is dragging syllabus completion into December. Follow this April-to-January milestone map so your core syllabus finishes by November 15 and January becomes pure mock-test execution.",
  "sections": [
    {
      "heading": "1. Month-by-Month JEE Dropper Roadmap (April to January)",
      "paragraphs": [
        "Treat November 15 as your hard syllabus cutoff. Even if 10% of low-weightage topics remain, shift into full-syllabus mocks and revision by late November.",
        "Every month pairs high-weightage chapters with biweekly part-tests so you never forget May's Mechanics by October."
      ],
      "table": {
        "caption": "April to January JEE Dropper Milestones",
        "headers": [
          "Month",
          "Syllabus Focus",
          "Mock & PYQ Target"
        ],
        "rows": [
          [
            "April – May",
            "Basic Maths, Kinematics, NLM, Mole/Atomic, Quadratic, Trig",
            "2 Part Tests/month + 2019–26 PYQs"
          ],
          [
            "June – July",
            "Work-Energy, Rotation, Thermo, GOC, Hydrocarbons, Calculus Start",
            "Biweekly 3-hr cumulative tests"
          ],
          [
            "August – Sept",
            "Electrostatics, Current, Magnetism, Coordination, Integration, Vectors/3D",
            "Complete 70% Class 12 + 1 full/part mock weekly"
          ],
          [
            "Oct – Nov 15",
            "Optics, Modern Physics, Biomolecules, d/f-block, Probability, Matrices",
            "Finish 100% syllabus by Nov 15"
          ],
          [
            "Nov 16 – Dec",
            "Full-Syllabus Revision + Formula Sheets + Weak-Chapter Repair",
            "2 Full CBT Mocks/week + deep error analysis"
          ],
          [
            "Jan (Pre-Exam)",
            "High-Yield PYQs + Speed Drills + 7.5 hrs Sleep Lock",
            "3 Full Mocks/week in exact 9–12 / 3–6 slots"
          ]
        ]
      },
      "mustRead": {
        "label": "Final 90-Day JEE Dropper Plan",
        "href": "/jee-dropper-last-3-months-before-january-action-plan"
      }
    },
    {
      "heading": "2. How to Avoid the 'September Backlog Spiral'",
      "paragraphs": [
        "Backlogs always peak in August–September when Rotation, Electrostatics, and Integration overlap. Never pause current chapters for 3 weeks to clear old ones.",
        "Instead, dedicate 90 minutes every Sunday + 1 weekday evening strictly to old backlog while keeping your current chapter moving."
      ],
      "formulaBox": {
        "label": "Syllabus Deadline Rule",
        "formula": "Nov 15 Syllabus Cutoff -> 60 Days Pure Revision & 18 Full Mocks -> Peak in Jan Session 1",
        "example": "Scoring 99+ percentile in January frees Feb–May completely for JEE Advanced!"
      },
      "bullets": [
        {
          "lead": "Do PYQs Alongside Every Chapter",
          "text": "Never save 2019–2026 PYQs for December—solve them the same week you finish each chapter."
        },
        {
          "lead": "Track Monthly Score Trajectory",
          "text": "Log every part-test percentile in one sheet so stagnation is caught within 2 weeks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What if I start my JEE drop late in July or August?",
      "answer": "Compress April–July basics into a 45-day high-yield sprint focusing on high-weightage chapters (Modern Physics, GOC, Coordination, Vectors/3D, Matrices) and aim for full completion by Dec 10."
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
