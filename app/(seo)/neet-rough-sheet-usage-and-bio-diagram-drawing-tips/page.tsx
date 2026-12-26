import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-rough-sheet-usage-and-bio-diagram-drawing-tips",
  "breadcrumbLabel": "NEET Rough Work & Space Strategy",
  "examFocus": "NEET",
  "metaTitle": "NEET Rough Sheet Usage Strategy",
  "metaDescription": "NTA does NOT give extra rough sheets in NEET UG! Learn how to organize your Question Paper margins cleanly for 45 Physics & Physical Chem numericals.",
  "keywords": [
    "NEET rough sheet usage tips",
    "is rough sheet provided in NEET",
    "how to do rough work in NEET booklet"
  ],
  "h1": "NEET Rough Sheet Usage Strategy: Managing Booklet Space & Bio/Physics Rough Work",
  "readTime": "3 min read",
  "quickSummary": "A surprise shock for first-time NEET test-takers: NTA does NOT hand out separate A4 rough sheets in NEET UG! You must fit ALL 45 Physics calculations, Physical Chemistry logs, and Biology Genetics Punnett squares inside the narrow white margins and 1–2 blank pages of your Question Paper Booklet.",
  "sections": [
    {
      "heading": "1. Smart Booklet-Margin Strategy for 180 Questions",
      "paragraphs": [
        "Scribbling giant messy equations across the back blank page wastes time flipping back and forth AND causes arithmetic slips when you can't find Q142's calculation in Pass 2!",
        "Use this clean 'Same-Page Margin Box' method instead."
      ],
      "table": {
        "headers": [
          "Subject",
          "Where to Do Rough Work",
          "Space-Saving Tip"
        ],
        "rows": [
          [
            "Physics (45 Qs)",
            "Tiny numbered box right beside/below each question",
            "Write Q# neatly; drop trivial algebra steps mentally!"
          ],
          [
            "Chemistry (45 Qs)",
            "Same-page bottom/side margin (Organic arrows beside Q)",
            "Draw Genetics/Organic intermediates small & sharp"
          ],
          [
            "Biology (90 Qs)",
            "Zero rough space needed (except 2–3 Genetics Punnett Qs!)",
            "Use Biology's clean empty bottom margins for Physics Pass-2 overflow!"
          ],
          [
            "Last Blank Page (If Provided)",
            "Reserve strictly for lengthy Optics/Electrostatics/Thermo Qs",
            "Label 'Q154' clearly so Pass-2 review finds it in 2 secs"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OMR Sheet Filling Tips",
        "href": "/neet-omr-sheet-filling-tips-and-common-mistakes"
      }
    },
    {
      "heading": "2. Two Habits That Keep Tiny Booklet Margins Readable",
      "paragraphs": [
        "1) Practice ALL your April home mocks using ONLY the printed margins of your question paper—never keep a giant separate rough notebook beside you! 2) Write small, neat fractions and underline units (cm -> m) instead of sprawling handwriting.",
        "Remember: you can't tear pages out of the NEET booklet."
      ],
      "formulaBox": {
        "label": "Margin-Discipline Rule",
        "formula": "Same-Page Numbered Micro-Box + Practice 10 Home Mocks Without Separate Rough Sheets!",
        "example": "Flipping 24 pages back and forth to the back blank page 45 times wastes ~4–5 minutes of exam time."
      },
      "bullets": [
        {
          "lead": "Use Fine-Tip Grip Comfortably",
          "text": "Write light, compact numbers on rough margins—keep rough spaces crisp."
        },
        {
          "lead": "Borrow Bio Margins If Needed",
          "text": "Biology pages usually have half-empty space you can neatly label for overflow Physics."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does NTA provide separate rough sheets in the NEET UG exam hall?",
      "answer": "No—unlike JEE Main CBT, NEET UG is offline and you must perform all rough work on the margins and designated rough spaces/pages inside your printed Question Paper Booklet."
    },
    {
      "question": "How can I avoid running out of rough space in NEET Physics?",
      "answer": "Practice solving April mock tests solely in booklet margins, write compactly right next to each question number, and reserve the blank back space only for multi-step calculations."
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
