import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-exam-pattern-2027-marking-scheme-changes",
  "breadcrumbLabel": "NEET 2027 Exam Pattern & Marking",
  "examFocus": "NEET",
  "metaTitle": "NEET 2027 Exam Pattern & Marking Scheme",
  "metaDescription": "Updated NTA NEET UG 2027 exam pattern: 180 compulsory questions (no Section B choice!), 180 minutes duration, +4/-1 marking, and NMC active syllabus.",
  "keywords": [
    "NEET 2027 exam pattern changes",
    "NEET 180 minutes 180 questions",
    "NEET marking scheme 2027"
  ],
  "h1": "NEET 2027 Exam Pattern & Marking Scheme: 180 Compulsory Qs in 180 Minutes",
  "readTime": "3 min read",
  "quickSummary": "Important pattern update for all 2027 aspirants and repeaters: NTA reverted NEET UG back to the pre-COVID pattern of 180 COMPULSORY questions in 180 minutes (removing Section B optional choice and the extra 20 minutes). Every subject now carries 45/90 compulsory questions.",
  "sections": [
    {
      "heading": "1. Complete NEET 2027 Subject, Question & Marking Breakdown",
      "paragraphs": [
        "Stop using outdated 2022–2024 mock papers that still give 200 minutes and Section B choices! Train strictly on 180 compulsory questions in 180 minutes (2:00 PM to 5:00 PM).",
        "Confirm the official NTA 2027 Information Bulletin upon release for any minor updates."
      ],
      "table": {
        "headers": [
          "Subject",
          "Compulsory Questions",
          "Total Marks (+4 / -1)",
          "Recommended Time Split"
        ],
        "rows": [
          [
            "Physics",
            "45 Compulsory MCQs",
            "180 Marks",
            "65 – 70 mins (incl. OMR)"
          ],
          [
            "Chemistry",
            "45 Compulsory MCQs",
            "180 Marks",
            "40 – 45 mins (incl. OMR)"
          ],
          [
            "Biology (Botany + Zoology)",
            "90 Compulsory MCQs",
            "360 Marks",
            "45 – 50 mins (incl. OMR)"
          ],
          [
            "Total Exam",
            "180 Questions (All Compulsory)",
            "720 Marks | 180 Minutes",
            "+ 15 min final review buffer"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Time Management (180 Mins)",
        "href": "/neet-time-management-180-questions-in-200-minutes"
      }
    },
    {
      "heading": "2. How Removing Section B & 20 Minutes Changes Your Strategy",
      "paragraphs": [
        "Previously, students could skip 5 tough Physics or Chemistry questions per subject inside Section B. With ALL 45 Physics and 45 Chemistry questions compulsory again—and 20 fewer minutes—skipping time-trap numericals cleanly to protect accuracy is more vital than ever!",
        "Use the 60–90 second skip cap in Round 1."
      ],
      "formulaBox": {
        "label": "2027 Pacing Benchmark",
        "formula": "180 Qs / 180 Mins = 1 Min Avg -> Bio (50m) + Chem (42m) + Phy (70m) + Review (18m)",
        "example": "Only practice on 180-minute timers and 180-row physical OMR sheets."
      },
      "bullets": [
        {
          "lead": "Zero Section B Choices",
          "text": "You can no longer cherry-pick 10 out of 15 in Section B—master core syllabus evenly."
        },
        {
          "lead": "Check Rationalized NMC Syllabus",
          "text": "Focus on active NMC chapters before spending weeks on dropped topics."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does NEET 2027 still have Section B optional questions and 200 minutes?",
      "answer": "No—NTA reverted NEET UG to its standard format of 180 compulsory questions in 180 minutes (removing the temporary Section B optional choice and extra 20 minutes)."
    },
    {
      "question": "What is the marking scheme for NEET 2027?",
      "answer": "Each correct answer awards +4 marks, each wrong answer deducts -1 mark, and unattempted questions receive 0 marks."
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
