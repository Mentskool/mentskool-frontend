import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-should-i-join-bds-and-reattempt-next-year",
  "breadcrumbLabel": "BDS + NEET Partial Drop",
  "examFocus": "NEET",
  "metaTitle": "Should I Join BDS and Reattempt NEET Next Year? (Pros, Cons ",
  "metaDescription": "Realistic look at joining BDS as a backup while repeating NEET for MBBS: 75% attendance load, Anatomy/Biochem exams, and state seat-leaving bonds.",
  "keywords": [
    "join BDS and reattempt NEET",
    "BDS partial drop for MBBS",
    "bond penalty leaving BDS seat"
  ],
  "h1": "Should I Join BDS and Reattempt NEET Next Year? (Pros, Cons & Bond Rules)",
  "readTime": "3 min read",
  "quickSummary": "Taking BDS as a safety net while preparing for NEET one more time sounds reassuring—yet thousands of partial droppers get trapped by strict 75% dental college attendance, prosthodontic/carving practicals, and Rs 3–10 lakh seat-leaving bond penalties!",
  "sections": [
    {
      "heading": "1. Three Things to Verify Before Taking BDS as a Backup",
      "paragraphs": [
        "Before paying Round 1 BDS admission fees, check your exact state's 'Seat-Leaving Bond'—states like Maharashtra, UP, Rajasthan, and others enforce penalties if you resign a govt BDS seat after Round 2/3.",
        "Also ask honestly: 'If I miss MBBS next year, would I happily finish BDS and practice dentistry?'"
      ],
      "table": {
        "headers": [
          "Factor",
          "Joining BDS + Partial Drop",
          "Full Drop (Zero College)"
        ],
        "rows": [
          [
            "Daily NEET Study Hours",
            "4 to 5 hours max (around 9–4 college)",
            "10+ hours + 2–5 PM mock alignment"
          ],
          [
            "College Workload",
            "Anatomy, Physiology, Dental Anatomy + tooth carving!",
            "Zero college work"
          ],
          [
            "Seat-Leaving Penalty",
            "Verify Rs 1L–10L state bond before joining!",
            "None"
          ],
          [
            "Who Succeeds Here?",
            "Score already 540–595+ needing small polish",
            "Score < 530 needing full Physics/NCERT rebuild"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 2nd Attempt After BDS/BAMS Guide",
        "href": "/neet-2nd-attempt-after-joining-bds-bams-is-it-possible"
      }
    },
    {
      "heading": "2. How to Manage 5 Hours of NEET Study Alongside First-Year BDS",
      "paragraphs": [
        "Wake at 5:30 AM for 2 hours of Physics numericals before college, use lunch/commute for NCERT Biology flashcards, and solve 80 Chemistry/Bio MCQs from 7:00–10:00 PM.",
        "First-year BDS Physiology & Biochemistry actually reinforce NEET Human Physiology and Biomolecules slightly—use that overlap smartly!"
      ],
      "formulaBox": {
        "label": "The Bond-Check Gate",
        "formula": "Verify State Govt BDS Seat-Leaving Penalty PDF -> BEFORE Paying Admission Fee!",
        "example": "Never assume leaving a government BDS seat mid-course is free."
      },
      "bullets": [
        {
          "lead": "Protect 75% Attendance",
          "text": "Falling short of 75% blocks 1st-year BDS university exams if your NEET attempt falls short."
        },
        {
          "lead": "Consider BSc If Only Using as Gap",
          "text": "A flexible BSc has zero Rs 5L resignation bonds compared to government BDS."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I leave my BDS seat if I crack MBBS in next year's NEET?",
      "answer": "Yes—legally you can resign, but many states impose a seat-leaving bond penalty (ranging from Rs 1 lakh to Rs 10 lakhs) and forfeit paid fees if you resign after counseling closes."
    },
    {
      "question": "Is BDS partial drop harder than BSc partial drop?",
      "answer": "Yes—1st-year BDS includes heavy practicals, tooth carving, and strict 75–80% attendance, leaving only 4–5 hours daily for NEET."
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
