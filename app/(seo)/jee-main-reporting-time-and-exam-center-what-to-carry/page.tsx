import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-reporting-time-and-exam-center-what-to-carry",
  "breadcrumbLabel": "JEE Reporting Time & What to Carry",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Reporting Time & Exam Center Checklist",
  "metaDescription": "Complete NTA JEE Main 2027 exam-day checklist: gate closing time, valid original IDs, transparent pen/bottle rules, dress code, and prohibited items.",
  "keywords": [
    "JEE Main reporting time",
    "what to carry to JEE Main exam center",
    "JEE Main dress code prohibited items"
  ],
  "h1": "JEE Main Reporting Time & Exam Center Checklist: What to Carry (2027)",
  "readTime": "3 min read",
  "quickSummary": "NTA exam centers lock their gates strictly 30 minutes before exam start (8:30 AM for Shift 1, 2:30 PM for Shift 2)—arriving even 2 minutes late means automatic disqualification. Pack every required item the night before using this checklist.",
  "sections": [
    {
      "heading": "Gate Closing Timings & Mandatory Exam-Day Checklist",
      "paragraphs": [
        "For Shift 1 (9:00 AM–12:00 PM), aim to reach the center gate by 7:45 AM. For Shift 2 (3:00 PM–6:00 PM), reach by 1:45 PM."
      ],
      "table": {
        "caption": "JEE Main 2027 What to Carry vs Prohibited",
        "headers": [
          "Category",
          "Carry / Wear This",
          "Leave at Home (Prohibited)"
        ],
        "rows": [
          [
            "Admit Card & Photos",
            "Printed Admit Card + 2 identical passport photos",
            "Phone digital copy (not accepted)"
          ],
          [
            "Original Govt ID",
            "Original Aadhaar / PAN / Passport / Voter ID / Driving License",
            "Photocopies, ration card, or expired school IDs"
          ],
          [
            "Stationery & Water",
            "Simple transparent ballpoint pen + transparent water bottle",
            "Geometry box, rough sheets (provided inside), calculators"
          ],
          [
            "Dress Code",
            "Comfortable half-sleeve/simple clothes, open footwear",
            "Watches (analog/smart), rings, chains, thick jackets/belts"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Exam-Day Mistakes to Avoid",
        "href": "/jee-main-exam-day-mistakes-to-avoid"
      }
    },
    {
      "heading": "Inside the CBT Lab: Mouse, Rough Sheets & Bio-Breaks",
      "paragraphs": [
        "Test your mouse scroll and click during the 15-minute pre-exam check—ask the invigilator immediately to swap terminals if a mouse lags! Rough sheets are handed out inside; write your Name & Roll No on top and drop them in the exit box."
      ],
      "formulaBox": {
        "label": "Gate Cutoff Rule",
        "formula": "Reach 75 Mins Early (7:45 AM Shift 1 / 1:45 PM Shift 2) -> Zero Gate Stress",
        "example": "Biometric verification and frisking take 20–30 minutes at large iON Digital hubs."
      },
      "bullets": [
        {
          "lead": "Diabetic / Medical Candidates",
          "text": "NTA permits sugar tablets/fruits (bananas/apples/oranges) and transparent water bottles for diabetic students—verify exact clause in admit card."
        },
        {
          "lead": "Keep Backup Photo",
          "text": "Carry 2 extra passport photos (same as uploaded) for the attendance sheet."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When do JEE Main exam center gates close?",
      "answer": "Gates close strictly 30 minutes before exam commencement—8:30 AM for the 9:00 AM morning shift and 2:30 PM for the 3:00 PM afternoon shift."
    },
    {
      "question": "Are rough sheets provided inside the JEE Main exam hall?",
      "answer": "Yes—NTA invigilators provide A4 rough sheets inside the computer lab; personal rough paper is strictly prohibited."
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
