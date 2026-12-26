import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-many-books-per-subject-for-neet-preparation",
  "breadcrumbLabel": "How Many Books Per Subject for NEET?",
  "examFocus": "NEET",
  "metaTitle": "How Many Books Per Subject for NEET 2027? (Topper Minimalist",
  "metaDescription": "Stop buying 15 NEET books: exact minimalist 2-book-per-subject list (NCERT + 1 MCQ source + PYQs) used by 670+ AIIMS & GMC rankers.",
  "keywords": [
    "how many books for NEET preparation",
    "minimalist booklist for NEET 2027",
    "best books per subject NEET"
  ],
  "h1": "How Many Books Per Subject for NEET 2027? (Topper Minimalist Booklist)",
  "readTime": "3 min read",
  "quickSummary": "Top NEET rankers don't have giant bookshelves—they have battered, heavily annotated NCERT books and 1 clean MCQ book per subject that they solved twice! Keeping your stack minimalist prevents burnout and multiplies revision speed.",
  "sections": [
    {
      "heading": "1. Minimalist 2027 NEET Booklist (Maximum 2–3 Books/Subject)",
      "paragraphs": [
        "If you are enrolled in coaching, your modules already replace external MCQ books—only add NCERT and a 12-year PYQ archive.",
        "If self-studying, follow this exact clean stack."
      ],
      "table": {
        "headers": [
          "Subject",
          "Core Theory (Mandatory)",
          "Practice Book (Pick ONE Only)",
          "PYQ Companion"
        ],
        "rows": [
          [
            "Biology",
            "NCERT Class 11 & 12 (Read 8–10x!)",
            "MTG Fingertips OR Disha Xtract (OR Coaching Module)",
            "12-Yr NEET PYQ Book"
          ],
          [
            "Chemistry",
            "NCERT Class 11 & 12 + Teacher Notes",
            "Coaching Module OR MS Chauhan (NEET) + N. Avasthi (NEET)",
            "12-Yr NEET PYQ Book"
          ],
          [
            "Physics",
            "Class Notes + NCERT Summary/Graphs",
            "Coaching Module OR DC Pandey (NEET) / MTG Fingertips",
            "12-Yr NEET PYQ Book"
          ]
        ]
      },
      "mustRead": {
        "label": "Is Coaching Material Enough for NEET?",
        "href": "/is-coaching-material-enough-for-neet-without-extra-books"
      }
    },
    {
      "heading": "2. Why Adding a 3rd MCQ Book Drops Your Score",
      "paragraphs": [
        "Having 3 MCQ books per subject tricks you into skimming easy Q1–Q40 in three books and never finishing tough questions or NCERT revisions! Lock ONE practice book per subject and put everything else in a carton.",
        "Every hour saved from redundant books goes straight into Error Log analysis and extra NCERT reads."
      ],
      "formulaBox": {
        "label": "Minimalist Topper Formula",
        "formula": "NCERT (6 Books) + 1 Practice Source/Subject (3–4 Books) + 1 Combined PYQ Book = Complete 700+ Stack",
        "example": "Literally 10–12 focused books total cover the entire NEET UG exam."
      },
      "bullets": [
        {
          "lead": "Use NCERT Exemplar Free PDF",
          "text": "Download official Biology & Chemistry Exemplar PDFs from ncert.nic.in at zero cost."
        },
        {
          "lead": "Finish Before Buying Next",
          "text": "Never buy a new book until the current one is 100% solved and starred."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many books should a NEET aspirant study per subject?",
      "answer": "Two to three focused books per subject: official NCERT Class 11 & 12 textbooks, one MCQ practice book (or coaching module), and one NEET PYQ book."
    },
    {
      "question": "Do I need extra reference theory books for NEET Biology?",
      "answer": "No—NCERT Class 11 & 12 Biology textbooks are completely sufficient for theory; extra reference books like Trueman or Dinesh are unnecessary."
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
