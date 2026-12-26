import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-which-subject-to-attempt-first-in-exam",
  "breadcrumbLabel": "NEET Subject Attempt Order",
  "examFocus": "NEET",
  "metaTitle": "NEET: Which Subject to Attempt First in the Exam Hall?",
  "metaDescription": "Compare Biology-Chemistry-Physics vs Physics-first orders in NEET UG and find the optimal sequence to maximize marks and calm.",
  "keywords": [
    "which subject to attempt first in NEET",
    "NEET paper attempt order",
    "Biology Chemistry Physics order NEET"
  ],
  "h1": "NEET: Which Subject to Attempt First in the Exam Hall?",
  "readTime": "3 min read",
  "quickSummary": "For over 90% of 650+ NEET scorers, the winning order is Biology -> Chemistry -> Physics. Here is why starting with Biology protects your confidence and when a slight variation makes sense.",
  "sections": [
    {
      "heading": "1. Subject Order Comparison: Pros, Cons & Who It Fits",
      "paragraphs": [
        "Starting with Physics is risky: two tricky Mechanics calculations in the first 10 minutes can eat 12 minutes, spike anxiety, and cause rushed mistakes in Biology later.",
        "Starting with Biology puts 320+ potential marks on your OMR sheet within the first 50 minutes."
      ],
      "table": {
        "headers": [
          "Order",
          "Time Flow (180 Min)",
          "Pros",
          "Who Should Use It"
        ],
        "rows": [
          [
            "Bio -> Chem -> Phy (Recommended)",
            "50m + 45m + 70m + 15m buffer",
            "Fastest confidence boost, protects high-ROI Bio",
            "90% of aspirants (300–700+ range)"
          ],
          [
            "Chem -> Bio -> Phy",
            "45m + 50m + 70m + 15m buffer",
            "Good if Organic/Inorganic warms up brain",
            "Students strong in Chem who rush Bio if tired"
          ],
          [
            "Phy -> Chem -> Bio",
            "65m + 45m + 55m + 15m buffer",
            "Fresh brain for tough calculations",
            "Only 680+ toppers whose Physics accuracy > 95%"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Biology Attempt vs Skip Guide",
        "href": "/neet-biology-should-i-attempt-all-questions-or-skip"
      }
    },
    {
      "heading": "2. How to Test Your Order Before May",
      "paragraphs": [
        "Test your chosen subject order across at least 8 consecutive full-length mocks—never experiment with a brand-new order on exam Sunday!",
        "Even inside Biology, you can start with whichever sub-section (Botany or Zoology) looks cleaner on the first page."
      ],
      "formulaBox": {
        "label": "Standard Topper Sequence",
        "formula": "Biology (0–50m) -> Chemistry (50–95m) -> Physics (95–165m) -> Review (165–180m)",
        "example": "Banking 120+ easy marks by minute 50 keeps adrenaline low for Physics calculations."
      },
      "bullets": [
        {
          "lead": "Never Switch Mid-Exam Without Reason",
          "text": "Only jump sections early if you hit 4 unusually tough questions consecutively."
        },
        {
          "lead": "Lock 1 Order by March",
          "text": "Keep the exact same sequence for your final 10 mocks."
        },
        {
          "lead": "Keep OMR Synced",
          "text": "Bubble each subject completely before flipping to the next subject."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do most NEET toppers attempt Biology first?",
      "answer": "Biology carries 50% of the paper (360 marks) and requires minimal calculation, allowing aspirants to bank 320+ marks in 45–50 minutes calmly."
    },
    {
      "question": "Is attempting Physics first a bad idea in NEET?",
      "answer": "For most students, yes—if Physics is lengthy, you risk running out of time for easy NCERT Biology marks at the end."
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
