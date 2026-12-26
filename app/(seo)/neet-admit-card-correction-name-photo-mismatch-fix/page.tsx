import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-admit-card-correction-name-photo-mismatch-fix",
  "breadcrumbLabel": "NEET Admit Card Mismatch Fix",
  "examFocus": "NEET",
  "metaTitle": "NEET Admit Card Errors",
  "metaDescription": "What to do if your NEET UG Admit Card has a spelling typo, blurry photo, wrong signature, or gender mismatch right before exam day.",
  "keywords": [
    "NEET admit card correction",
    "name mismatch NEET admit card",
    "wrong photo on NEET admit card"
  ],
  "h1": "NEET Admit Card Errors: Fixing Name, Photo, Signature & Category Mismatches",
  "readTime": "3 min read",
  "quickSummary": "Spotting a typo in your father's name, a cropped photo, or a swapped signature on your NEET Admit Card 3 days before the exam is terrifying—yet almost every mismatch can be handled cleanly without losing your exam attempt if you act immediately.",
  "sections": [
    {
      "heading": "1. Immediate Action Plan by Type of Admit Card Error",
      "paragraphs": [
        "First, compare your Admit Card against your Confirmation Page PDF—if the Confirmation Page was fine and only the Admit Card glitched, re-download in Incognito Chrome immediately.",
        "If the error came from your own form submission, contact NTA Helpline right away AND prepare supporting proof for the exam center."
      ],
      "table": {
        "headers": [
          "Mismatch Type",
          "Urgency",
          "Exact Fix Before Exam Sunday"
        ],
        "rows": [
          [
            "Minor spelling typo (e.g. 'Kumar' / 1 letter)",
            "Moderate",
            "Email NTA Helpline + carry Class 10 Marksheet, Aadhaar & notarized affidavit"
          ],
          [
            "Blurry / small photo or missing signature",
            "High",
            "Email neet@nta.ac.in + carry 3 clear passport photos + original ID to center"
          ],
          [
            "Wrong Category / Gender / PwD status",
            "High",
            "Email NTA immediately with Confirmation Page; follow official correction notice"
          ],
          [
            "Blank Admit Card / Download Error",
            "Immediate",
            "Switch browser/PDF viewer; call NTA Helpline 011-40759000"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Registration Mistakes & Correction",
        "href": "/neet-registration-common-mistakes-and-correction"
      }
    },
    {
      "heading": "2. How Exam Center Superintendents Handle Genuine Minor Mismatches",
      "paragraphs": [
        "NTA instructs Center Superintendents to verify candidate identity using original Govt Photo ID + extra passport photos + attendance sheet Undertaking when minor clerical typos occur—arrive 90 minutes early and politely meet the Center Superintendent with all original documents.",
        "Keep screenshots of your email to NTA as proof that you reported the issue proactively."
      ],
      "formulaBox": {
        "label": "Center-Day Mismatch Kit",
        "formula": "Admit Card + Original Aadhaar/Passport + Class 10 Marksheet + 3 Photos + Affidavit (if spelling differs)",
        "example": "Arriving 90 minutes early gives the Center Superintendent time to verify your undertaking calmly."
      },
      "bullets": [
        {
          "lead": "Use Correction Window Earlier",
          "text": "Always fix typos during NTA's 2–3 day Correction Window in March/April so Admit Card prints clean."
        },
        {
          "lead": "Follow Photo Guidelines",
          "text": "Upload a crisp white-background photo (80% face visible, no mask/sunglasses) with name & date if specified."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Will I be barred from NEET if my mother's or father's name has a 1-letter typo on the Admit Card?",
      "answer": "Usually no—email NTA Helpline immediately and carry your original Class 10 marksheet, original photo ID, and a simple notarized affidavit to the exam center early."
    },
    {
      "question": "What if my photo did not print clearly on the NEET Admit Card?",
      "answer": "Re-download from Chrome/Edge in Incognito first; if still blurry, email NTA Helpline and carry 3 clear passport photos + original Aadhaar to the center."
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
  ],
  "officialResources": [
    {
      "label": "NTA NEET-UG Official Portal (Bulletin & Admit Card)",
      "url": "https://neet.nta.nic.in/",
      "note": "Official NEET-UG information bulletin, application portal, and scorecards."
    },
    {
      "label": "National Medical Commission (NMC) Official Website",
      "url": "https://www.nmc.org.in/",
      "note": "Official NEET-UG syllabus notifications and medical college rules."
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
