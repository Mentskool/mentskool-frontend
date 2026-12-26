import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-inorganic-chemistry-last-2-months-plan",
  "breadcrumbLabel": "NEET Inorganic Last 2 Months",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Inorganic Chemistry",
  "metaDescription": "Keep forgetting p-block, d/f-block, and Coordination exceptions? Use this 60-day NCERT Inorganic retention plan for 55+/60 in NEET.",
  "keywords": [
    "NEET inorganic chemistry last 2 months",
    "how to remember inorganic chemistry NEET",
    "NCERT inorganic revision plan"
  ],
  "h1": "NEET Dropper Inorganic Chemistry: Last 2 Months Revision Plan for Full Marks",
  "readTime": "3 min read",
  "quickSummary": "Inorganic Chemistry is the highest-speed scoring block in NEET—15 questions take barely 8 minutes in the exam hall if NCERT trends and exceptions are fresh. Replace marathon cramming with 25-minute daily active recall.",
  "sections": [
    {
      "heading": "1. The 60-Day Inorganic Retention Schedule",
      "paragraphs": [
        "Start with Periodic Table and Chemical Bonding (VSEPR, MOT, Hybridization, Dipole Moment)—these two conceptual chapters explain 50% of Inorganic logic.",
        "Then run Coordination Compounds and d/f-block + p-block trends on a 7-day spaced repetition loop using NCERT tables."
      ],
      "table": {
        "caption": "60-Day Inorganic Chemistry Chapter Priority",
        "headers": [
          "Days",
          "Chapter Focus",
          "High-Yield NCERT Targets"
        ],
        "rows": [
          [
            "Days 1–15",
            "Periodic Classification + Chemical Bonding",
            "Bond order, MOT, VSEPR shapes, Fajan's rules, H-bonding"
          ],
          [
            "Days 16–30",
            "Coordination Compounds",
            "IUPAC, CFT, magnetic moment, isomerism, spectrochemical series"
          ],
          [
            "Days 31–45",
            "d & f-Block + Salt Analysis",
            "KMnO4/K2Cr2O7 reactions, lanthanoid contraction, oxidation states"
          ],
          [
            "Days 46–60",
            "p-Block (Updated Syllabus) + Full 10-Yr Inorganic PYQs",
            "Oxoacids, anomalous properties, all NCERT exceptions"
          ]
        ]
      },
      "mustRead": {
        "label": "Organic Chemistry Restart Plan",
        "href": "/neet-dropper-organic-chemistry-restart-approach"
      }
    },
    {
      "heading": "2. The 'Blank-Page Exception Recall' Trick",
      "paragraphs": [
        "Simply highlighting NCERT yellow and pink doesn't test memory. Close the book every Saturday and write out all color/magnetic/oxidation-state exceptions on a blank sheet.",
        "Re-reading what you forgot takes 10 minutes and locks it for May."
      ],
      "formulaBox": {
        "label": "Inorganic Speed Advantage",
        "formula": "25 Mins/Day NCERT Active Recall = 14/15 Correct in Under 9 Exam Minutes",
        "example": "Saving 15 minutes in Inorganic gives you vital buffer time for lengthy NEET Physics calculations."
      },
      "bullets": [
        {
          "lead": "Verify Current NTA Syllabus",
          "text": "Focus heaviest on retained NCERT chapters (Bonding, Coordination, d/f-block, Periodic, select p-block) per the latest NMC/NTA bulletin."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many times should I read NCERT Inorganic before NEET?",
      "answer": "Aim for 5–6 rapid active passes of NCERT Bonding, Coordination, and d/f-block tables in the final 60 days."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
      "href": "/book-call",
      "tag": "1:1 Call"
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
