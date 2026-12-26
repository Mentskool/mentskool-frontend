import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-living-alone-in-kota-or-preparing-at-home",
  "breadcrumbLabel": "Kota vs Home for JEE Drop",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper: Living Alone in Kota vs Preparing at Home?",
  "metaDescription": "Should you move to Kota/hostel for your JEE drop year or prepare from home? Compare distraction, health, cost, and real percentile outcomes.",
  "keywords": [
    "Kota vs home for JEE dropper",
    "living alone in Kota JEE drop",
    "prepare at home vs Kota"
  ],
  "h1": "JEE Dropper: Living Alone in Kota vs Preparing at Home? Honest Pros, Cons & Cost",
  "readTime": "3 min read",
  "quickSummary": "Kota does not magically boost your percentile—only structured hours do. Move to a coaching hub only if your home environment is noisy or unsupportive; otherwise, preparing at home with a local library + test series saves money, health, and 2 hours daily.",
  "sections": [
    {
      "heading": "1. Kota Hostel vs Home + Library: Side-by-Side Comparison",
      "paragraphs": [
        "Many droppers move to Kota expecting instant motivation, only to lose 2 months to mess food illness, homesickness, or hostel distractions.",
        "A quiet local study library (₹800–₹1,500/month) near your home gives you the exact same serious study atmosphere without giving up home-cooked food and family emotional support."
      ],
      "table": {
        "caption": "Kota Hostel vs Home + Local Library (10-Month Drop Year)",
        "headers": [
          "Factor",
          "Kota / Coaching Hub",
          "Home + Local Library + Online/Tests"
        ],
        "rows": [
          [
            "Total Annual Cost",
            "₹2.2L – ₹3.5L (fees + hostel + mess)",
            "₹15k – ₹65k (online batch + library + tests)"
          ],
          [
            "Food & Health Risk",
            "High (mess food, typhoid/stomach bugs)",
            "Low (home-cooked meals, family care)"
          ],
          [
            "Peer Environment",
            "Intense, but comparison anxiety is high",
            "Calm if you use a dedicated study library"
          ],
          [
            "Time Lost to Chores",
            "45–60 mins/day (laundry, mess, commute)",
            "Near zero with family support"
          ]
        ]
      },
      "mustRead": {
        "label": "Coaching vs Self-Study for Droppers",
        "href": "/jee-dropper-coaching-vs-self-study-comparison-2027"
      }
    },
    {
      "heading": "2. When Moving to Kota Actually Makes Sense",
      "paragraphs": [
        "Moving out IS the right call if your home has constant family noise, zero private desk space, or frequent household chores that break your study blocks.",
        "If you do go to Kota, pick a single-room PG near your institute, inspect mess hygiene first, and schedule a weekly call with your parents/mentor to track mock scores."
      ],
      "formulaBox": {
        "label": "Environment ROI Formula",
        "formula": "Home Food + Local Reading Library + Weekly Mentor = Kota-Level Focus at 20% Cost",
        "example": "Staying healthy for all 10 months without a 2-week fever adds 140+ uninterrupted study hours."
      },
      "bullets": [
        {
          "lead": "Test Library Routine for 14 Days First",
          "text": "Before paying ₹1.5L in Kota deposits, try 14 days of 8 AM–8 PM at a local reading library."
        },
        {
          "lead": "Guard Mental Health",
          "text": "Isolation in a 8x10 hostel room hits droppers hardest in October–November; keep one trusted friend or mentor."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do toppers mostly come from Kota or home preparation?",
      "answer": "Top 1% rankers come from both—many online/home students now hit 99.5+ percentile using disciplined schedules, reading libraries, and national test series."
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
