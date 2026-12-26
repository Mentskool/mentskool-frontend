import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-build-ncert-line-by-line-reading-habit-neet",
  "breadcrumbLabel": "NCERT Line-by-Line Habit",
  "examFocus": "NEET",
  "metaTitle": "How to Build an NCERT Line-by-Line Reading Habit for NEET",
  "metaDescription": "Turn passive NCERT reading into active 340+ Biology & Chemistry recall using question-framing, color-coding, and diagram annotation.",
  "keywords": [
    "NCERT line by line reading NEET",
    "how to read NCERT for NEET",
    "active recall NCERT biology"
  ],
  "h1": "How to Build an NCERT Line-by-Line Reading Habit for NEET",
  "readTime": "3 min read",
  "quickSummary": "Reading NCERT like a storybook puts you to sleep on page 4. Top NEET scorers turn every single paragraph into mini Assertion-Reason questions and annotate exceptions right in the margin.",
  "sections": [
    {
      "heading": "1. The 4-Pass Active NCERT Reading Method",
      "paragraphs": [
        "Passive highlighting (coloring 80% of the page yellow) creates an illusion of studying without building recall. Instead, read with a pen in hand and question every sentence.",
        "Use a simple 3-color system: Yellow for core definitions, Pink/Red for exceptions ('except', 'only', 'all'), and Blue/Pencil for margin self-quiz questions."
      ],
      "table": {
        "headers": [
          "Pass #",
          "What You Do",
          "Time per Chapter",
          "Outcome"
        ],
        "rows": [
          [
            "Pass 1: Conceptual",
            "Read with lecture/notes; mark key terms & diagrams",
            "60–90 mins",
            "Full understanding of flow"
          ],
          [
            "Pass 2: Question-Framing",
            "Convert every 3 lines into 'Why?' or A/R prompt in margin",
            "45 mins",
            "Spots NTA statement traps"
          ],
          [
            "Pass 3: Blank-Page Recall",
            "Close book; write headings, cycles & examples from memory",
            "30 mins",
            "Exposes forgotten facts"
          ],
          [
            "Pass 4+: Speed Scan",
            "Read ONLY highlighted lines, tables, summaries & red boxes",
            "15–20 mins",
            "20-min full chapter revision"
          ]
        ]
      },
      "mustRead": {
        "label": "How Many Times to Read NCERT Biology",
        "href": "/how-many-times-to-read-ncert-for-neet-biology"
      }
    },
    {
      "heading": "2. Five Hidden NCERT Zones NTA Loves Testing",
      "paragraphs": [
        "Never skip the chapter-opening scientist biography page, figure captions, data tables, summary paragraph, or the 'Supplementary Material' at the back of NCERT.",
        "Every time you miss a mock question from an NCERT line, mark a small star + test date right next to that exact line in your book."
      ],
      "formulaBox": {
        "label": "Daily NCERT Habit Target",
        "formula": "25 Pages Active Question-Framed Reading + 100 NCERT-Line MCQs Daily",
        "example": "Within 45 days, you will complete one full active pass of Class 11 & 12 Biology NCERT."
      },
      "bullets": [
        {
          "lead": "Don't Over-Highlight",
          "text": "Highlight at most 15–20% of words per page—only numbers, examples, and exceptions."
        },
        {
          "lead": "Teach the Wall",
          "text": "Explain a complex NCERT paragraph aloud in 60 seconds without looking at the page."
        },
        {
          "lead": "Add Sticky Notes Sparingly",
          "text": "Write only high-yield PYQ clarifications in NCERT margins—keep all revision in ONE book."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do I forget NCERT Biology lines after reading 3 times?",
      "answer": "Passive reading relies on recognition rather than active recall. Framing margin questions and testing yourself immediately with NCERT-line MCQs fixes forgetting."
    },
    {
      "question": "Should I make separate Biology notebooks instead of annotating NCERT?",
      "answer": "For Biology, annotating directly in NCERT margins is far faster to revise 8+ times than maintaining bulky separate notebooks."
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
