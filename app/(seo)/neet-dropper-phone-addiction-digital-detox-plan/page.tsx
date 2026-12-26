import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-phone-addiction-digital-detox-plan",
  "breadcrumbLabel": "NEET Dropper Phone Detox",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Phone Addiction",
  "metaDescription": "Can't stop checking Reels, Shorts, or Telegram while studying for NEET? Use this practical 21-day phone-friction protocol.",
  "keywords": [
    "NEET dropper phone addiction",
    "digital detox plan NEET",
    "stop scrolling during NEET prep"
  ],
  "h1": "NEET Dropper Phone Addiction: 21-Day Digital Detox Plan to Save 3 Hours Every Day",
  "readTime": "3 min read",
  "quickSummary": "Willpower loses to algorithms every single time. Instead of promising 'I won't scroll today', physically remove your phone from your desk during study blocks and disable short-form video feeds.",
  "sections": [
    {
      "heading": "1. The 21-Day Friction-Based Digital Detox",
      "paragraphs": [
        "Even picking up your phone 'just for 2 minutes' fragments deep NCERT concentration for 20+ minutes afterward.",
        "Make distractions physically inconvenient to reach while keeping your NCERTs and MCQ books open on the desk."
      ],
      "table": {
        "caption": "21-Day NEET Phone Detox Steps",
        "headers": [
          "Days",
          "Action",
          "Expected Impact"
        ],
        "rows": [
          [
            "Days 1–7",
            "Delete Instagram; turn off YouTube Watch History; mute group chats",
            "Eliminates mindless Shorts/Reels rabbit holes"
          ],
          [
            "Days 8–14",
            "Keep phone in another room during 8 AM–1 PM & 2–5:30 PM",
            "Protects two unbroken 4-hour deep-study windows"
          ],
          [
            "Days 15–21",
            "Use laptop/printouts for doubts; 20-min evening phone window only",
            "Reclaims 2.5–3.5 hours/day for Biology & Physics"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Dropper FOMO & Friends",
        "href": "/neet-dropper-friends-in-college-dealing-with-fomo"
      }
    },
    {
      "heading": "2. Replacing Phone Breaks With Healthy 10-Minute Resets",
      "paragraphs": [
        "If you scroll during your 10-minute study break, your brain never rests—it stays flooded with dopamine and hates returning to NCERT.",
        "During 10-minute breaks, drink water, stretch, look out a window, or walk around the room without touching a screen."
      ],
      "formulaBox": {
        "label": "Screen-Free Break Rule",
        "formula": "50 Min NCERT/MCQ + 10 Min Screen-Free Rest = Zero Dopamine Hangover",
        "example": "Over 6 months, reclaiming 2.5 hours/day gives you 450 extra hours—enough for 3 full extra NCERT revisions."
      },
      "bullets": [
        {
          "lead": "Hand Phone to Parents at 11 PM",
          "text": "Stops 1 AM 'one last video' spirals permanently."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What if I need my phone for online NEET lectures or doubt solving?",
      "answer": "Use a laptop or tablet in focus mode if possible; if you must use a phone, download the lecture, turn off mobile data/Wi-Fi, and keep only a single study folder on your home screen."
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
