import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-common-mistakes-that-lead-to-second-failure",
  "breadcrumbLabel": "Why JEE Droppers Fail Again",
  "examFocus": "JEE",
  "metaTitle": "7 Common Mistakes That Make JEE Droppers Fail a Second Time",
  "metaDescription": "Why do hardworking JEE droppers sometimes score the same percentile again? Spot these 7 silent traps early in your drop year.",
  "keywords": [
    "why JEE droppers fail again",
    "common mistakes JEE droppers",
    "avoid second failure JEE"
  ],
  "h1": "7 Common Mistakes That Make JEE Droppers Fail a Second Time (And How to Avoid Them)",
  "readTime": "3 min read",
  "quickSummary": "Droppers rarely fail from laziness—they fail from repeating Class 12 habits in a different room: over-collecting books, skipping tests out of ego, ignoring Chemistry, and dragging syllabus into January.",
  "sections": [
    {
      "heading": "1. The 7 Dropper Traps & Their Exact Antidotes",
      "paragraphs": [
        "Because droppers have already seen the syllabus once, false familiarity ('I know this chapter') leads them to skip practice problems and jump straight to hard reference books.",
        "Audit yourself every Sunday against these 7 patterns."
      ],
      "table": {
        "caption": "7 Silent Dropper Traps vs Topper Antidotes",
        "headers": [
          "Silent Trap",
          "How It Shows Up",
          "Exact Antidote"
        ],
        "rows": [
          [
            "Lecture Addiction",
            "Watching 7 hrs/day of new courses",
            "Cap lectures; solve 70+ problems daily"
          ],
          [
            "Book Hoarding",
            "Switching Irodov/Cengage/modules every month",
            "1 Module + 2019–26 PYQs done 2x"
          ],
          [
            "Ignoring Chemistry",
            "Spending 75% time on Physics/Maths ego",
            "Lock 45 mins/day NCERT Inorganic + Organic"
          ],
          [
            "Mock Avoidance",
            "Skipping Sunday tests due to 'backlog'",
            "Take every test regardless of prep %"
          ],
          [
            "No Cumulative Revision",
            "Forgetting May chapters by October",
            "Sunday 2-hour old-chapter PYQ drill"
          ],
          [
            "Social Media & Late Nights",
            "2 AM scrolling ruins 9 AM focus",
            "Phone outside bedroom by 11 PM"
          ],
          [
            "Zero Exam Temperament Fix",
            "Panicking in actual exam hall",
            "Simulate 9–12 / 3–6 CBT conditions weekly"
          ]
        ]
      },
      "mustRead": {
        "label": "Self-Check: Am I Improving?",
        "href": "/jee-dropper-am-i-improving-or-wasting-time-self-check"
      }
    },
    {
      "heading": "2. The 'I Already Studied This' Illusion",
      "paragraphs": [
        "Recognizing a derivation when a teacher writes it on the board is NOT the same as solving a twisted numerical in 2 minutes under negative marking.",
        "Prove mastery only through timed, closed-book PYQ accuracy—never by how familiar your notes look."
      ],
      "formulaBox": {
        "label": "Dropper Truth Test",
        "formula": "Closed-Book 20-PYQ Score >= 75% = Mastered | Passive Reading = Illusion",
        "example": "Testing yourself on 20 random PYQs exposes fake familiarity in 30 minutes."
      },
      "bullets": [
        {
          "lead": "Don't Neglect High-Weightage Easy Chapters",
          "text": "Modern Physics, Biomolecules, Matrices, Vectors/3D, and Coordination Compounds yield faster marks than spending 3 weeks on Rotational Dynamics alone."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do some droppers score lower in their drop year than in Class 12?",
      "answer": "Burnout, isolation, skipping mock tests until December, and ignoring weak areas (usually Chemistry or Maths basics) are the top reasons."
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
