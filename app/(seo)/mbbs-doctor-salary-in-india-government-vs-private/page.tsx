import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mbbs-doctor-salary-in-india-government-vs-private",
  "breadcrumbLabel": "MBBS Doctor Salary in India",
  "examFocus": "NEET",
  "metaTitle": "MBBS Doctor Salary in India 2027",
  "metaDescription": "Honest, unhyped salary data for plain MBBS graduates in India: internship stipends, Central/State Medical Officer pay, JR salaries, and corporate hospitals.",
  "keywords": [
    "MBBS doctor salary in India",
    "MBBS junior resident salary",
    "government vs private MBBS salary 2027"
  ],
  "h1": "MBBS Doctor Salary in India 2027: Intern, Junior Resident, Govt MO vs Private",
  "readTime": "3 min read",
  "quickSummary": "Movies and coaching ads rarely share real doctor paychecks. While senior specialist doctors earn exceptionally well, a fresh plain MBBS graduate faces modest starting pay—understanding these numbers explains why most MBBS doctors pursue MD/MS or UPSC CMS.",
  "sections": [
    {
      "heading": "1. Realistic Monthly Pay Bands for MBBS Graduates in India (2027)",
      "paragraphs": [
        "Pay differs dramatically between Central Govt / Delhi hospitals (7th Pay Commission Level 10 ~Rs 95k–1.15L/month!) and private nursing homes in smaller towns (often Rs 40k–65k/month).",
        "Here is the honest stage-by-stage breakdown."
      ],
      "table": {
        "headers": [
          "Role / Stage",
          "Government / Central Sector",
          "Private Hospital Sector"
        ],
        "rows": [
          [
            "CRMI Intern (1st Yr post-Final)",
            "Rs 12,000 – Rs 30,000+/mo (AIIMS/Delhi ~Rs 30k)",
            "Rs 0 – Rs 15,000/mo (varies widely by state)"
          ],
          [
            "Non-Acad Junior Resident (JR)",
            "Rs 75,000 – Rs 1,10,000/mo (Delhi/Central)",
            "Rs 45,000 – Rs 75,000/mo (duty/ICU RMO)"
          ],
          [
            "Govt Medical Officer (State / UPSC CMS)",
            "Rs 70,000 – Rs 1,15,000/mo + allowances/quarters",
            "N/A (Permanent govt gazetted post)"
          ],
          [
            "Experienced Plain MBBS (5+ yrs)",
            "Steady 7th Pay increments + pension/NPS",
            "Rs 80,000 – Rs 1.5L+/mo (or own GP clinic)"
          ]
        ]
      },
      "mustRead": {
        "label": "MBBS to MD/MS Career Timeline",
        "href": "/mbbs-to-md-ms-neet-pg-preparation-timeline"
      }
    },
    {
      "heading": "2. Why Plain MBBS Is Usually a Stepping Stone to MD/MS",
      "paragraphs": [
        "Notice why taking a Rs 1 crore private MBBS loan is risky: earning Rs 55k–85k/month as a Junior Resident doesn't cover massive EMIs easily until after PG!",
        "Meanwhile, qualifying UPSC CMS (Combined Medical Services) or State PSC gives plain MBBS doctors stable Class-1 Gazetted Officer jobs with strong perks and study leave options."
      ],
      "formulaBox": {
        "label": "Plain MBBS Reality Check",
        "formula": "Delhi/Central JR (~Rs 95k–1.1L/mo) vs Private ICU RMO (~Rs 50k–70k/mo)",
        "example": "Job security and social respect are high, while major financial wealth usually arrives post-MD/MS."
      },
      "bullets": [
        {
          "lead": "Explore UPSC CMS",
          "text": "UPSC Combined Medical Services recruits MBBS doctors directly into Railways, CGHS, and MCD hospitals."
        },
        {
          "lead": "Rural Posting Pay Bonus",
          "text": "Remote/tribal govt postings often include extra hardship allowances."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the starting salary of a plain MBBS doctor in India?",
      "answer": "Fresh MBBS graduates typically earn Rs 45,000–75,000/month in private hospitals as RMOs, and Rs 70,000–1,10,000/month in state/Central government Junior Resident or Medical Officer roles."
    },
    {
      "question": "Do all MBBS interns get paid the same stipend?",
      "answer": "No—stipends vary widely by state and college, ranging from ~Rs 30,000/month at AIIMS/Delhi down to Rs 12,000–20,000 in several state GMCs (and lower in some private colleges)."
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
