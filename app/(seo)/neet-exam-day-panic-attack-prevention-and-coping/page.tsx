import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-exam-day-panic-attack-prevention-and-coping",
  "breadcrumbLabel": "Exam-Day Panic Prevention",
  "examFocus": "NEET",
  "metaTitle": "NEET Exam-Day Panic Attack Prevention & On-Spot Coping Guide",
  "metaDescription": "Stop freezing in the NEET exam hall: pre-exam sleep protocol, the 60-second box breathing reset, and how to handle 3 tough opening questions.",
  "keywords": [
    "NEET exam day panic",
    "exam anxiety NEET hall",
    "how to stay calm in NEET exam"
  ],
  "h1": "NEET Exam-Day Panic Attack Prevention & On-Spot Coping Guide",
  "readTime": "3 min read",
  "quickSummary": "Blanking out on the first 5 questions of NEET can cost 60+ marks even if you prepared for two years. Use this proven exam-hall protocol to prevent adrenaline spikes and recover within 60 seconds if panic hits.",
  "sections": [
    {
      "heading": "1. What Triggers Exam-Hall Panic & Exact Counter-Moves",
      "paragraphs": [
        "Most NEET panic attacks happen in the first 15 minutes when students open a tough Physics section first or hit 3 unfamiliar Biology statements in a row.",
        "Remember: NTA papers have 180 questions—3 tough questions do NOT mean the entire paper is impossible!"
      ],
      "table": {
        "headers": [
          "Panic Trigger",
          "Body / Mind Reaction",
          "60-Second Exam-Hall Reset"
        ],
        "rows": [
          [
            "3 hard questions in a row",
            "Racing heart, 'I forgot everything!'",
            "Skip all 3 immediately, flip to your strongest Bio chapter"
          ],
          [
            "Invigilator announcement / noise",
            "Lost concentration mid-numerical",
            "Close eyes 10 sec, 4-4-4-4 box breathing, reread last line"
          ],
          [
            "Running behind on clock",
            "Rushing OMR & mis-bubbling",
            "Do 10-question micro-sprints; lock easy +4s first"
          ],
          [
            "Comparing neighbor's speed",
            "Thinking others know more",
            "Remember most fast flippers guess blindly; focus on accuracy"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Exam-Day Checklist & Rules",
        "href": "/neet-exam-day-checklist-what-to-carry-and-rules"
      }
    },
    {
      "heading": "2. 48-Hour Pre-Exam Nervous System Conditioning",
      "paragraphs": [
        "Never pull an all-nighter before NEET Sunday—7.5 hours of sleep on Saturday night is worth +30 marks in reading accuracy.",
        "Simulate the exact 2:00 PM–5:00 PM hall conditions (no AC if your center lacks it, mask/water rules, same lunch timing) in your last 5 mocks."
      ],
      "formulaBox": {
        "label": "60-Second Box Breathing Reset",
        "formula": "Inhale 4 sec -> Hold 4 sec -> Exhale 4 sec -> Hold 4 sec (Repeat 3x)",
        "example": "Three cycles take 48 seconds and physically drop your heart rate so working memory returns online."
      },
      "bullets": [
        {
          "lead": "Start With Your Anchor Subject",
          "text": "Begin with Biology (Botany/Zoology) to bank quick confidence in the first 40 minutes."
        },
        {
          "lead": "Zero Post-Exam Guessing",
          "text": "Eat a light, familiar lunch at 11:30 AM—avoid heavy oily food that causes 2 PM sluggishness."
        },
        {
          "lead": "Carry Backup Comfort",
          "text": "Arrive 60 minutes early at the exam center so traffic delays never spike your adrenaline."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should I do if I blank out during the NEET exam?",
      "answer": "Put your pen down for 30 seconds, take 3 slow box-breathing cycles, drink a sip of water, and switch to an easy Biology section to rebuild rhythm."
    },
    {
      "question": "Why does starting with Biology reduce exam panic?",
      "answer": "Familiar NCERT Biology questions generate quick +4 wins in the first 20 minutes, calming adrenaline before Physics."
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
