import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-6-month-intensive-plan-december-to-may",
  "breadcrumbLabel": "6-Month NEET Plan (Dec to May)",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper 6-Month Intensive Plan (December to May",
  "metaDescription": "Starting or resetting your NEET drop seriously in December? Copy this month-by-month December-to-May sprint to hit 640+ by exam day.",
  "keywords": [
    "6 month NEET plan December to May",
    "NEET dropper December to May strategy",
    "can I crack NEET from December"
  ],
  "h1": "NEET Dropper 6-Month Intensive Plan (December to May Blueprint for 640+)",
  "readTime": "3 min read",
  "quickSummary": "Whether winter anxiety stalled your autumn months or you are resetting completely in December, ~150 focused days remain until NEET Sunday. That is plenty of time to lock 340+ Biology, 155+ Chemistry, and 145+ Physics—IF you drop perfectionism and execute high-ROI sprints.",
  "sections": [
    {
      "heading": "1. Month-by-Month December-to-May Sprint Calendar",
      "paragraphs": [
        "With 5–6 months left, you MUST finish 100% core syllabus by mid-March—never let lectures drag into April! Prioritize high-weightage chapters first.",
        "Keep 2:00 PM–5:00 PM daily for Physics/Chem solving and Sunday mocks."
      ],
      "table": {
        "headers": [
          "Month",
          "Syllabus & NCERT Target",
          "Testing Cadence",
          "Target Score Band"
        ],
        "rows": [
          [
            "December",
            "Human Phys, Cell, Genetics, Mole, GOC, Kinematics, Current, Modern Phy",
            "Bi-weekly part tests",
            "470 -> 530"
          ],
          [
            "January",
            "Plant Phys, Biotech, Ecology, Bonding, Coord, Thermo, Electrostatics, Optics",
            "1 cumulative test/week",
            "530 -> 575"
          ],
          [
            "February",
            "Remaining Chem (Solutions/Electrochem/Aldehydes/Amines) + Magnetism/Rotation/Fluids",
            "2 mocks/week + 12-Yr PYQs",
            "575 -> 615"
          ],
          [
            "March",
            "100% Syllabus Done by Mar 15! Full Pass #2–3 NCERT Bio + Error Log",
            "2–3 full OMR mocks/week",
            "615 -> 645"
          ],
          [
            "April – May",
            "Pass #4–6 Rapid NCERT + Formula Bible + Mistake Notebook",
            "3 OMR mocks/wk (stop 4d pre-exam)",
            "645 – 670+"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ 6-Month Dropper Plan",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. How to Finish 80 Chapters in 105 Days Without Burning Out",
      "paragraphs": [
        "Do NOT watch 12-hour full-year playlists for easy Biology/Inorganic chapters—read NCERT directly + solve 80 MCQs! Save full video lectures strictly for Mechanics, Electrostatics, Optics, GOC, and Electrochemistry.",
        "Every single day must include 3 hrs Biology NCERT, 3 hrs Physics numericals, and 2.5 hrs Chemistry."
      ],
      "formulaBox": {
        "label": "December Reset Rule",
        "formula": "100% Syllabus Done by March 15 -> 45 Pure Days Left for Multi-Pass NCERT & 15+ Full OMR Mocks!",
        "example": "Consistency over 150 winter-to-spring days transforms panic into 640+ certainty."
      },
      "bullets": [
        {
          "lead": "Cut Phone Reels Immediately",
          "text": "Reclaiming 2.5 hours/day of screen time gives +375 extra study hours before May!"
        },
        {
          "lead": "Weekly Mentor Check-In",
          "text": "Join a Mentskool dropper cohort (/mentors) so zero weeks slip unnoticed."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I score 640+ in NEET if I start seriously in December?",
      "answer": "Yes—if you have basic Class 11–12 familiarity, finish core syllabus by mid-March using NCERT + selective lectures + 12-year PYQs, and take 20+ analyzed OMR mocks between February and May."
    },
    {
      "question": "How many hours should a NEET dropper study daily from December to May?",
      "answer": "Aim for 9.5 to 11 genuinely focused hours daily (protected by 7–7.5 hours of night sleep) with zero afternoon naps between 2–5 PM."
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
