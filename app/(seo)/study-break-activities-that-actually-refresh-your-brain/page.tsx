import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "study-break-activities-that-actually-refresh-your-brain",
  "breadcrumbLabel": "Productive JEE Study Breaks",
  "examFocus": "JEE",
  "metaTitle": "Study Break Activities That Actually Refresh Your Brain",
  "metaDescription": "Scrolling Instagram Reels during study breaks actually drains focus! Discover 7 science-backed 10-minute break activities that genuinely recharge your brain for JEE.",
  "keywords": [
    "study break activities JEE preparation",
    "what to do in study break JEE",
    "refresh brain between study sessions",
    "avoid phone during study breaks"
  ],
  "h1": "Study Break Activities That Actually Refresh Your Brain (For JEE)",
  "readTime": "3 min read",
  "quickSummary": "Most students take 'breaks' that leave their brain MORE tired than before: 20 minutes of Instagram Reels, YouTube Shorts, or heated Telegram chats flood your working memory with visual noise. A real break lowers eye strain and restores mental energy in 10 minutes flat.",
  "sections": [
    {
      "heading": "Smart Refreshing Breaks vs Fake Exhausting Breaks",
      "paragraphs": [
        "Your brain rests best when you switch from visual screen/book focus to light physical movement or quiet rest."
      ],
      "table": {
        "caption": "10-Minute Break Comparison for JEE Aspirants",
        "headers": [
          "Break Activity",
          "Brain Impact",
          "Verdict"
        ],
        "rows": [
          [
            "Brisk walk / Balcony sunlight / Stretching",
            "Boosts blood flow & resets eyes",
            "Best 10-min recharge"
          ],
          [
            "Hydration + Light fruit / nuts",
            "Stabilizes blood sugar without heaviness",
            "Great energy bridge"
          ],
          [
            "20-min Afternoon Power Nap (2 PM)",
            "Clears adenosine fatigue cleanly",
            "Ideal if kept strictly ≤ 25 mins"
          ],
          [
            "Instagram Reels / YouTube Shorts / Gaming",
            "Overstimulates dopamine; wrecks next study block",
            "Avoid completely during study hours"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Study 12–14 Hours a Day Without Burnout",
        "href": "/how-to-study-14-hours-a-day-without-burnout"
      }
    },
    {
      "heading": "The 20-20-20 Eye Relief Habit",
      "paragraphs": [
        "Every 20–30 minutes of screen/lecture watching, look at a distant tree or building (20+ feet away) for 20 seconds to relax eye muscles and prevent evening headaches."
      ],
      "formulaBox": {
        "label": "Break Timer Rule",
        "formula": "Set an alarm BEFORE starting any break or power nap",
        "example": "A timed 10-minute walk recharges you; an untimed 'relaxation' easily eats 90 minutes."
      },
      "bullets": [
        {
          "lead": "Keep Breaks Screen-Free",
          "text": "Save any brief phone check for one fixed 15-minute slot after dinner."
        },
        {
          "lead": "Listen to Calm Instrumental Music",
          "text": "If you enjoy music in breaks, keep it to 1–2 calm songs while stretching."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do I feel more tired after scrolling Reels during a study break?",
      "answer": "Rapid-fire short videos overload visual processing and spike dopamine, making textbook problem solving feel painfully slow afterward."
    },
    {
      "question": "Is a short afternoon nap good during JEE preparation?",
      "answer": "Yes—a 20-minute power nap before 3 PM refreshes alertness, provided it doesn't interfere with nighttime sleep (and skip naps in the final 10 days if allotted an afternoon JEE shift!)."
    },
    {
      "question": "What is the best evening break after 8 hours of study?",
      "answer": "A 25-minute outdoor walk, badminton, or light bodyweight exercise with zero study talk."
    },
    {
      "question": "How can Mentskool help balance my daily routine?",
      "answer": "Mentskool IITian mentors help you build a realistic, burnout-free daily schedule tailored to your energy."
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
