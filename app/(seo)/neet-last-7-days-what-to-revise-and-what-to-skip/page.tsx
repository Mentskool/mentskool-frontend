import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-last-7-days-what-to-revise-and-what-to-skip",
  "breadcrumbLabel": "Last 7 Days Revise vs Skip",
  "examFocus": "NEET",
  "metaTitle": "NEET Last 7 Days: What to Revise and What to Skip Completely",
  "metaDescription": "Stop panicking in the final 7 days of NEET UG: exact list of high-yield NCERT tables/formulas to revise and traps to skip.",
  "keywords": [
    "NEET last 7 days strategy",
    "what to revise last week NEET",
    "NEET final week plan"
  ],
  "h1": "NEET Last 7 Days: What to Revise and What to Skip Completely",
  "readTime": "3 min read",
  "quickSummary": "In the final 7 days before NEET, what you SKIP matters as much as what you revise. Use this sharp Revise-vs-Skip filter to protect your confidence and lock +40 retention marks.",
  "sections": [
    {
      "heading": "1. Revise vs Skip Filter for the Final 7 Days",
      "paragraphs": [
        "Trying to learn an untouched tough chapter in the final 7 days creates panic and pushes high-yield NCERT Biology lines out of working memory.",
        "Focus exclusively on rapid-recall assets you have already seen at least twice: NCERT tables, named reactions, Physics formula sheets, and your Mistake Notebook."
      ],
      "table": {
        "headers": [
          "Subject",
          "MUST REVISE (High ROI)",
          "SKIP NOW (Low ROI / Panic Trigger)"
        ],
        "rows": [
          [
            "Biology",
            "NCERT diagrams, tables, examples, Scientist years",
            "Extra coaching modules or obscure out-of-NCERT trivia"
          ],
          [
            "Chemistry",
            "Name reactions, trends, Biomolecules, pH/Nernst formulas",
            "Brand-new lengthy Physical Chem derivations"
          ],
          [
            "Physics",
            "Complete 1-page-per-chapter formula sheets + graphs",
            "Hardest 10% Rotational / Fluid multi-concept problems"
          ],
          [
            "Testing",
            "1 final calm OMR mock (Days 7–5) + PYQ scan",
            "Taking tough mocks on Friday/Saturday before Sunday"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Exam-Day Checklist & Rules",
        "href": "/neet-exam-day-checklist-what-to-carry-and-rules"
      }
    },
    {
      "heading": "2. Friday & Saturday Pre-Exam Wind-Down",
      "paragraphs": [
        "By Friday night, close heavy problem-solving. Spend Saturday morning calmly scanning Biology Ecology/Biotech tables and Physics constants.",
        "Eat light home-cooked food, keep your admit card and photos ready by 6 PM, and aim for 7.5 hours of sleep."
      ],
      "formulaBox": {
        "label": "Final-Week Retention Rule",
        "formula": "90% Known Material Polished > 10% Brand-New Tough Chapters Chased",
        "example": "Eliminating 5 silly slips in Biology & Chemistry gives +25 marks; chasing 1 hard Physics topic rarely pays off in 7 days."
      },
      "bullets": [
        {
          "lead": "Trust Your Mistake Notebook",
          "text": "Reviewing your own past errors stops you from repeating predictable -1 traps."
        },
        {
          "lead": "No Telegram 'Leak' PDFs",
          "text": "Ignore viral last-minute 'expected question' marathon videos that waste 6 hours."
        },
        {
          "lead": "Hydrate & Sleep",
          "text": "Keep your body rhythm matched to 2:00 PM – 5:00 PM peak alertness."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I study on the Saturday night before NEET?",
      "answer": "Do light formula or NCERT table scanning until 7–8 PM at most, then pack your documents and sleep by 10 PM."
    },
    {
      "question": "Is it okay to skip untouched hard chapters in the last week?",
      "answer": "Yes. Revising known high-yield NCERT Biology and Physics formulas yields far more marks than cramming new tough chapters."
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
