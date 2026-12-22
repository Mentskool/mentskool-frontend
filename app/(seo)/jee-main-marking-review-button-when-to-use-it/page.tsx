import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-marking-review-button-when-to-use-it",
  "breadcrumbLabel": "JEE Mark for Review Strategy",
  "examFocus": "JEE",
  "metaTitle": "JEE Main 'Mark for Review' Button: Exact Rules & When to Use It (vs Answered & Marked)",
  "metaDescription": "Does 'Marked for Review' count in JEE Main scoring? Learn the exact NTA color-palette rules and how to use Mark for Review to gain +15 marks.",
  "keywords": [
    "JEE Main mark for review",
    "answered and marked for review JEE",
    "NTA CBT palette rules"
  ],
  "h1": "JEE Main 'Mark for Review' Button: Exact Rules & When to Use It (vs Answered & Marked)",
  "readTime": "11 min read",
  "quickSummary": "Confusing 'Marked for Review' (purple) with 'Answered & Marked for Review' (purple with green dot) can cost you marks or waste precious review time. Master the exact NTA palette logic before your next mock.",
  "sections": [
    {
      "heading": "1. NTA Question Palette Colors: What Actually Gets Evaluated",
      "paragraphs": [
        "On the NTA CBT screen, only two statuses count toward your final score: Green ('Answered') and Purple with a small green dot ('Answered & Marked for Review').",
        "Plain Purple ('Marked for Review' without saving an option) is NOT evaluated—use it strictly as a bookmark for questions you skipped on Pass 1 and want to revisit in Pass 2."
      ],
      "table": {
        "caption": "NTA CBT Palette Status & Evaluation Rules",
        "headers": [
          "Button / Status",
          "Color Icon",
          "Evaluated by NTA?",
          "Best Use Case"
        ],
        "rows": [
          [
            "Save & Next",
            "Green",
            "Yes",
            "100% confident answer"
          ],
          [
            "Mark for Review & Next (No option)",
            "Purple",
            "No",
            "Skipped question to try in Round 2"
          ],
          [
            "Save & Mark for Review (Option picked)",
            "Purple + Green dot",
            "Yes",
            "90% sure, want to double-check arithmetic if time remains"
          ],
          [
            "Clear Response",
            "White / Red",
            "No",
            "Remove a risky guess before time runs out"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Question Attempt Sequence",
        "href": "/jee-main-question-paper-sequence-should-i-go-serial"
      }
    },
    {
      "heading": "2. The 2-Minute Review Sweep Rule at T-12 Minutes",
      "paragraphs": [
        "During Pass 1, keep your Purple ('Marked for Review') list tight—ideally 6 to 10 solvable-but-lengthy questions, not 25 impossible ones.",
        "At the 2-hour-48-minute mark, jump straight to your Purple and Purple-Green-dot numbers instead of scrolling linearly through all 75 questions."
      ],
      "formulaBox": {
        "label": "Purple-Dot Conversion Rule",
        "formula": "Plain Purple = Skip Bookmark (0 marks) | Purple + Green Dot = Scored Answer (Check only if time left)",
        "example": "Using Save & Mark for Review on 4 doubtful calculations lets you protect your score even if the timer ends early."
      },
      "bullets": [
        {
          "lead": "Never Leave Wild Guesses in Purple+Green",
          "text": "Because it IS evaluated, only pick an option if you have eliminated at least 2 choices or verified the formula."
        },
        {
          "lead": "Write Box Tags on Your Rough Pad",
          "text": "Tag marked question numbers on your rough pad so Round 2 starts from your existing equations."
        }
      ]
    },
    {
      "heading": "Common Exam-Hall Mistakes in JEE Mark for Review Strategy (And How to Prevent Them)",
      "paragraphs": [
        "Even well-prepared students lose 12 to 20 marks in JEE Main because small procedural slips compound under a 3-hour countdown.",
        "Running a simple pre-exam rehearsal for JEE Mark for Review Strategy ensures your working memory stays 100% on Physics, Chemistry, and Maths instead of center logistics or UI confusion."
      ],
      "table": {
        "caption": "Top Exam-Day Pitfalls vs Topper Safeguards (JEE Mark for Review Strategy)",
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
      "heading": "7-Day Pre-Exam Rehearsal Plan for JEE Mark for Review Strategy",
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
      "question": "Will 'Answered & Marked for Review' be checked if I forget to change it to Green?",
      "answer": "Yes. Per NTA guidelines, any question with a selected option under 'Answered & Marked for Review' (purple with green dot) is evaluated in your final score."
    },
    {
      "question": "How many questions should I mark for review per paper?",
      "answer": "Aim for 6–10 realistic Round-2 candidates. Marking 25+ questions clutters your palette and makes Round 2 overwhelming."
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
