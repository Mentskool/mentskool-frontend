import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-exam-center-different-city-travel-planning-tips",
  "breadcrumbLabel": "Outstation NEET Center Travel Tips",
  "examFocus": "NEET",
  "metaTitle": "Travelling to a Different City for NEET Exam? Complete",
  "metaDescription": "Allotted a NEET UG exam center in another city? Plan Saturday arrival, hotel proximity, Sunday lunch, and backup admit-card prints without stress.",
  "keywords": [
    "NEET exam center in different city tips",
    "outstation NEET center travel plan",
    "staying in hotel before NEET exam"
  ],
  "h1": "Travelling to a Different City for NEET Exam? Complete Logistics & Stay Guide",
  "readTime": "3 min read",
  "quickSummary": "Getting allotted a NEET exam center 150 km away in an unfamiliar city happens to lakhs of aspirants every May. One golden rule protects your 2–5 PM focus: travel on Saturday morning, inspect your school gate Saturday evening, and sleep in a quiet hotel within 15 minutes of the center.",
  "sections": [
    {
      "heading": "1. Saturday-to-Sunday Outstation NEET Travel Checklist",
      "paragraphs": [
        "Never travel 3–5 hours by bus or train on Sunday morning! Highway traffic jams, May heat, and missed trains spike adrenaline before you even open the booklet.",
        "Book a refundable hotel/guest house the exact day your City Intimation Slip drops."
      ],
      "table": {
        "headers": [
          "Timing",
          "Action Item",
          "Why It Saves Marks"
        ],
        "rows": [
          [
            "10 Days Before (City Slip)",
            "Book train/hotel in allotted city immediately",
            "Prices surge & close-by rooms sell out after Admit Card drops"
          ],
          [
            "Saturday Morning",
            "Travel calmly; reach city by 2–3 PM",
            "Avoids Sunday morning panic & heat exhaustion"
          ],
          [
            "Saturday 5:00 PM",
            "Physically visit/verify exact school gate on Google Maps",
            "Prevents confusing similarly named schools on Sunday!"
          ],
          [
            "Sunday 11:30 AM",
            "Eat light familiar food -> leave for center by 12:15 PM",
            "Reaches gate calmly 45+ mins before 1:30 PM cutoff"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Exam Center & City Preference Tips",
        "href": "/neet-exam-center-allotment-and-city-preference-tips"
      }
    },
    {
      "heading": "2. Sleep & Food Tips When Staying in an Unfamiliar Hotel",
      "paragraphs": [
        "Ask for a quiet, upper-floor non-road-facing room away from hotel elevators so street horns don't wreck Saturday night's 7.5 hours of sleep (carry foam earplugs for Saturday night sleep only!).",
        "On Sunday morning, avoid heavy spicy restaurant buffets—eat simple toast/idli/fruit and dal-roti around 11:15 AM."
      ],
      "formulaBox": {
        "label": "The Saturday Reconnaissance Rule",
        "formula": "Arrive Saturday Afternoon + Physically See Center Gate at 5 PM + Sleep < 15 Mins Away = Zero Sunday Panic",
        "example": "Book cab/auto with your parent the night before so you aren't hunting rides in May noon heat."
      },
      "bullets": [
        {
          "lead": "Carry 2 Admit Card Sets",
          "text": "Keep printed backup copies + extra photos in a second bag with your parent."
        },
        {
          "lead": "Check Return Ticket Flexibility",
          "text": "Book your Sunday evening return train/bus at least 2.5+ hours after 5:00 PM (exit takes 30–45 mins)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I visit my outstation NEET exam center one day before the exam?",
      "answer": "Yes—arriving on Saturday and physically locating your exact exam center gate Saturday evening eliminates navigation errors and Sunday morning panic."
    },
    {
      "question": "How early should I leave my hotel for a 2:00 PM NEET exam?",
      "answer": "Plan to reach the center gate by 12:15–12:30 PM (at least 60–75 minutes before the strict 1:30 PM gate closing time)."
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
