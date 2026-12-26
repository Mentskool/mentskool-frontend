import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-pyq-chapter-wise-pdf-how-to-use-effectively",
  "breadcrumbLabel": "Using JEE PYQ PDFs Effectively",
  "examFocus": "JEE",
  "metaTitle": "How to Use Chapter-Wise JEE Main PYQ PDFs Effectively (3-Pass",
  "metaDescription": "Stop scrolling PYQ PDFs and peeking at solutions after 20 seconds: use this 3-Pass timed PYQ system to turn PDF archives into +60 exam marks.",
  "keywords": [
    "JEE Main chapterwise PYQ PDF strategy",
    "how to solve JEE Main PYQs effectively",
    "PYQ solving method JEE"
  ],
  "h1": "How to Use Chapter-Wise JEE Main PYQ PDFs Effectively (3-Pass System)",
  "readTime": "3 min read",
  "quickSummary": "Almost every aspirant has 500 MB of chapter-wise JEE Main PYQ PDFs saved on their phone or tablet—yet solving them while scrolling and peeking at solutions builds zero exam speed. Turn free PYQ PDFs into a real score engine with this 3-Pass rule.",
  "sections": [
    {
      "heading": "The 3-Pass Timed System for Chapter-Wise PYQ PDFs",
      "paragraphs": [
        "Treat every batch of 25 PYQs in a PDF like a mini mock test—hide the answer key completely until all 25 questions are finished!"
      ],
      "table": {
        "caption": "3-Pass PYQ Execution Framework",
        "headers": [
          "Pass",
          "When You Do It",
          "Strict Rules",
          "Output"
        ],
        "rows": [
          [
            "Pass 1: Timed Batch",
            "Right after finishing chapter theory",
            "Solve 25 recent (2022–2026) PYQs in 50 mins; ZERO solution peeking",
            "Calculates true baseline accuracy"
          ],
          [
            "Pass 2: Deep Audit & Tagging",
            "Immediately after 50-min timer ends",
            "Mark [C] Concept Gap, [S] Silly, or [T] Took > 3 mins",
            "Starred shortlist (~5–7 Qs per 25)"
          ],
          [
            "Pass 3: Pre-Mock Re-Solve",
            "2–3 weeks before Session 1 / Session 2",
            "Re-solve ONLY the starred [C] and [T] PYQs without hints",
            "Locks 100% of tricky NTA patterns"
          ]
        ]
      },
      "mustRead": {
        "label": "Best JEE Main PYQ Book 2027",
        "href": "/best-jee-main-previous-year-paper-book-2027"
      }
    },
    {
      "heading": "Avoiding the PDF-Scrolling Trap",
      "paragraphs": [
        "Never read solutions on a screen like a novel—always keep a physical A4 rough sheet beside your tablet/laptop and write full numerical steps cleanly as if sitting in an iON Digital CBT lab."
      ],
      "formulaBox": {
        "label": "The 25-in-50 Rule",
        "formula": "25 Mixed Chapter PYQs in 50 Minutes (2 Mins/Q) -> Check Keys ONLY After Q25!",
        "example": "Building 2-minute stamina during chapter practice prevents panic in 3-hour mocks."
      },
      "bullets": [
        {
          "lead": "Print Tough Chapters If Distracted",
          "text": "If tablet PDFs tempt you to open YouTube, print 30-page PYQ sets at a local shop cheaply."
        },
        {
          "lead": "Start With 2022–2026 Shifts",
          "text": "Recent 5 years match exact current NTA difficulty and numerical-integer pattern."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many PYQs should I solve per chapter in JEE Main?",
      "answer": "Solve 50 to 80 recent PYQs (2020–2026 shifts) per chapter under timed 25-question sprints, then star and re-solve the toughest 20% later."
    },
    {
      "question": "Why is peeking at PYQ solutions harmful?",
      "answer": "Seeing the first step gives false familiarity ('Oh, I knew that!'), leaving your brain unable to initiate the solution independently in the exam hall."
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
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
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
