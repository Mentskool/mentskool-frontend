import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-technical-glitch-during-exam-what-to-do",
  "breadcrumbLabel": "Technical Glitch During JEE Exam",
  "examFocus": "JEE",
  "metaTitle": "Technical Glitch During JEE Main Exam",
  "metaDescription": "Computer froze, mouse lagged, or server disconnected in your JEE Main CBT lab? Follow these exact on-spot steps so you don't lose test minutes.",
  "keywords": [
    "technical glitch during JEE Main exam",
    "computer hang JEE Main what to do",
    "JEE Main exam center complaint"
  ],
  "h1": "Technical Glitch During JEE Main Exam: Immediate Rights & Complaint Steps",
  "readTime": "4 min read",
  "quickSummary": "Sitting in front of a frozen monitor while the 180-minute countdown keeps ticking—or losing 15 minutes to a biometric server crash—can derail months of preparation. Knowing exactly how NTA's CBT timer works and what to demand on the spot protects your time and creates an official paper trail.",
  "sections": [
    {
      "heading": "Step-by-Step Protocol If Your CBT Terminal Crashes or Lags",
      "paragraphs": [
        "Good news first: in NTA's iON Digital CBT system, your saved answers AND remaining countdown timer are stored continuously on the local server—restarting or switching terminals normally preserves your exact remaining time!"
      ],
      "table": {
        "caption": "On-Spot Action Plan for Exam-Hall Tech Glitches",
        "headers": [
          "Glitch Scenario",
          "Do This IMMEDIATELY",
          "Never Do This"
        ],
        "rows": [
          [
            "Mouse / Screen freezes for > 30 sec",
            "Raise hand calmly & demand immediate terminal swap/reboot",
            "Don't bang the mouse or sit quietly for 10 minutes!"
          ],
          [
            "Answers disappeared / Timer jumped",
            "Call Invigilator + Center Observer to witness screen time",
            "Don't wait until 12:00 PM exit to complain"
          ],
          [
            "Center-wide server / power failure (> 20 mins)",
            "Ask Center Superintendent for written Incident Certificate / log entry",
            "Don't walk out of the lab without written acknowledgement"
          ],
          [
            "Post-Exam Same-Day Escalation",
            "Email jeemain@nta.ac.in within 4 hrs with Roll No, Center Code & Seat No",
            "Don't wait 5 days until provisional key releases"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Answer Key Objection Tips",
        "href": "/jee-main-answer-key-objection-success-rate-and-tips"
      }
    },
    {
      "heading": "Why Always Clicking 'Save & Next' Protects Every Answer",
      "paragraphs": [
        "Get into the habit of clicking 'Save & Next' cleanly after bubbling every question (even during mocks)—because 'Marked for Review' WITHOUT clicking an option isn't evaluated, and saving continuously keeps your local server log 100% synced if a terminal reboots."
      ],
      "formulaBox": {
        "label": "The Instant Terminal-Swap Rule",
        "formula": "Freeze > 30 Seconds -> Hand Up Immediately -> Invigilator Swaps PC With Remaining Timer Preserved!",
        "example": "Write down your exact seat/terminal number and time lost on a corner of your rough sheet just in case."
      },
      "bullets": [
        {
          "lead": "Test Mouse Before 9:00 AM",
          "text": "Move cursor across all 4 corners and test scrolling during the 15-min pre-exam login window."
        },
        {
          "lead": "Stay Calm—Use Box Breathing",
          "text": "If a reboot takes 3 minutes, close your eyes and breathe slowly so adrenaline doesn't ruin Q1–Q10 afterward."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are my solved answers lost if my JEE Main computer shuts down mid-exam?",
      "answer": "No—saved answers are synced continuously on the local exam server, and when the invigilator logs you onto a replacement terminal, your saved responses and remaining countdown time resume cleanly."
    },
    {
      "question": "What should I do if a technical glitch wasted my exam time without timer compensation?",
      "answer": "Report it immediately to the Center Superintendent inside the hall, get a written incident acknowledgement if possible, and email NTA Helpline the exact same day with your Roll Number and Center Code."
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
