import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-many-books-to-follow-per-subject-for-jee",
  "breadcrumbLabel": "How Many Books Per Subject for JEE",
  "examFocus": "JEE",
  "metaTitle": "How Many Books Should You Follow Per Subject for JEE?",
  "metaDescription": "Stop book-hoarding: exact minimalist 2-to-3-book stack per subject (Physics, Chemistry, Maths) that actually gets finished and delivers 99+%ile.",
  "keywords": [
    "how many books for JEE preparation",
    "minimalist booklist JEE Main Advanced",
    "best books per subject JEE 2027"
  ],
  "h1": "How Many Books Should You Follow Per Subject for JEE? (Minimalist 2027 Stack)",
  "readTime": "3 min read",
  "quickSummary": "A cluttered desk with 18 half-used JEE books creates daily guilt and zero mastery. Almost every 99+%iler and Top-1,000 IIT ranker follows a strict minimalist stack: 1 primary concept/problem source + 1 PYQ archive per subject (plus NCERT).",
  "sections": [
    {
      "heading": "The Minimalist 2027 JEE Booklist (Maximum 2–3 Resources/Subject)",
      "paragraphs": [
        "Pick EITHER Coaching Modules OR 1 Reference Book Series per subject—never try to finish both simultaneously!"
      ],
      "table": {
        "caption": "Optimal Minimalist Book Count Per Subject",
        "headers": [
          "Subject",
          "Core Theory / Practice (Pick ONE)",
          "Mandatory Companion",
          "Total Books"
        ],
        "rows": [
          [
            "Physics",
            "Coaching Sheets OR HC Verma (+ DC Pandey/PG)",
            "NCERT (12th Modern/Semi) + PYQ Archive",
            "2 – 3 max"
          ],
          [
            "Chemistry",
            "Class Notes + N. Avasthi (Phys) / MS Chauhan L1 (Org)",
            "NCERT Class 11 & 12 (Bible!) + PYQ Archive",
            "3 – 4 thin books"
          ],
          [
            "Mathematics",
            "Coaching Sheets OR Cengage/Arihant",
            "PYQ Archive (2019–2026 Main + Adv)",
            "2 max (unit-wise)"
          ]
        ]
      },
      "mustRead": {
        "label": "Coaching Material vs Reference Books",
        "href": "/is-coaching-material-sufficient-without-reference-books"
      }
    },
    {
      "heading": "Why Finishing 1 Book Twice Beats 4 Books Once",
      "paragraphs": [
        "Your first pass through a chapter teaches ~50% of the patterns; your SECOND pass—re-solving ONLY the 20% starred tricky questions—locks 95% exam speed!"
      ],
      "formulaBox": {
        "label": "The Desk-Clearing Rule",
        "formula": "Max 2 Practice Sources + 1 PYQ Book Per Subject -> Pack Everything Else Into a Cupboard!",
        "example": "Out of sight means zero mental overwhelm."
      },
      "bullets": [
        {
          "lead": "Audit Your Shelf Today",
          "text": "Put duplicate books away in a box until April."
        },
        {
          "lead": "Star Tough Questions",
          "text": "Mark the top 15–20% hardest questions on Pass 1 so Pass 2 takes 1/4th the time."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many books are ideal per subject for JEE Main and Advanced?",
      "answer": "Two to three focused resources per subject—specifically NCERT (especially Chemistry), one primary problem source (coaching modules or one standard book), and one PYQ archive."
    },
    {
      "question": "Is solving 1 book 3 times really better than 3 different books?",
      "answer": "Yes—repeating starred tricky problems from one trusted book builds pattern speed and memory far better than skimming three different books once."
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
