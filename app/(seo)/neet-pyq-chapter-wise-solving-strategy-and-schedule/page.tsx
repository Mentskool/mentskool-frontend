import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-pyq-chapter-wise-solving-strategy-and-schedule",
  "breadcrumbLabel": "NEET PYQ Solving Strategy",
  "examFocus": "NEET",
  "metaTitle": "NEET PYQ Chapter-Wise Solving Strategy & 45-Day Completion",
  "metaDescription": "Turn 12 years of NEET UG PYQs (2015–2026) into +100 marks using the 2-Round Timed PYQ method, NCERT margin tagging, and 45-day schedule.",
  "keywords": [
    "NEET PYQ chapter wise solving strategy",
    "how to solve NEET PYQs effectively",
    "10 years NEET PYQ plan"
  ],
  "h1": "NEET PYQ Chapter-Wise Solving Strategy & 45-Day Completion Schedule",
  "readTime": "3 min read",
  "quickSummary": "Solving NEET Previous Year Questions casually while checking answers after every single question wastes 70% of their value. Use this structured 2-Round timed PYQ strategy and 45-day schedule to lock every recurring NTA pattern.",
  "sections": [
    {
      "heading": "1. Two-Round PYQ Method & 45-Day Full-Syllabus Plan",
      "paragraphs": [
        "In 12 years of NEET papers (2015–2026, including Re-NEET and Manipur shifts), there are roughly ~2,500–3,000 active questions across PCB—easily solvable in 45 days at ~60–70 PYQs/day!",
        "Always solve chapter PYQs in one timed batch BEFORE looking at the answer key."
      ],
      "table": {
        "headers": [
          "Days",
          "Target Subjects",
          "Daily PYQ Load",
          "Key Action"
        ],
        "rows": [
          [
            "Days 1 – 15",
            "Class 11 & 12 Biology (32 Chapters)",
            "~90 Bio PYQs/day (in 35 mins)",
            "Tag every missed NCERT line in pencil inside NCERT!"
          ],
          [
            "Days 16 – 30",
            "Chemistry (Physical, Organic, Inorganic)",
            "~60 Chem PYQs/day (in 45 mins)",
            "Log reagent/Nernst/trend traps in Mistake Notebook"
          ],
          [
            "Days 31 – 45",
            "Physics (28 Chapters)",
            "~45–50 Phy PYQs/day (in 60 mins)",
            "Star every numerical taking > 90s for Round-2 re-solve"
          ]
        ]
      },
      "mustRead": {
        "label": "Best NEET PYQ Book 2027 Review",
        "href": "/best-neet-previous-year-paper-book-2027-review"
      }
    },
    {
      "heading": "2. What to Do Right After Checking Your PYQ Answers",
      "paragraphs": [
        "Every time you miss a Biology or Inorganic PYQ, turn straight to that exact page in your NCERT textbook, highlight the line, and write '[NEET 2023]' beside it! Seeing those year tags in April tells you instantly which lines NTA loves.",
        "In Physics, re-solve ONLY the starred ~20% tricky PYQs 15 days later."
      ],
      "formulaBox": {
        "label": "The Margin-Tag Habit",
        "formula": "Missed PYQ -> Open NCERT -> Highlight Exact Line + Write '[NEET Year]' in Margin",
        "example": "By May, your NCERT becomes a custom heatmap of NTA's favorite exam traps."
      },
      "bullets": [
        {
          "lead": "Start Backward (2026 -> 2015)",
          "text": "Solve recent 2022–2026 NTA shifts first so you match modern Statement/A-R style immediately."
        },
        {
          "lead": "Skip Deleted Topics",
          "text": "Cross out pre-2024 questions from chapters dropped in the active NMC syllabus."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many times should I solve NEET PYQs before exam day?",
      "answer": "Solve the last 10–12 years of NEET PYQs once completely under timed batches, and re-solve all starred/wrong questions a second time before full mocks."
    },
    {
      "question": "Should I solve chapter-wise PYQs or full-year papers?",
      "answer": "Do both: solve 2015–2021 chapter-wise while studying each topic, and save 2022–2026 full papers for timed 180-minute OMR simulations."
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
      "label": "NTA NEET-UG Official Portal (Bulletin & Admit Card)",
      "url": "https://neet.nta.nic.in/",
      "note": "Official NEET-UG information bulletin, application portal, and scorecards."
    },
    {
      "label": "National Medical Commission (NMC) Official Website",
      "url": "https://www.nmc.org.in/",
      "note": "Official NEET-UG syllabus notifications and medical college rules."
    },
    {
      "label": "NCERT Official Textbooks (Free Chapter-Wise PDFs)",
      "url": "https://ncert.nic.in/textbook.php",
      "note": "Download authentic Class 11 & 12 textbooks free from NCERT."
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
