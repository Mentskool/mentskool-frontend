import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-fitness-weight-loss-exercise-routine",
  "breadcrumbLabel": "NEET Dropper Fitness & Health",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Fitness & Health Routine",
  "metaDescription": "Gaining weight or feeling sleepy at 3 PM during your NEET drop? Follow this 20-minute desk-recovery, posture, and nutrition routine.",
  "keywords": [
    "NEET dropper fitness routine",
    "weight loss exercise NEET dropper",
    "avoid sleepiness while studying NEET"
  ],
  "h1": "NEET Dropper Fitness & Health Routine: Beat Fatigue, Back Pain & Weight Gain in 20 Mins/Day",
  "readTime": "3 min read",
  "quickSummary": "NEET is a 3-hour afternoon endurance test (2:00 PM–5:00+ PM). If junk snacking, poor posture, and zero movement give you afternoon brain fog, a simple 20-minute evening walk + smart hydration directly raises your mock focus.",
  "sections": [
    {
      "heading": "1. The 20-Minute Dropper Health & Afternoon-Alertness Plan",
      "paragraphs": [
        "Heavy refined-carb lunches and sitting motionless for 10 hours trigger a brutal 2:30 PM slump—right when actual NEET begins!",
        "Pair a lighter lunch with 20 minutes of brisk evening cardio and simple neck/lower-back stretches."
      ],
      "table": {
        "caption": "Simple Physical Habits That Boost NEET Endurance",
        "headers": [
          "Area",
          "Dropper Mistake",
          "20-Min Daily Fix"
        ],
        "rows": [
          [
            "Afternoon Slump (2–5 PM)",
            "Heavy oily lunch + studying on bed",
            "Moderate lunch + sit upright at desk during 2–5 PM"
          ],
          [
            "Evening Movement",
            "Zero sunlight or walking for weeks",
            "20–25 min brisk walk / skipping at 6:00 PM"
          ],
          [
            "Late-Night Cravings",
            "Maggi, biscuits, sugary chai at 11 PM",
            "Roasted makhana, almonds, or warm milk"
          ],
          [
            "Posture & Neck Pain",
            "Hunching over NCERT for 4 hrs straight",
            "Raise book at 30° angle + 3-min shoulder stretch hourly"
          ]
        ]
      },
      "mustRead": {
        "label": "Weekly Mock Analysis Checklist",
        "href": "/neet-dropper-mock-test-analysis-checklist-weekly"
      }
    },
    {
      "heading": "2. Training Your Body Clock for the 2:00 PM NEET Slot",
      "paragraphs": [
        "Never nap between 2:00 PM and 5:00 PM! If your brain expects a nap at 2:30 PM for 8 months, you will feel groggy on exam day.",
        "If you need a power nap, keep it 20 minutes max before 1:45 PM, or skip naps altogether and sleep 7 hours at night."
      ],
      "formulaBox": {
        "label": "2 PM Peak Alertness Rule",
        "formula": "No 2–5 PM Naps + 20-Min Evening Walk + 7 Hrs Night Sleep = Sharp Exam-Hall Stamina",
        "example": "Physical stamina protects your accuracy in the final 45 minutes of NEET when Physics fatigue usually hits."
      },
      "bullets": [
        {
          "lead": "Get Vitamin D & B12 Checked If Chronically Exhausted",
          "text": "Indoor droppers frequently develop low Vitamin D/B12—fixable with a simple blood test and doctor advice."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much sleep does a NEET dropper need?",
      "answer": "6.5 to 7.5 hours of consistent night sleep. Sleeping 4–5 hours destroys memory consolidation for Biology examples and Organic reactions."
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
