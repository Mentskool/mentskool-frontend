import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-last-15-days-revision-checklist-and-timetable",
  "breadcrumbLabel": "Last 15 Days Revision Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET Last 15 Days Revision Checklist & Daily Timetable",
  "metaDescription": "High-ROI 15-day NEET UG countdown plan: complete NCERT Biology pass, formula sheets, Mistake Notebook, and final mock cadence.",
  "keywords": [
    "NEET last 15 days revision",
    "15 days NEET timetable",
    "final 15 days NEET strategy"
  ],
  "h1": "NEET Last 15 Days Revision Checklist & Daily Timetable",
  "readTime": "3 min read",
  "quickSummary": "In the final 15 days before NEET, your job is pure retention and confidence—NOT learning brand-new tough chapters. Follow this structured 15-day checklist to touch every NCERT page and formula once more.",
  "sections": [
    {
      "heading": "1. 15-Day Countdown Split (Days 15 to 1)",
      "paragraphs": [
        "Split your final 15 days into two crisp blocks: Days 15–6 for one full rapid pass of all 3 subjects plus 3 final mocks, and Days 5–1 purely for formulas, diagrams, and Mistake Notebook.",
        "Stop taking full mocks 4 days before exam day so a random tough test never shakes your confidence."
      ],
      "table": {
        "headers": [
          "Days Left",
          "Biology Focus",
          "Chemistry & Physics Focus",
          "Mocks & Sleep"
        ],
        "rows": [
          [
            "Days 15 – 11",
            "Class 11 NCERT full rapid read (5–6 ch/day)",
            "Organic name reactions + Class 11 formulas",
            "2 full OMR mocks (2–5 PM)"
          ],
          [
            "Days 10 – 6",
            "Class 12 NCERT full rapid read + Diagrams",
            "Inorganic trends + Class 12 Physics formulas",
            "1–2 final OMR mocks + error review"
          ],
          [
            "Days 5 – 2",
            "NCERT highlighted lines, tables, examples",
            "Mistake Notebook + Physical Chem formulas",
            "Zero full mocks; 7.5+ hrs sleep"
          ],
          [
            "Day 1 (Saturday)",
            "Light 90-min scan of tables & values",
            "Pack admit card, photos, ID; relax evening",
            "In bed by 10:00 PM sharp"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Last 7 Days: Revise vs Skip",
        "href": "/neet-last-7-days-what-to-revise-and-what-to-skip"
      }
    },
    {
      "heading": "2. What to Strictly Avoid in the Final 15 Days",
      "paragraphs": [
        "Do NOT start a new coaching test series, new reference book, or Telegram 'predicted paper' PDFs—they cause unnecessary panic.",
        "Keep your sleep schedule locked to waking at 6:30–7:00 AM and staying sharp at 2:00–5:00 PM."
      ],
      "formulaBox": {
        "label": "Daily 15-Day Output Split",
        "formula": "5 hrs Biology NCERT + 2.5 hrs Chem Reactions + 2.5 hrs Physics Formulas = Complete Recall",
        "example": "Touching all 3 subjects every single day keeps formula and fact decay near zero."
      },
      "bullets": [
        {
          "lead": "Mistake Notebook Gold",
          "text": "Read every page of your Mistake Notebook at least twice in these 15 days."
        },
        {
          "lead": "NCERT Summary & Scientists",
          "text": "Revise all scientist names, dates, and diagram labels in Biology NCERT."
        },
        {
          "lead": "Admit Card Prep Early",
          "text": "Print 2 copies of your admit card and arrange passport photos 5 days in advance."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I take mock tests in the last 5 days before NEET?",
      "answer": "Stop full-length mocks 4–5 days before NEET; use those final days for calm NCERT, formula-sheet, and Mistake Notebook revision."
    },
    {
      "question": "Can I revise the entire NEET syllabus in 15 days?",
      "answer": "Yes, if you stick strictly to NCERT highlighted lines, short notes, and formula sheets rather than solving fresh lengthy exercises."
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
