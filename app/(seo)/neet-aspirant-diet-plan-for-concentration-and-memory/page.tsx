import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-aspirant-diet-plan-for-concentration-and-memory",
  "breadcrumbLabel": "NEET Diet Plan for Memory",
  "examFocus": "NEET",
  "metaTitle": "NEET Aspirant Diet Plan for Concentration, Memory & 2–5 PM",
  "metaDescription": "Simple, budget-friendly Indian diet plan for NEET UG students: prevent 2 PM drowsiness during exam hours, boost memory, and avoid hostel junk.",
  "keywords": [
    "NEET aspirant diet plan",
    "brain food for NEET students",
    "diet for concentration India"
  ],
  "h1": "NEET Aspirant Diet Plan for Concentration, Memory & 2–5 PM Alertness",
  "readTime": "3 min read",
  "quickSummary": "Because NEET UG takes place from 2:00 PM to 5:00 PM, your lunch directly controls your Biology and Physics accuracy. Simple Indian meal timing keeps you sharp through the entire afternoon without crashing.",
  "sections": [
    {
      "heading": "1. Daily Meal Blueprint Built Around 2–5 PM Exam Hours",
      "paragraphs": [
        "Huge plates of white rice, oily parathas, or sugary desserts at 1:00 PM spike insulin and trigger heavy drowsiness right at 2:15 PM.",
        "Keep lunch moderate and balanced with dal, curd, vegetables, and 2 rotis (or small rice portion)."
      ],
      "table": {
        "headers": [
          "Meal",
          "Home / Hostel Smart Options",
          "Skip / Limit",
          "Why It Helps"
        ],
        "rows": [
          [
            "7:30 AM Breakfast",
            "2 eggs or paneer bhurji + oats/poha/idli + 5 almonds",
            "Skipping breakfast or sugar-only biscuits",
            "Fuels morning NCERT recall"
          ],
          [
            "12:45 PM Lunch",
            "2 rotis + dal + sabzi + bowl of curd/buttermilk",
            "Heavy biryani, fried pakoras, huge rice plate",
            "Keeps 2–5 PM mock brain alert"
          ],
          [
            "5:15 PM Snack",
            "Roasted chana, makhana, banana/apple, sprouts",
            "Instant noodles, samosas, sodas",
            "Clean evening energy"
          ],
          [
            "8:15 PM Dinner",
            "Light khichdi/roti-dal-sabzi + warm milk",
            "Late 11:30 PM junk takeout",
            "Supports 7.5 hrs deep sleep"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Aspirant Sleep Schedule Guide",
        "href": "/neet-aspirant-sleep-schedule-7-hours-vs-8-hours"
      }
    },
    {
      "heading": "2. Hydration & Micronutrient Checks for NEET Aspirants",
      "paragraphs": [
        "Drink 2.5 to 3 liters of water across the day—even mild dehydration causes midday headaches and slows reading speed.",
        "Many Indian students studying indoors all year develop low Vitamin D or B12, causing unexplained exhaustion—ask a doctor if fatigue persists."
      ],
      "formulaBox": {
        "label": "Exam-Window Lunch Rule",
        "formula": "Eat Light at 12:30 PM + 1 Glass Water -> Peak Alertness at 2:00–5:00 PM",
        "example": "Never test a heavy or unfamiliar restaurant meal the afternoon before or day of NEET."
      },
      "bullets": [
        {
          "lead": "Limit Caffeine After 3 PM",
          "text": "Too much evening tea/coffee ruins deep sleep where NCERT facts consolidate."
        },
        {
          "lead": "Keep Desk Snacks Clean",
          "text": "Keep soaked almonds, walnuts, or roasted peanuts instead of chips."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should a NEET student eat for lunch before a 2 PM exam?",
      "answer": "Eat a light, familiar home-cooked meal around 11:30 AM–12:30 PM (such as 2 rotis, dal, light sabzi, and curd) and avoid oily or high-sugar food."
    },
    {
      "question": "Do memory supplements help NEET students?",
      "answer": "Balanced everyday protein, nuts, hydration, and 7.5 hours of sleep outperform over-the-counter 'brain pills'; only take Vitamin D/B12/iron if a doctor confirms deficiency."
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
