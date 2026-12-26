import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-score-improvement-timeline-realistic",
  "breadcrumbLabel": "NEET Dropper Score Timeline",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Score Improvement Timeline",
  "metaDescription": "How fast should your NEET mock score rise from 420 to 640+ during a drop year? Realistic month-by-month benchmarks for Biology, Chemistry, and Physics.",
  "keywords": [
    "NEET dropper score improvement timeline",
    "400 to 650 in NEET dropper",
    "realistic NEET mock score progression"
  ],
  "h1": "NEET Dropper Score Improvement Timeline: Realistic Month-by-Month Trajectory to 640+",
  "readTime": "3 min read",
  "quickSummary": "Jumping from 420 to 640+ in NEET happens in stages: Biology climbs first (months 1–3), Chemistry stabilizes next (months 3–5), and Physics + full-syllabus revision push you past 630 in the final 90 days.",
  "sections": [
    {
      "heading": "1. Realistic Month-by-Month Score Progression (420 -> 645+)",
      "paragraphs": [
        "Do not expect 640/720 in October when Class 12 chapters aren't finished yet. Track subject-wise growth instead of panicking over one early total.",
        "Notice how Biology acts as your anchor while Chemistry and Physics compound."
      ],
      "table": {
        "caption": "Realistic NEET Dropper Trajectory (Starting ~420 -> Target 645)",
        "headers": [
          "Month",
          "Biology (/360)",
          "Chemistry (/180)",
          "Physics (/180)",
          "Total (/720)"
        ],
        "rows": [
          [
            "June – July",
            "250 – 275",
            "95 – 115",
            "65 – 85",
            "410 – 475"
          ],
          [
            "Aug – Sept",
            "285 – 305",
            "115 – 130",
            "85 – 105",
            "485 – 540"
          ],
          [
            "Oct – Dec",
            "310 – 325",
            "130 – 145",
            "105 – 125",
            "545 – 595"
          ],
          [
            "Jan – March",
            "325 – 340",
            "145 – 160",
            "120 – 138",
            "590 – 638"
          ],
          [
            "April – May (Peak)",
            "335 – 350",
            "155 – 170",
            "130 – 150",
            "620 – 670"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics 0 to 120 Strategy",
        "href": "/neet-dropper-physics-zero-to-120-marks-strategy"
      }
    },
    {
      "heading": "2. Why Scores Surge in March–April",
      "paragraphs": [
        "Once your syllabus finishes by January/February and you run 3 full NCERT + PYQ revision loops, retention clicks across all 90+ chapters simultaneously.",
        "Keep pushing steady through winter—March and April are where 560 scorers break 640+."
      ],
      "formulaBox": {
        "label": "640+ Target Split",
        "formula": "Biology (340) + Chemistry (160) + Physics (140) = 640/720",
        "example": "Locking Biology at 335+ first gives you massive psychological safety for Physics."
      },
      "bullets": [
        {
          "lead": "Audit Your Bio Score First",
          "text": "If Biology is under 310 by December, pause extra Physics books and run 2 straight weeks of pure NCERT Bio."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a 380–450 scorer jump to 640+ in one NEET drop year?",
      "answer": "Yes—this is one of the most common successful NEET dropper jumps when Biology NCERT is mastered early and Physics is rebuilt sequentially."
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
