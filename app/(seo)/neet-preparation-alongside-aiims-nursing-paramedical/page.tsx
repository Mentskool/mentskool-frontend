import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-preparation-alongside-aiims-nursing-paramedical",
  "breadcrumbLabel": "NEET + AIIMS Nursing/Paramedical",
  "examFocus": "NEET",
  "metaTitle": "NEET Preparation Alongside AIIMS BSc Nursing & Paramedical",
  "metaDescription": "Complete guide to cracking AIIMS BSc Nursing and AIIMS Paramedical exams alongside NEET UG: syllabus, GK section, dates, and career scope.",
  "keywords": [
    "AIIMS BSc nursing with NEET",
    "AIIMS paramedical exam alongside NEET",
    "nursing paramedical backup NEET"
  ],
  "h1": "NEET Preparation Alongside AIIMS BSc Nursing & Paramedical Exams (2027)",
  "readTime": "3 min read",
  "quickSummary": "AIIMS BSc (Hons) Nursing and AIIMS Paramedical exams happen shortly after NEET every summer—offering prestigious AIIMS degrees, tiny tuition fees, and guaranteed clinical careers with 90%+ syllabus overlap with NEET.",
  "sections": [
    {
      "heading": "1. AIIMS BSc Nursing & Paramedical Pattern vs NEET",
      "paragraphs": [
        "Don't wait until NEET results in June to discover AIIMS Nursing/Paramedical registrations closed in April! Always apply during the PAAR registration window.",
        "Biology, Chemistry, and Physics match NCERT Class 11 & 12 directly; only BSc Nursing adds 10 easy General Knowledge questions."
      ],
      "table": {
        "headers": [
          "Parameter",
          "AIIMS BSc (Hons) Nursing",
          "AIIMS Paramedical",
          "NEET Overlap"
        ],
        "rows": [
          [
            "Eligibility",
            "Female candidates (PCB + English)",
            "Male & Female (PCB / PCM)",
            "Same Class 12 PCB base"
          ],
          [
            "Questions & Subjects",
            "30 Phy + 30 Chem + 30 Bio + 10 GK (100 Qs)",
            "30 Phy + 30 Chem + 30 Bio (90 Qs)",
            "90–100% NCERT overlap"
          ],
          [
            "Negative Marking",
            "-1/3 per wrong answer (+1 correct)",
            "-1/3 per wrong answer (+1 correct)",
            "Watch accuracy closely"
          ],
          [
            "Career & Fees",
            "Govt AIIMS hospital posting / Nursing Officer",
            "Radiology, Optometry, OT, Lab Tech at AIIMS",
            "Ultra-low AIIMS tuition"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET + CUET Parallel Preparation",
        "href": "/neet-preparation-alongside-cuet-bsc-entrance-exams"
      }
    },
    {
      "heading": "2. How to Prepare GK & Speed Without Hurting NEET",
      "paragraphs": [
        "Focus 100% on NEET until May. Once NEET finishes, spend 10 days revising NCERT one-liners and scanning 6 months of basic current affairs + static health GK for the 10 Nursing GK questions.",
        "Watch out for the -1/3 negative marking ratio—guessing recklessly hurts more here than in NEET's -1/4 scheme!"
      ],
      "formulaBox": {
        "label": "Registration Alert Rule",
        "formula": "Track aiimsexams.ac.in in Feb–April -> Complete Basic + Final Registration (PAAR) Before Deadline",
        "example": "Missing the April PAAR deadline is the only reason most NEET aspirants lose this golden AIIMS backup."
      },
      "bullets": [
        {
          "lead": "Also Check State Nursing / MNS",
          "text": "Many state BSc Nursing admissions and Military Nursing Service (MNS) also use NEET scores—keep your NEET admit card safe."
        },
        {
          "lead": "Practice CBT Mode",
          "text": "AIIMS Nursing & Paramedical are computer-based tests (CBT), unlike pen-paper NEET."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I crack AIIMS BSc Nursing with my NEET preparation?",
      "answer": "Yes—90 out of 100 questions are direct NCERT Physics, Chemistry, and Biology; you only need light post-NEET review of basic General Knowledge."
    },
    {
      "question": "Are male candidates eligible for AIIMS BSc Nursing?",
      "answer": "AIIMS BSc (Hons) Nursing is open to female candidates only, whereas AIIMS Paramedical courses are open to both male and female candidates."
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
