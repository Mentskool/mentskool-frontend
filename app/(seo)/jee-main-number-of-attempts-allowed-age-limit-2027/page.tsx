import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-number-of-attempts-allowed-age-limit-2027",
  "breadcrumbLabel": "JEE Main Attempts & Age Limit 2027",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Number of Attempts Allowed & Age Limit Rules (2027",
  "metaDescription": "Clear guide to JEE Main 2027 vs JEE Advanced attempt limits: 3 consecutive years (up to 6 sessions) for JEE Main, 2 years for JEE Adv, and zero upper age cap.",
  "keywords": [
    "JEE Main number of attempts 2027",
    "JEE Main age limit 2027",
    "how many attempts for JEE Main"
  ],
  "h1": "JEE Main Number of Attempts Allowed & Age Limit Rules (2027 Official Guide)",
  "readTime": "3 min read",
  "quickSummary": "Students routinely confuse JEE Main attempt limits with JEE Advanced limits—or panic about an age cap that NTA removed years ago. Here are the exact 2027 attempt, consecutive-year, and age-limit rules for both JEE Main and JEE Advanced.",
  "sections": [
    {
      "heading": "JEE Main vs JEE Advanced: Attempts & Age Rules Compared",
      "paragraphs": [
        "Counting starts from the year you FIRST pass Class 12—and NTA counts consecutive calendar years regardless of whether you actually sat for the exam that year!"
      ],
      "table": {
        "caption": "2027 JEE Main vs JEE Advanced Attempt & Age Rules",
        "headers": [
          "Rule",
          "JEE Main 2027 (NIT / IIIT / GFTI)",
          "JEE Advanced 2027 (IITs)"
        ],
        "rows": [
          [
            "Consecutive Years Allowed",
            "3 consecutive years (Class 12 yr + next 2 yrs)",
            "2 consecutive years (Class 12 yr + next 1 yr)"
          ],
          [
            "Max Exam Sessions",
            "Up to 6 sessions total (Jan + Apr each yr)",
            "Max 2 attempts total (once per year)"
          ],
          [
            "Upper Age Limit",
            "NO age limit (check individual institute rules)",
            "NO upper age cap (bound by 12th passing yr)"
          ],
          [
            "Example for 2027 Class 12 Batch",
            "Eligible in 2027, 2028, and 2029",
            "Eligible in 2027 and 2028 only"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Top 2.5 Lakh Cutoff Meaning",
        "href": "/jee-advanced-eligibility-top-250000-cutoff-meaning"
      }
    },
    {
      "heading": "Important Class 12 Improvement / Repeating Clarification",
      "paragraphs": [
        "If you passed Class 12 in 2025, took a drop in 2026, and are targeting 2027: 2027 is your 3rd and FINAL eligible year for JEE Main (and you are no longer eligible for JEE Advanced). Appearing in Class 12 again as an improvement candidate does NOT reset your 3-year clock!"
      ],
      "formulaBox": {
        "label": "Best-of-Two Session Rule",
        "formula": "Appearing in Both Jan & Apr Counts as 1 Year -> Higher NTA Score Taken Automatically",
        "example": "Never skip January thinking it 'wastes an attempt'—both sessions share the same year window!"
      },
      "bullets": [
        {
          "lead": "Never Skip January Session",
          "text": "January consistently offers lower marks for 99%ile and zero board clash pressure—always write both sessions."
        },
        {
          "lead": "Check Special Institute Caps",
          "text": "While NTA has no age limit, confirm specific institute medical/age rules (e.g., Merchant Navy / Marine) if applying outside JoSAA."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many attempts are allowed for JEE Main 2027?",
      "answer": "A candidate can appear for JEE Main for 3 consecutive years starting from the year of passing Class 12 (up to 6 sessions total: January and April each year)."
    },
    {
      "question": "Is there any upper age limit for JEE Main 2027?",
      "answer": "No—NTA has no age limit for appearing in JEE Main, provided you passed Class 12 in 2025, 2026, or are appearing in 2027."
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
