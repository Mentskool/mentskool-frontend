import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "anki-flashcards-for-neet-biology-ready-to-use-guide",
  "breadcrumbLabel": "Anki Setup for NEET Biology",
  "examFocus": "NEET",
  "metaTitle": "Anki Flashcards for NEET Biology",
  "metaDescription": "Configure Anki cleanly for NEET UG Biology and Inorganic Chemistry: FSRS/optimal intervals, Cloze cards from NCERT, and avoiding card overload.",
  "keywords": [
    "Anki for NEET biology",
    "Anki flashcards NEET setup",
    "spaced repetition NEET"
  ],
  "h1": "Anki Flashcards for NEET Biology: Ready-to-Use Setup & Spaced Repetition Guide",
  "readTime": "3 min read",
  "quickSummary": "Anki's spaced repetition algorithm shows you an NCERT fact right before you are about to forget it—turning 20 minutes a day into near-100% recall of Biological Classification, Morphology examples, and Inorganic trends.",
  "sections": [
    {
      "heading": "1. Optimal Anki Settings for NEET UG (Zero Overwhelm)",
      "paragraphs": [
        "Most NEET students quit Anki in week 3 because they download a bloated 8,000-card premade deck with 400 daily reviews. Start small: build or trim to ~400–800 high-yield Cloze cards.",
        "Enable Anki's built-in FSRS scheduler (or set New Cards/day = 15–20 and Max Reviews/day = 80) so reviews never exceed 20 minutes."
      ],
      "table": {
        "headers": [
          "Anki Setting / Feature",
          "Recommended NEET Value",
          "Why It Prevents Burnout"
        ],
        "rows": [
          [
            "Card Type",
            "Cloze Deletion & Image Occlusion",
            "Paste NCERT diagrams & mask labels in 10 seconds"
          ],
          [
            "New Cards / Day",
            "15 – 25 cards max",
            "Keeps daily review queue under 20 minutes"
          ],
          [
            "Deck Structure",
            "1 Master Deck ('NEET NCERT') with chapter tags",
            "Interleaves Class 11 & 12 recall naturally"
          ],
          [
            "Review Timing",
            "Fixed 20-min slot (e.g. 9:30 PM)",
            "Builds automatic habit without phone distraction"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Create Effective Flashcards for NEET",
        "href": "/how-to-create-effective-flashcards-for-neet-biology"
      }
    },
    {
      "heading": "2. Image Occlusion for NCERT Biology Diagrams",
      "paragraphs": [
        "Use Anki's Image Occlusion tool on NCERT diagrams (heart, nephron, brain, embryo sac, DNA replication fork) to hide 5 labels and quiz yourself rapidly.",
        "Remember: Anki supplements NCERT reading and PYQs—never spend 2 hours making pretty cards instead of solving MCQs!"
      ],
      "formulaBox": {
        "label": "The 20-Minute Anki Cap",
        "formula": "Max 20 Mins Anki / Day -> 95% Long-Term Recall of Examples & Diagrams",
        "example": "If Anki takes over 25 minutes daily, pause new cards for 4 days until the queue clears."
      },
      "bullets": [
        {
          "lead": "Make Your Own Error Cards",
          "text": "Personal Cloze cards made from YOUR mock mistakes stick 3x better than huge premade decks."
        },
        {
          "lead": "Turn Off Notifications",
          "text": "Use Anki in full-screen/offline mode so phone apps don't distract you."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Anki really useful for NEET Biology?",
      "answer": "Yes—especially for retaining rote-heavy NCERT examples, Morphology, Plant/Animal Kingdom, and Inorganic Chemistry exceptions via spaced repetition."
    },
    {
      "question": "Should I download a huge 10,000-card Anki deck for NEET?",
      "answer": "Avoid giant uncurated decks—they cause 300+ reviews daily. Build a crisp 500-card personal deck from NCERT tables and your mock errors."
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
