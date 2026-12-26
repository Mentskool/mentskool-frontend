import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-mock-test-score-not-improving-troubleshooting",
  "breadcrumbLabel": "Mock Score Plateau Fix",
  "examFocus": "NEET",
  "metaTitle": "NEET Mock Test Score Not Improving? 5-Step Troubleshooting",
  "metaDescription": "Stuck at 480, 540, or 590 in NEET mocks? Diagnose hidden score leaks—silly OMR errors, weak Physics selection, or NCERT gaps—and break the plateau.",
  "keywords": [
    "NEET mock test score not improving",
    "stuck at 500 in NEET mocks",
    "how to increase NEET mock score"
  ],
  "h1": "NEET Mock Test Score Not Improving? 5-Step Troubleshooting Guide",
  "readTime": "3 min read",
  "quickSummary": "Nothing is more frustrating than studying 10 hours a day while your NEET mock score stays stuck at 510 or 570. Plateaus happen when you keep taking new tests without fixing the 3 recurring leaks causing 80% of your lost marks.",
  "sections": [
    {
      "heading": "1. Diagnose Your Exact Plateau Pattern",
      "paragraphs": [
        "Every score plateau has a distinct signature. Pull your last 3 mock papers, add up marks lost in each bucket below, and attack the biggest bucket first.",
        "Usually, fixing your #1 leak alone unlocks +35 to +55 marks within 3 weeks."
      ],
      "table": {
        "headers": [
          "Plateau Symptom",
          "Hidden Root Cause",
          "3-Week Corrective Action"
        ],
        "rows": [
          [
            "25+ Silly / Reading Errors",
            "Rushing, missing 'NOT/INCORRECT', tired OMR",
            "Underline negative words + 10-Q batch bubbling"
          ],
          [
            "Biology stuck < 310",
            "Passive reading without line-by-line recall",
            "Re-read NCERT with margin questions + 100 A/R MCQs/day"
          ],
          [
            "Physics stuck < 100",
            "Chasing hard topics, skipping easy formulas",
            "Lock Modern Phy, Current, Optics, Units + 45 numericals/day"
          ],
          [
            "Left 20+ Qs unattempted",
            "Ego-fighting >2-min Physics numericals",
            "Enforce strict 60–90s skip rule in Round 1"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ 6-Month Plan",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. The 48-Hour Post-Mock Repair Protocol",
      "paragraphs": [
        "Within 48 hours of every mock, extract the 4 weakest chapters where you lost the most marks, revise their NCERT/formulas, and solve 40 targeted PYQs per chapter.",
        "Getting a 1:1 error-log audit from an AIIMS or GMC mentor on Mentskool often spots blind habits in 15 minutes that take students months to notice alone."
      ],
      "formulaBox": {
        "label": "Potential Score Recovery Check",
        "formula": "Current Score + Silly Errors + Easy Skipped Qs = Your True Immediate Ceiling",
        "example": "If you score 530 with 40 marks lost to silly slips and 25 marks left unattempted, your real preparation is already at 595!"
      },
      "bullets": [
        {
          "lead": "Stop Changing Test Series",
          "text": "Blaming the test series for a plateau delays real error correction."
        },
        {
          "lead": "Fix 2 Chapters Per Week",
          "text": "Focused repair on 2 weak chapters weekly compounds to +80 marks in 6 weeks."
        },
        {
          "lead": "Audit With a Mentor",
          "text": "Bring your last 3 mock scorecards to a free 1:1 Mentskool mentor call or cohort review."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why is my NEET mock score stuck around 500 despite studying 10 hours daily?",
      "answer": "Scores plateau when study time goes into passive reading rather than fixing your top 3 error buckets: silly negative marks, unrevised NCERT lines, and weak Physics chapter selection."
    },
    {
      "question": "How long does it take to break a NEET mock plateau?",
      "answer": "With structured post-test error logging and targeted 2-chapter weekly repairs, most students see a +35 to +50 mark jump within 3 to 4 weeks."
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
