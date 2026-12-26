import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-friends-in-college-dealing-with-fomo",
  "breadcrumbLabel": "NEET Dropper FOMO & Friends",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper FOMO: How to Handle Friends Entering MBBS or",
  "metaDescription": "Watching friends wear white coats or enjoy college fests while you repeat NEET? Practical mindset and social boundaries to stay calm and win.",
  "keywords": [
    "NEET dropper FOMO friends in MBBS",
    "dealing with friends in college NEET drop",
    "NEET dropper loneliness"
  ],
  "h1": "NEET Dropper FOMO: How to Handle Friends Entering MBBS or College Without Breaking",
  "readTime": "3 min read",
  "quickSummary": "Medical aspirants often take 1–2 drops—in fact, over 55% of MBBS seats in India go to droppers! Watching schoolmates post college photos hurts in August–October, but a single May exam flips your entire trajectory.",
  "sections": [
    {
      "heading": "1. The Reality of Medical Admissions (Droppers Are the Majority)",
      "paragraphs": [
        "Unlike engineering where many enter straight after Class 12, AIIMS and Government Medical Colleges are filled heavily with 1st and 2nd droppers.",
        "In MBBS, nobody asks your drop count on Day 1—everyone starts the exact same 5.5-year journey together."
      ],
      "table": {
        "caption": "FOMO Trigger vs Grounded Medical Reality",
        "headers": [
          "Trigger",
          "Emotional Thought",
          "Grounded Truth"
        ],
        "rows": [
          [
            "Friend's White Coat / Stethoscope Reel",
            "'I got left behind forever'",
            "55%+ of next year's GMC MBBS batch will be droppers like you"
          ],
          [
            "Relatives asking 'Still preparing?'",
            "Shame & irritation",
            "Answer briefly: 'Targeting a govt MBBS seat this May—prep is on track'"
          ],
          [
            "Quiet evenings at study table",
            "Loneliness",
            "Schedule 15-min Sunday check-in with family or a mentor"
          ]
        ]
      },
      "mustRead": {
        "label": "Phone Detox for NEET Droppers",
        "href": "/neet-dropper-phone-addiction-digital-detox-plan"
      }
    },
    {
      "heading": "2. Mute Social Feeds & Anchor to Your May Target",
      "paragraphs": [
        "Mute Instagram stories and WhatsApp status updates from college-going peers until May. Protecting your mental quiet is self-preservation, not jealousy.",
        "Spend 15 minutes every Sunday reviewing your Biology + Chemistry progress so your confidence comes from data, not social comparison."
      ],
      "formulaBox": {
        "label": "MBBS Timeline Truth",
        "formula": "8 Months Quiet Discipline -> 5.5-Year Govt MBBS Seat (Zero ₹80L Private Debt!)",
        "example": "Saving ₹70–90 Lakhs in private medical fees by winning a govt seat makes a 1-year drop one of the highest-ROI decisions in India."
      },
      "bullets": [
        {
          "lead": "Never Isolate From Family Completely",
          "text": "Eat one meal a day with family without discussing exam stress."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What percentage of MBBS students in India are droppers?",
      "answer": "Roughly 55% to 65% of students entering government MBBS seats via NEET-UG took at least one drop year."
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
