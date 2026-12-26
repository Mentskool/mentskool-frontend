import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-question-paper-leaked-history-and-security-measures",
  "breadcrumbLabel": "NEET Security & Anti-Leak Rules",
  "examFocus": "NEET",
  "metaTitle": "NEET Exam Security Measures, Biometrics & Rumor Rules",
  "metaDescription": "How NTA secures NEET UG centers with biometrics, jammers, CCTV, and AI monitoring—plus why aspirants must ignore fake Telegram 'leak' scams.",
  "keywords": [
    "NEET paper security measures",
    "fake NEET paper leak scam Telegram",
    "NTA NEET biometrics CCTV rules"
  ],
  "h1": "NEET Exam Security Measures, Biometrics & Rumor Rules (Student Guide 2027)",
  "readTime": "3 min read",
  "quickSummary": "Every April and May, scam Telegram channels and WhatsApp groups flood students with fake 'leaked NEET paper' offers—stealing money, spreading panic, and getting gullible accounts flagged. Focus 100% on real preparation while understanding NTA's strict center security and your own exam-day compliance.",
  "sections": [
    {
      "heading": "1. NTA Center Security Measures & Avoiding Exam-Week Scams",
      "paragraphs": [
        "NTA enforces multi-layer security across centers—including Aadhaar/biometric verification, live CCTV monitoring, signal jammers, and strict frisking—and actively prosecutes paper-tampering scams under the Public Examinations (Prevention of Unfair Means) Act.",
        "For genuine students, zero good ever comes from engaging with exam-week rumor channels."
      ],
      "table": {
        "headers": [
          "Security / Rumor Area",
          "What NTA Enforces",
          "Smart Student Rule"
        ],
        "rows": [
          [
            "Biometric & Photo Check",
            "Aadhaar/biometric scan at entry + mid-exam verification",
            "Keep Aadhaar biometrics updated & carry original ID"
          ],
          [
            "Dress Code & Metal Frisking",
            "Half sleeves, light clothes, slippers, no metal/watches",
            "Follow dress code strictly to clear gate in 30 secs"
          ],
          [
            "Telegram 'Leak' / 'Guaranteed Qs'",
            "100% financial scams or illegal traps under Unfair Means Act",
            "Block/mute all Telegram leak channels in April–May!"
          ],
          [
            "Social Media Result Rumors",
            "Fake re-exam / bonus circulars circulate every June",
            "Trust ONLY official notices on neet.nta.nic.in!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Re-Exam Rules: When NTA Grants Retest",
        "href": "/neet-re-exam-when-does-nta-grant-retest"
      }
    },
    {
      "heading": "2. Protecting Your Mental Peace in the Final 15 Days",
      "paragraphs": [
        "Delete Telegram and mute YouTube exam-drama channels completely during the last 3 weeks before NEET! Rumors spike cortisol without adding a single mark to your OMR sheet.",
        "Trust your NCERT reads, Mistake Notebook, and calm 2–5 PM mock rhythm."
      ],
      "formulaBox": {
        "label": "Official-Source Only Rule",
        "formula": "Verify ALL Exam / Result / Re-Test News Strictly on neet.nta.nic.in -> Mute Rumor Feeds!",
        "example": "Never pay a rupee to any online 'paper/seat agent'—every medical seat runs solely through merit counseling."
      },
      "bullets": [
        {
          "lead": "Mute Noise in April",
          "text": "Stay off Twitter/X and Telegram drama from April 15 until exam evening."
        },
        {
          "lead": "Cooperate Calmly at Gate",
          "text": "Arrive 75 minutes early so biometric queues never feel rushed."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are Telegram channels claiming leaked NEET papers real?",
      "answer": "No—nearly all such channels are financial scams stealing money from panicked students using fake edited PDFs, and engaging with unfair means carries severe legal penalties."
    },
    {
      "question": "Where should I check authentic NEET exam and security updates?",
      "answer": "Rely exclusively on official NTA public notices published on neet.nta.nic.in and nta.ac.in."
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
