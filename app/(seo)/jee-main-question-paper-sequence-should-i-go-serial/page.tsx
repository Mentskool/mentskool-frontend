import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-question-paper-sequence-should-i-go-serial",
  "breadcrumbLabel": "JEE Question Attempt Sequence",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Question Paper Sequence: Should You Attempt Serially or Subject-Wise?",
  "metaDescription": "Should you solve JEE Main Q1 to Q75 in order or jump between Chemistry, Physics, and Maths? Compare the exact time-split sequences toppers use.",
  "keywords": [
    "JEE Main question paper sequence",
    "attempt order JEE Main",
    "should I solve JEE serially"
  ],
  "h1": "JEE Main Question Paper Sequence: Should You Attempt Serially or Subject-Wise?",
  "readTime": "11 min read",
  "quickSummary": "Solving JEE Main strictly serially from Q1 to Q75 without skipping traps is one of the fastest ways to run out of time on easy questions. Use a 2-round subject-first sequence instead.",
  "sections": [
    {
      "heading": "1. Serial Solving vs 2-Round Subject Sequence",
      "paragraphs": [
        "In JEE Main, NTA shuffles question difficulty randomly inside each subject. Going blindly serial often gets students stuck for 8 minutes on a tough Q4 in Maths while missing 5 effortless questions at Q20–Q25.",
        "Top 99+ percentile scorers almost always run Chemistry first (35–40 mins), Physics second (55–65 mins), and Maths third (75–85 mins)—using a 2-pass filter inside each subject."
      ],
      "table": {
        "caption": "Subject Order & Time Budget for 99+ Percentile",
        "headers": [
          "Order",
          "Subject",
          "Target Time",
          "Why This Sequence Works"
        ],
        "rows": [
          [
            "1st",
            "Chemistry (25 Qs)",
            "35–40 mins",
            "Fastest marks; builds early confidence & 20-min time buffer"
          ],
          [
            "2nd",
            "Physics (25 Qs)",
            "55–60 mins",
            "Formula-based questions convert cleanly with fresh focus"
          ],
          [
            "3rd",
            "Mathematics (25 Qs)",
            "70–80 mins",
            "Lengthy calculations get maximum uninterrupted runway"
          ],
          [
            "Final",
            "Review Round",
            "10–15 mins",
            "Convert 3–4 'Marked for Review' medium questions"
          ]
        ]
      },
      "mustRead": {
        "label": "Mark for Review Button Strategy",
        "href": "/jee-main-marking-review-button-when-to-use-it"
      }
    },
    {
      "heading": "2. How to Run the 2-Pass Rule Inside Every Subject",
      "paragraphs": [
        "In Pass 1, solve every question you know how to start within 15 seconds. If a question looks lengthy or unfamiliar, click 'Mark for Review & Next' without guilt.",
        "If your strongest subject happens to be Physics instead of Chemistry, you can swap 1st and 2nd—just never start the paper with a 90-minute Maths grind."
      ],
      "formulaBox": {
        "label": "The 90-Second Ego Rule",
        "formula": "Read (15s) + Setup (30s) -> No Clear Path? Mark & Skip Immediately!",
        "example": "Skipping 4 time-sink traps saves 16 minutes—enough to solve 6 easy questions later in the paper."
      },
      "bullets": [
        {
          "lead": "Test Your Sequence in 5 Full Mocks",
          "text": "Never try a brand-new attempt order for the first time on actual JEE Main day."
        },
        {
          "lead": "Handle Numericals Smartly",
          "text": "Since negative marking applies to numerical questions too, only attempt those with verified units and rounding."
        }
      ]
    },
    {
      "heading": "Common Exam-Hall Mistakes in JEE Question Attempt Sequence (And How to Prevent Them)",
      "paragraphs": [
        "Even well-prepared students lose 12 to 20 marks in JEE Main because small procedural slips compound under a 3-hour countdown.",
        "Running a simple pre-exam rehearsal for JEE Question Attempt Sequence ensures your working memory stays 100% on Physics, Chemistry, and Maths instead of center logistics or UI confusion."
      ],
      "table": {
        "caption": "Top Exam-Day Pitfalls vs Topper Safeguards (JEE Question Attempt Sequence)",
        "headers": [
          "Pitfall",
          "Score Impact",
          "Simple Safeguard"
        ],
        "rows": [
          [
            "Last-minute panic at center gate",
            "-10 to -15 marks from rushed start",
            "Reach reporting gate 45 mins before close"
          ],
          [
            "Misreading negative/numerical rules",
            "-5 to -12 marks",
            "Verify units, sign & rounding on every numerical"
          ],
          [
            "Getting stuck 6+ mins on one question",
            "Misses 3 easy questions at the end",
            "Hard 90-second skip rule on Pass 1"
          ],
          [
            "Messy rough work or skipped review",
            "Avoidable sign & exponent slips",
            "Use numbered 4-quadrant boxes on rough sheet"
          ]
        ]
      }
    },
    {
      "heading": "7-Day Pre-Exam Rehearsal Plan for JEE Question Attempt Sequence",
      "paragraphs": [
        "Treat your final three mock tests before JEE Main as full dress rehearsals—wake up at the exact exam-day hour, eat the same light breakfast, use numbered rough boxes, and practice the exact CBT button flow.",
        "By test day, every action feels automatic."
      ],
      "bullets": [
        {
          "lead": "Days 7–5 Before Exam",
          "text": "Simulate exact 9:00 AM–12:00 PM or 3:00 PM–6:00 PM shift timing with official 2024–2026 papers."
        },
        {
          "lead": "Days 4–2 Before Exam",
          "text": "Pack transparent document folder, water bottle, and check outstation/local commute plan."
        },
        {
          "lead": "Final 24 Hours",
          "text": "Zero heavy new mocks; light formula scan + 7.5 hours sleep."
        }
      ]
    },
    {
      "heading": "Why a Calm First 20 Minutes Sets Up Your Entire Percentile",
      "paragraphs": [
        "The first 20 minutes inside the NTA lab determine your heart rate for the remaining 160 minutes. Starting with your fastest subject (usually Chemistry) locks 10–12 early wins and calms nerves immediately.",
        "Remember that every JEE Main shift is normalized—if a paper feels unusually tough, it is tough for everyone in that shift."
      ],
      "formulaBox": {
        "label": "Exam-Day Execution Formula",
        "formula": "Prepared Logistics + Clean Rough Pad + 2-Round CBT Flow = Peak Shift Percentile",
        "example": "Protecting just 3 silly mistakes and converting 2 skipped easy questions adds +20 marks."
      }
    },
    {
      "heading": "Final 48-Hour Center & Document Checklist",
      "paragraphs": [
        "Lay out every required document on your desk two nights before the exam so your exam morning is completely calm."
      ],
      "table": {
        "caption": "Mandatory JEE Main Exam-Day Kit",
        "headers": [
          "Item",
          "Requirement",
          "Backup Tip"
        ],
        "rows": [
          [
            "Admit Card",
            "2 clear color/B&W printouts",
            "Save PDF on phone + parent's phone"
          ],
          [
            "Original Govt ID",
            "Aadhaar / Passport / PAN / DL",
            "If minor name mismatch, add Class 10 Marksheet"
          ],
          [
            "Passport Photos",
            "2 extra (same as application form)",
            "Keep inside transparent zip pouch"
          ],
          [
            "Water & Pen",
            "Transparent unlabeled bottle",
            "Carry 1 transparent ballpoint pen as backup"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "Can I switch freely between Physics, Chemistry, and Maths on the JEE Main screen?",
      "answer": "Yes. The NTA CBT interface has top tabs for Physics, Chemistry, and Mathematics, allowing you to jump between subjects anytime during the 3 hours."
    },
    {
      "question": "Is Maths-first ever a good idea in JEE Main?",
      "answer": "Rarely. Maths in recent JEE Main sessions is lengthy; spending 90+ minutes upfront often leaves you rushed and error-prone in easy Chemistry questions."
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
