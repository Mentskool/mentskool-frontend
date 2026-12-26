import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-parent-weekly-progress-report-template",
  "breadcrumbLabel": "NEET Weekly Parent Report",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Parent Weekly Progress Report Template",
  "metaDescription": "Use this 5-minute Sunday progress report template to keep parents informed on NCERT chapters, MCQ counts, and NEET mock scores.",
  "keywords": [
    "NEET dropper parent report template",
    "keep parents updated NEET drop",
    "parent pressure NEET dropper"
  ],
  "h1": "NEET Dropper Parent Weekly Progress Report Template: End Daily Tension at Home",
  "readTime": "3 min read",
  "quickSummary": "When parents don't see your daily effort, they assume the worst and ask anxious questions. Sharing a 4-line Sunday evening report builds immediate trust and keeps your home peaceful.",
  "sections": [
    {
      "heading": "1. Copy-Paste Sunday Evening NEET Progress Template",
      "paragraphs": [
        "Share this short update every Sunday at 7:30 PM after your weekly mock analysis.",
        "Focus on measurable actions (NCERT chapters completed, MCQs solved, mock accuracy) rather than vague promises."
      ],
      "table": {
        "caption": "Weekly NEET Parent Progress Report Card",
        "headers": [
          "Section",
          "Example Entry",
          "Why Parents Trust It"
        ],
        "rows": [
          [
            "1. NCERT Chapters Done",
            "Genetics (2 ch) + Equilibrium + Current Elec",
            "Clear syllabus progress"
          ],
          [
            "2. MCQs Solved This Week",
            "620 MCQs (Bio 350, Chem 150, Phy 120)",
            "Shows daily active practice"
          ],
          [
            "3. Mock Test & Mistake Fix",
            "545/720 (+15 vs last week); Bio errors cut to 6",
            "Demonstrates upward trend & control"
          ],
          [
            "4. Next Week Target",
            "Human Phys (3 ch) + GOC + Magnetism",
            "Sets clear expectations for next Sunday"
          ]
        ]
      },
      "mustRead": {
        "label": "Weekly Mock Analysis Checklist",
        "href": "/neet-dropper-mock-test-analysis-checklist-weekly"
      }
    },
    {
      "heading": "2. Navigating Score Dips Calmly With Family",
      "paragraphs": [
        "If a mock drops by 25 marks, state the exact reason calmly: 'Physics Electro stats cost 20 marks because I hadn't revised formulas—fixing that on Tuesday.'",
        "A calm diagnosis reassures parents far more than hiding your test paper."
      ],
      "formulaBox": {
        "label": "Parent Trust Formula",
        "formula": "Weekly Transparency + Honest Error Fix = Quiet, Supportive Study Home",
        "example": "Five minutes on Sunday saves five hours of awkward stress during the week."
      },
      "bullets": [
        {
          "lead": "Explain Subject Weightage Simply",
          "text": "Help parents understand Biology (360) + Chemistry (180) + Physics (180) so they see where marks come from."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What if my parents get stressed when my mock score is below 550 early in the drop?",
      "answer": "Remind them calmly that part-tests in August–October expose gaps on purpose, and show them your month-over-month trajectory."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
      "href": "/book-call",
      "tag": "1:1 Call"
    }
  ],
  "officialResources": [
    {
      "label": "Download Free NEET Error Log Template (CSV)",
      "url": "/downloads/neet-error-log-template.csv",
      "note": "Track NCERT lines, statement traps, and OMR slips.",
      "download": true
    },
    {
      "label": "Download Free NEET Mock Test Tracker (CSV)",
      "url": "/downloads/neet-mock-test-tracker-template.csv",
      "note": "Track Bio/Chem/Physics scores, time split, and OMR errors.",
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
