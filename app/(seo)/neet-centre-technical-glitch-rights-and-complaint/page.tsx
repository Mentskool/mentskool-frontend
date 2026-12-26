import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-centre-technical-glitch-rights-and-complaint",
  "breadcrumbLabel": "NEET Center Glitch & Rights",
  "examFocus": "NEET",
  "metaTitle": "NEET Exam Center Issues & Glitches",
  "metaDescription": "Wrong booklet, biometric lag, torn OMR, or noisy center during NEET UG? Know your exact on-spot rights and how to file an official NTA complaint same day.",
  "keywords": [
    "NEET exam center complaint",
    "wrong booklet given in NEET center",
    "torn OMR sheet NEET rights"
  ],
  "h1": "NEET Exam Center Issues & Glitches: Student Rights & Official Complaint Steps",
  "readTime": "3 min read",
  "quickSummary": "Because NEET is pen-and-paper, center issues usually involve torn/misprinted booklets, wrong language papers, slow biometric queues, or missing pens—not computer crashes. Knowing how to escalate calmly on the spot protects your rights and builds an official record.",
  "sections": [
    {
      "heading": "1. Immediate On-Spot Actions for Common NEET Center Issues",
      "paragraphs": [
        "Always remain polite yet firm with room invigilators—if an issue isn't resolved in 2 minutes, ask calmly to speak with the Center Superintendent / NTA Observer.",
        "Keep your rough work and Admit Card clean while documenting the issue."
      ],
      "table": {
        "headers": [
          "Center Issue",
          "Immediate Action Inside Hall",
          "Same-Day Post-Exam Action"
        ],
        "rows": [
          [
            "Misprinted / Missing Pages in Booklet",
            "Raise hand BEFORE bubbling OMR -> get fresh sealed booklet",
            "Ask invigilator to note replacement serial number"
          ],
          [
            "Torn / Smudged OMR Sheet Given",
            "Do NOT write Roll No on damaged sheet—demand replacement immediately!",
            "Verify new OMR Booklet Code matches Question Paper"
          ],
          [
            "Biometric / Photo Verification Delay",
            "Cooperate calmly; keep Aadhaar & 2 extra photos ready",
            "Ask invigilator if extra minutes apply for center-wide delay"
          ],
          [
            "Serious Unresolved Disruption",
            "Request Center Superintendent written note / log entry",
            "Email neet@nta.ac.in same evening with Roll No & Center Code"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Re-Exam Rules & Past Cases",
        "href": "/neet-re-exam-when-does-nta-grant-retest"
      }
    },
    {
      "heading": "2. How to Write a Clean, Actionable Complaint to NTA",
      "paragraphs": [
        "Emotional rants on social media don't trigger official reviews—send a crisp email to neet@nta.ac.in (and NTA Grievance Portal) within 12 hours containing: Candidate Name, Application No, Roll No, Center Code/Address, Room No, exact timestamp, and concise factual summary.",
        "Keep a photo of your signed Admit Card."
      ],
      "formulaBox": {
        "label": "Booklet-First Check Rule",
        "formula": "Check Booklet Code == OMR Code + Flip Through All Pages Quickly BEFORE Bubbling Q1!",
        "example": "Spotting a blank or torn page at 1:55 PM gets a clean swap; spotting it at 3:10 PM creates chaos."
      },
      "bullets": [
        {
          "lead": "Never Use Unlisted Pens",
          "text": "Only use the official black/blue ballpoint pen provided by NTA at your center."
        },
        {
          "lead": "Stay Focused After Swap",
          "text": "Take 3 deep box breaths if a booklet swap rattles your focus—don't lose the next 20 questions."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should I do if my NEET question booklet has missing or blurry pages?",
      "answer": "Immediately raise your hand and show the invigilator before bubbling answers on your OMR sheet so they can issue a replacement booklet cleanly."
    },
    {
      "question": "How do I file an official complaint about a NEET exam center issue?",
      "answer": "Report it to the Center Superintendent in writing before leaving the premises if major, and email NTA Helpline (neet@nta.ac.in) the same day with your Roll Number, Center Code, and exact incident details."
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
