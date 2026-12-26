import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-eligibility-top-250000-cutoff-meaning",
  "breadcrumbLabel": "JEE Adv Top 2.5 Lakh Cutoff Explained",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Eligibility",
  "metaDescription": "Understand how NTA calculates the top 2,50,000 JEE Advanced cutoff across Open, EWS, OBC-NCL, SC, ST, and PwD categories—and why ~93%ile varies slightly every year.",
  "keywords": [
    "JEE Advanced top 250000 cutoff",
    "JEE Advanced eligibility cutoff 2027",
    "JEE Main qualifying percentile for JEE Advanced"
  ],
  "h1": "JEE Advanced Eligibility: What the Top 2,50,000 Cutoff Actually Means (2027)",
  "readTime": "3 min read",
  "quickSummary": "Every year, students ask why 'top 2,50,000' doesn't mean everyone with CRL <= 2,50,000 qualifies for JEE Advanced! Because category seats have fixed percentages inside that 2,50,000 pool, a General category candidate actually needs around CRL ~95,000–1,00,000 (~93+ percentile) to qualify.",
  "sections": [
    {
      "heading": "Category-Wise Split Inside the Top 2,50,000 Pool",
      "paragraphs": [
        "NTA shortlists 2,50,000 candidates (plus ties) distributed strictly according to Central Government reservation percentages: Open (40.5%), GEN-EWS (10%), OBC-NCL (27%), SC (15%), ST (7.5%), plus 5% PwD horizontal inside each."
      ],
      "table": {
        "caption": "How Top 2,50,000 Splits Across Categories",
        "headers": [
          "Category",
          "Share of 2,50,000 Pool",
          "Approx Candidates Shortlisted",
          "Typical Qualifying Percentile"
        ],
        "rows": [
          [
            "OPEN (General)",
            "40.5%",
            "~1,01,250 (+ PwD)",
            "~91 – 93.5 %ile"
          ],
          [
            "GEN-EWS",
            "10.0%",
            "~25,000",
            "~75 – 82 %ile"
          ],
          [
            "OBC-NCL",
            "27.0%",
            "~67,500",
            "~74 – 80 %ile"
          ],
          [
            "SC",
            "15.0%",
            "~37,500",
            "~52 – 61 %ile"
          ],
          [
            "ST",
            "7.5%",
            "~18,750",
            "~40 – 48 %ile"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Attempts & Age Limit 2027",
        "href": "/jee-main-number-of-attempts-allowed-age-limit-2027"
      }
    },
    {
      "heading": "Remember: Qualifying JEE Advanced Cutoff != Getting an IIT Seat",
      "paragraphs": [
        "Clearing the ~93 percentile cutoff only grants permission to sit for JEE Advanced—to actually get a seat at any IIT, you generally need a top-15,000–17,000 CRL (or corresponding category rank) in JEE Advanced itself, plus 75% Class 12 boards!"
      ],
      "formulaBox": {
        "label": "Best-of-Two Qualifying Rule",
        "formula": "Best NTA Score Between Jan & Apr Decides Your Top-2.5L Qualification",
        "example": "If you qualify in January and slip in April, your higher January percentile still qualifies you."
      },
      "bullets": [
        {
          "lead": "Verify 75% / Top-20%ile Early",
          "text": "Don't forget IITs require 75% aggregate (65% SC/ST) or Top 20 percentile in Class 12 boards too."
        },
        {
          "lead": "Aim for 97+%ile First",
          "text": "Treating 97%ile in JEE Main as your floor secures an NIT backup while prepping freely for JEE Advanced."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why did my friend with 2,10,000 CRL rank not qualify for JEE Advanced in General category?",
      "answer": "Because Open (General) candidates receive 40.5% (~1,01,250 slots) of the 2,50,000 pool—the remaining ~1,48,750 slots are reserved for EWS, OBC-NCL, SC, ST, and PwD categories."
    },
    {
      "question": "How many unique candidates appear before selecting top 2.5 lakh?",
      "answer": "With ~13–14+ lakh unique candidates appearing across Jan and Apr, the top 1,01,250 General slots correspond roughly to the ~92–93.5+ percentile range."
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
  ],
  "officialResources": [
    {
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
    },
    {
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
    },
    {
      "label": "JoSAA Official Counseling & Cutoff Ranks",
      "url": "https://josaa.nic.in/",
      "note": "Official opening and closing ranks for IITs, NITs, IIITs, and GFTIs."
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
