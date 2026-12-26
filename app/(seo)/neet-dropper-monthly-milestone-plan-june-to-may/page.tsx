import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-monthly-milestone-plan-june-to-may",
  "breadcrumbLabel": "June to May Dropper Plan",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Monthly Milestone Plan (June to May Complete",
  "metaDescription": "Month-by-month NEET UG dropper milestone tracker from June to May covering syllabus completion, PYQs, and mock score targets.",
  "keywords": [
    "NEET dropper monthly plan",
    "June to May NEET roadmap",
    "NEET syllabus completion timeline"
  ],
  "h1": "NEET Dropper Monthly Milestone Plan (June to May Complete Roadmap)",
  "readTime": "3 min read",
  "quickSummary": "Droppers often drift through July to November thinking 'exam is in May' and then panic in January. Use this month-by-month June-to-May milestone tracker to stay ahead of the national curve.",
  "sections": [
    {
      "heading": "1. Month-by-Month Milestone Tracker (June – May)",
      "paragraphs": [
        "Having monthly score and syllabus checkpoints prevents false comfort. Every month should end with a clear cumulative syllabus percentage and a target mock score band.",
        "Aim to finish 100% of your syllabus by mid-January so February–April belongs entirely to full-syllabus testing and multi-pass NCERT revision."
      ],
      "table": {
        "headers": [
          "Month",
          "Syllabus Target",
          "Revision & Testing",
          "Mock Score Band"
        ],
        "rows": [
          [
            "June – July",
            "Basic Maths, Kinematics, Cell, Mole, GOC",
            "Part-syllabus tests every 14 days",
            "420 – 480"
          ],
          [
            "August – Sept",
            "Mechanics, Thermodynamics, Plant Phys, Bonding",
            "1st pass Class 11 NCERT Bio",
            "480 – 530"
          ],
          [
            "Oct – Nov",
            "Electrostatics, Current, Genetics, Human Phys",
            "Cumulative 11th + half 12th mocks",
            "530 – 580"
          ],
          [
            "Dec – Jan",
            "Optics, Modern Phy, Organic, Biotech, Ecology",
            "100% syllabus done by Jan 20",
            "580 – 620"
          ],
          [
            "Feb – March",
            "2nd & 3rd full NCERT pass + 10-yr PYQs",
            "2 full mocks/week + Error Log",
            "620 – 655"
          ],
          [
            "April – May",
            "4th rapid NCERT pass + Formula Sheets",
            "3 full OMR mocks/week (2–5 PM)",
            "655 – 685+"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Coaching vs Self-Study Comparison",
        "href": "/neet-dropper-coaching-vs-self-study-honest-comparison"
      }
    },
    {
      "heading": "2. How to Handle Syllabus Slippage Without Panic",
      "paragraphs": [
        "Keep the last 3 days of every month as a 'Buffer Window'—zero new topics, only clearing pending backlogs and weak-chapter MCQs.",
        "If a coaching batch moves too slowly in January, switch to self-paced NCERT + PYQs for remaining small chapters instead of waiting."
      ],
      "formulaBox": {
        "label": "Golden Jan-20 Rule",
        "formula": "100% Syllabus Finished by Jan 20 -> 100 Days Purely for Mocks & Revision",
        "example": "Finishing 100% syllabus by January gives you 3+ full revision cycles before May."
      },
      "bullets": [
        {
          "lead": "Monthly Buffer Days",
          "text": "Reserve the 28th–30th of each month exclusively for backlog cleanup."
        },
        {
          "lead": "Cumulative Testing",
          "text": "Never test only new chapters; always include 30% old syllabus in every bi-weekly test."
        },
        {
          "lead": "Mentor Checkpoints",
          "text": "Audit each month's mock scores with an AIIMS/GMC mentor via 1:1 or cohort sessions."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When should a NEET dropper finish the full syllabus?",
      "answer": "Ideally by mid-to-late January, leaving February, March, and April for 25+ full-syllabus mocks and 3–4 NCERT revision loops."
    },
    {
      "question": "What if I join a dropper batch in August instead of June?",
      "answer": "Compress June–July basics into 3 weeks and follow the same January syllabus-completion deadline."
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
