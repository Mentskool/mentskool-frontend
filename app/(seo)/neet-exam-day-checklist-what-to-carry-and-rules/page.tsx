import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-exam-day-checklist-what-to-carry-and-rules",
  "breadcrumbLabel": "NEET Exam-Day Checklist",
  "examFocus": "NEET",
  "metaTitle": "NEET Exam-Day Checklist: What to Carry, Dress Code & NTA Rules",
  "metaDescription": "Complete NTA NEET UG exam-day checklist: admit card, postcard & passport photos, valid ID, strict dress code, and prohibited items.",
  "keywords": [
    "NEET exam day checklist",
    "what to carry for NEET exam",
    "NEET dress code rules"
  ],
  "h1": "NEET Exam-Day Checklist: What to Carry, Dress Code & NTA Rules",
  "readTime": "3 min read",
  "quickSummary": "Do not let a missing postcard photo or dress-code frisking delay spike your heart rate at the NEET center gate. Pack every NTA-mandated item the night before using this checklist.",
  "sections": [
    {
      "heading": "1. Mandatory Documents & Dress Code Checklist",
      "paragraphs": [
        "NTA conducts strict biometric and metal-detector checks at NEET centers. Carrying extra metal accessories, thick-soled shoes, or missing your 4x6 postcard photo causes unnecessary gate stress.",
        "Always verify the exact instructions printed on your official NTA NEET UG Admit Card."
      ],
      "table": {
        "headers": [
          "Category",
          "What to Carry / Wear",
          "Strictly Prohibited (Leave at Home)"
        ],
        "rows": [
          [
            "Documents",
            "Printed Admit Card (color preferred) + Proforma with 4x6 photo",
            "Digital phone copy only (not accepted)"
          ],
          [
            "Photos & ID",
            "2 extra passport photos + Original Aadhaar / PAN / Passport",
            "Photocopies of ID or expired school ID"
          ],
          [
            "Dress Code",
            "Light half-sleeve T-shirt/kurti, simple trousers/salwar, slippers",
            "Full sleeves, big buttons, brooches, watches, jewelry, shoes"
          ],
          [
            "Stationery & Water",
            "Transparent water bottle (pen is usually provided at center)",
            "Personal pens, pencil box, calculator, rough sheets"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OMR Sheet Filling Tips",
        "href": "/neet-omr-sheet-filling-tips-and-common-mistakes"
      }
    },
    {
      "heading": "2. Gate Timing & Pre-Entry Timeline",
      "paragraphs": [
        "Reach your exam center at least 60 to 75 minutes before gate closing time (usually 1:30 PM sharp; gates close strictly!).",
        "Use the washroom 20 minutes before entering the exam room so you never lose 5 precious minutes mid-paper."
      ],
      "formulaBox": {
        "label": "Saturday Night Packing Rule",
        "formula": "Transparent Folder = Admit Card + Proforma + 2 Passport Photos + Original Govt ID",
        "example": "Keep the folder beside your slippers at 8 PM Saturday so Sunday morning stays completely calm."
      },
      "bullets": [
        {
          "lead": "Postcard Photo (4x6 inch)",
          "text": "Paste the exact same white-background photo used in your application form onto the Proforma sheet."
        },
        {
          "lead": "Thumb Impression",
          "text": "Follow admit card instructions carefully—often left-hand thumb impression is done at home cleanly."
        },
        {
          "lead": "Zero Watches or Hairpins",
          "text": "Avoid metallic hair clips, belts, rings, and smartwatches to clear security in 30 seconds."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do I need to carry my own pen to the NEET exam?",
      "answer": "No, NTA provides an official ballpoint pen inside the examination hall; personal pens and stationery are prohibited."
    },
    {
      "question": "Are shoes allowed in the NEET exam hall?",
      "answer": "NTA dress code recommends open slippers or low-heel sandals; closed shoes and thick soles are usually disallowed at security checks."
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
