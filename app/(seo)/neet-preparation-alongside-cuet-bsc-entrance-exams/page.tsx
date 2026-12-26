import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-preparation-alongside-cuet-bsc-entrance-exams",
  "breadcrumbLabel": "NEET + CUET Parallel Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET Preparation Alongside CUET & BSc Entrance Exams (Smart",
  "metaDescription": "How to prepare for CUET UG alongside NEET without losing focus: syllabus overlap, extra domain/language prep, and securing top DU/BHU BSc backups.",
  "keywords": [
    "NEET along with CUET preparation",
    "CUET biology chemistry physics vs NEET",
    "backup exams with NEET"
  ],
  "h1": "NEET Preparation Alongside CUET & BSc Entrance Exams (Smart Backup Plan)",
  "readTime": "3 min read",
  "quickSummary": "Appearing for CUET UG alongside NEET gives you a strong zero-stress safety net for top central university BSc (Hons) programs at DU, BHU, and JNU—and 95% of the PCB syllabus is already identical!",
  "sections": [
    {
      "heading": "1. NEET vs CUET Syllabus Overlap & Minimal Extra Work",
      "paragraphs": [
        "CUET domain subjects (Biology, Chemistry, Physics) test Class 12 NCERT purely—meaning your NEET preparation already covers 100% of CUET domain content.",
        "The only extra step is preparing 1 Language paper (English/Hindi) and practicing CUET's faster 45–60 minute Class-12-only MCQ format after NEET finishes or on alternate Sundays."
      ],
      "table": {
        "headers": [
          "Exam Component",
          "NEET UG",
          "CUET UG (PCB + English)",
          "Extra Effort Needed"
        ],
        "rows": [
          [
            "Biology / Chem / Physics",
            "Class 11 + Class 12 NCERT",
            "Class 12 NCERT Domain only",
            "Zero extra study (100% overlap!)"
          ],
          [
            "English / Language",
            "Not tested",
            "Reading comprehension + grammar + vocab",
            "Just 2–3 hrs total in April/May"
          ],
          [
            "General Test (Optional)",
            "Not tested",
            "Needed for selected non-science courses",
            "Skip unless targeting BBA/BA backups"
          ],
          [
            "Question Difficulty",
            "Moderate + Assertion-Reason",
            "Direct Class 12 NCERT + speed",
            "Very comfortable for NEET aspirants"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Alongside AIIMS Nursing & Paramedical",
        "href": "/neet-preparation-alongside-aiims-nursing-paramedical"
      }
    },
    {
      "heading": "2. Timeline: Protecting NEET While Keeping CUET Ready",
      "paragraphs": [
        "Do NOT waste January–April on CUET English grammar—spend 100% of your energy on NEET until May. Simply fill out the CUET form cleanly in March with PCB + English.",
        "Between NEET Sunday and your CUET slot, solve 5 English comprehension mocks and revise Class 12 NCERT highlights."
      ],
      "formulaBox": {
        "label": "Zero-Distraction Backup Formula",
        "formula": "Fill CUET Form (PCB + English) in March + 100% NEET Focus Until May = Safe Central Univ Backup",
        "example": "You keep DU/BHU seats open while giving NEET your full undivided push."
      },
      "bullets": [
        {
          "lead": "Pick PCB + English in Form",
          "text": "Select Physics, Chemistry, Biology, and English (check BHU/DU exact subject mapping in official CUET brochure)."
        },
        {
          "lead": "Keep General Test Optional",
          "text": "Verify whether your target BSc/Biotech program requires General Test before adding it."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does preparing for CUET hurt my NEET rank?",
      "answer": "Not at all—CUET PCB domain papers are strictly Class 12 NCERT-based, so your NEET preparation covers them automatically with only 2–3 hours needed for English afterward."
    },
    {
      "question": "Which top courses can NEET students get through CUET?",
      "answer": "BSc (Hons) Zoology, Botany, Biochemistry, Microbiology, Biomedical Science, and Biotechnology at DU, BHU, and other central universities."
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
