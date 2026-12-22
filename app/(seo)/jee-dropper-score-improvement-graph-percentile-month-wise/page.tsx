import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-score-improvement-graph-percentile-month-wise",
  "breadcrumbLabel": "JEE Dropper Score Growth Curve",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Score Improvement Graph: Realistic Month-by-Month Percentile Trajectory",
  "metaDescription": "Why do JEE dropper mock scores stay flat for 3 months before jumping? Understand the real J-curve percentile timeline from May to January.",
  "keywords": [
    "JEE dropper score improvement graph",
    "percentile improvement month wise JEE",
    "expected score jump JEE dropper"
  ],
  "h1": "JEE Dropper Score Improvement Graph: Realistic Month-by-Month Percentile Trajectory",
  "readTime": "11 min read",
  "quickSummary": "Score growth in a JEE drop year is almost never linear—it follows a flat plateau for the first 3–4 months while you rebuild basics, then jumps sharply between October and January when chapters connect.",
  "sections": [
    {
      "heading": "1. Realistic Month-Wise Score & Percentile Progression",
      "paragraphs": [
        "Many droppers quit mentally in August because their part-test score hasn't jumped by 80 marks yet. That is normal: full-syllabus synergy only kicks in once Class 11 and Class 12 overlap.",
        "Use these realistic benchmarks for a student starting from ~82–88 percentile and targeting 98.5–99.3 percentile."
      ],
      "table": {
        "caption": "Typical JEE Dropper Trajectory (Starting ~85%ile -> Target 99%ile)",
        "headers": [
          "Month",
          "Typical Mock Marks (/300)",
          "Expected Equivalent %ile",
          "What Is Happening Under the Hood"
        ],
        "rows": [
          [
            "May – June",
            "90 – 115 (Part Tests)",
            "~87 – 91%ile",
            "Fixing Mechanics, Mole, Quadratic basics"
          ],
          [
            "July – Aug",
            "115 – 140",
            "~91 – 94%ile",
            "Heavy syllabus load; speed still slow"
          ],
          [
            "Sept – Oct",
            "140 – 168",
            "~94.5 – 97%ile",
            "Organic + Electrostatics + Calculus click together"
          ],
          [
            "Nov – Dec",
            "168 – 195 (Full Mocks)",
            "~97.5 – 99%ile",
            "Revision cycles cut silly -1 mistakes in half"
          ],
          [
            "January Session 1",
            "185 – 215+",
            "~98.8 – 99.5%ile",
            "Peak speed + 2-round CBT execution"
          ]
        ]
      },
      "mustRead": {
        "label": "Real Dropper 20+ Percentile Jump Cases",
        "href": "/jee-dropper-200-percentile-jump-real-student-examples"
      }
    },
    {
      "heading": "2. How to Tell Normal Lag From Real Stagnation",
      "paragraphs": [
        "Normal lag means your attempted accuracy is rising even if speed is still catching up. Real stagnation means you are repeating the exact same conceptual or silly errors across 4 consecutive tests without updating a Mistake Notebook.",
        "Track 'Accuracy % on Attempted Questions' alongside raw marks—when accuracy hits 85%+, speed and marks follow automatically."
      ],
      "formulaBox": {
        "label": "The Dropper J-Curve",
        "formula": "May–Sept (Foundation Lag) + Oct–Dec (Revision Compounding) = Sharp +40 to +70 Mark Surge",
        "example": "Most 99+ percentile droppers gain 40% of their total mark improvement in the final 75 days."
      },
      "bullets": [
        {
          "lead": "Compare Marks Against Same Test Difficulty",
          "text": "Coaching part-tests vary wildly in difficulty—always check rank/percentile inside the test batch, not raw marks alone."
        }
      ]
    },
    {
      "heading": "Weekly Execution Framework for JEE Dropper Score Growth Curve",
      "paragraphs": [
        "Knowing what to do in JEE Dropper Score Growth Curve matters only when translated into a repeatable Monday-to-Sunday rhythm. Most JEE droppers burn out in October because they rely on daily willpower instead of fixed time blocks.",
        "Pair morning problem-solving with afternoon consolidation and Sunday cumulative testing so May's chapters stay sharp through January."
      ],
      "table": {
        "caption": "Weekly Action Rhythm (JEE Dropper Score Growth Curve)",
        "headers": [
          "Day / Slot",
          "Core Focus",
          "Non-Negotiable Output"
        ],
        "rows": [
          [
            "Mon – Fri Morning",
            "Physics & Maths Deep Solving",
            "35–45 timed PYQs before noon"
          ],
          [
            "Mon – Fri Afternoon",
            "Lectures / Concept Patch + Notes",
            "Clear same-day doubts immediately"
          ],
          [
            "Mon – Fri Night",
            "Chemistry NCERT + Formula Recall",
            "45 mins active Organic/Inorganic recall"
          ],
          [
            "Saturday",
            "Cumulative Revision + Weak Bucket",
            "Re-solve Mistake Notebook entries"
          ],
          [
            "Sunday (9 AM – 4 PM)",
            "Timed Test + 90-Min Error Audit",
            "Evening 4 PM onwards guilt-free reset"
          ]
        ]
      }
    },
    {
      "heading": "The Mistake Notebook System That Unlocks +35 Marks",
      "paragraphs": [
        "Every JEE dropper solves thousands of questions, yet many repeat the same 15 errors in every mock test. Keep one slim Mistake Notebook split into Physics, Chemistry, and Maths.",
        "Whenever you miss a PYQ or mock question twice, write ONLY the exact trap trigger and 2-line fix—never copy the whole question."
      ],
      "formulaBox": {
        "label": "Drop-Year Compounding Rule",
        "formula": "1 Primary Module + 2019–2026 PYQs (2x) + Weekly Mistake Notebook = 99+ Percentile Engine",
        "example": "Re-solving your own Mistake Notebook 3 times before January eliminates up to 70% of repeat negative marks."
      },
      "bullets": [
        {
          "lead": "Audit Accuracy Weekly",
          "text": "Aim for >=80% accuracy on attempted PYQs before chasing faster speed."
        },
        {
          "lead": "Protect Chemistry Daily",
          "text": "Chemistry yields the fastest rank jump per hour in JEE Main—never sideline it for tough Maths."
        }
      ]
    },
    {
      "heading": "Balancing JEE Main January Attempt vs JEE Advanced Prep",
      "paragraphs": [
        "Locking 98.5–99.5+ percentile in January Session 1 completely changes your drop year—it secures top NIT/IIIT options early and frees February–May 100% for JEE Advanced.",
        "Keep your NCERT + JEE Main speed sharp from October through January, then layer multi-concept Advanced problems immediately after Session 1."
      ],
      "bullets": [
        {
          "lead": "Step 1 — Core Notes & Official PYQs",
          "text": "Finish 2019–2026 JEE Main PYQs cleanly across high-weightage chapters first."
        },
        {
          "lead": "Step 2 — Realistic CBT Simulation",
          "text": "Take full 3-hour mocks at 9 AM or 3 PM so exam stamina is automatic."
        },
        {
          "lead": "Step 3 — 1:1 IITian Mentor Feedback",
          "text": "Get a quick monthly check-in with an IIT senior on Mentskool to catch blind spots before months slip away."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a student jump from 80 percentile to 99 percentile in one drop year?",
      "answer": "Yes—hundreds of students make that exact jump every year by fixing Chemistry NCERT, completing 2019–2026 PYQs twice, and finishing syllabus by mid-November."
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
