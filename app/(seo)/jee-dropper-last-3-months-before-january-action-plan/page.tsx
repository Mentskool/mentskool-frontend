import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-last-3-months-before-january-action-plan",
  "breadcrumbLabel": "Final 90-Day JEE Dropper Plan",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Last 3 Months Before January",
  "metaDescription": "90 days left for JEE Main Session 1? Follow this week-by-week syllabus cutoff, high-weightage triage, and mock-test execution plan.",
  "keywords": [
    "JEE dropper last 3 months plan",
    "90 days before JEE Main January",
    "final 3 months JEE strategy"
  ],
  "h1": "JEE Dropper Last 3 Months Before January: Exact 90-Day Action Plan for 99+ Percentile",
  "readTime": "3 min read",
  "quickSummary": "The final 90 days before January Session 1 decide 60% of your final percentile. Lock a strict syllabus cutoff, drop ultra-low-ROI chapters, and run 18–20 full CBT mocks with same-day error repair.",
  "sections": [
    {
      "heading": "1. The 3-Block 90-Day Sprint (Days 90->60, 60->30, 30->0)",
      "paragraphs": [
        "If your syllabus is still 25% incomplete at Day 90, do not try to study every obscure subtopic from scratch—triage strictly by 3-year NTA weightage.",
        "Spend Days 90–60 closing core gaps, Days 60–30 running full-syllabus revision + 2 mocks/week, and Days 30–0 sharpening speed and Mistake Notebook recall."
      ],
      "table": {
        "caption": "90-Day Countdown Plan for JEE Main January",
        "headers": [
          "Countdown Window",
          "Syllabus vs Revision Split",
          "Mock & PYQ Target"
        ],
        "rows": [
          [
            "Days 90 to 60",
            "60% Finish High-Yield Backlog / 40% Revise",
            "1 Full Mock/week + 2021–2026 PYQs"
          ],
          [
            "Days 60 to 30",
            "20% Patch Weak Pockets / 80% Active Revision",
            "2 Full Mocks/week + Error Log cleanups"
          ],
          [
            "Days 30 to 7",
            "100% Revision, Formulas, NCERT & Speed",
            "3 Full Mocks/week (2023–2026 NTA shifts)"
          ],
          [
            "Final 7 Days",
            "Light formula scans + Mistake Notebook only",
            "1 final confidence mock at T-5; zero cramming"
          ]
        ]
      },
      "mustRead": {
        "label": "Post-Syllabus Revision Strategy",
        "href": "/jee-dropper-revision-only-strategy-when-syllabus-done"
      }
    },
    {
      "heading": "2. What to Drop vs What to Lock in the Final 90 Days",
      "paragraphs": [
        "Never spend 10 days mastering a tricky Rotational Dynamics or Indefinite Integration edge case while leaving Modern Physics, Biomolecules, Coordination, Vectors/3D, and Matrices half-baked.",
        "Securing 90% accuracy in the top 60% high-yield syllabus guarantees 98.5–99.2+ percentile."
      ],
      "formulaBox": {
        "label": "90-Day ROI Rule",
        "formula": "High-Weightage 65% Syllabus at 85% Accuracy > 100% Syllabus at 45% Accuracy",
        "example": "Modern Physics + Current + Electrostatics + GOC + Coordination + Vectors/3D + Matrices = ~40% of the entire paper."
      },
      "bullets": [
        {
          "lead": "Target Session 1 Like Your Only Attempt",
          "text": "January traditionally offers easier 99-percentile mark cutoffs than April—give Session 1 everything."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I still get 98+ percentile if I have 30% syllabus left 90 days before January?",
      "answer": "Yes, if you prioritize high-weightage chapters in the first 35 days, skip low-ROI outliers, and take 15+ analyzed full mocks in the remaining 55 days."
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
