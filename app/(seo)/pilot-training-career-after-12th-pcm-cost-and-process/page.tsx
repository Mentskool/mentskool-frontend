import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "pilot-training-career-after-12th-pcm-cost-and-process",
  "breadcrumbLabel": "Commercial Pilot Career & Cost",
  "examFocus": "JEE",
  "metaTitle": "Commercial Pilot Training After 12th PCM",
  "metaDescription": "Dream of flying commercial airliners? Understand the step-by-step CPL process after 12th PCM: DGCA Class 1 Medical, ₹45L–₹1.2Cr costs, and Indigo/Air India Cadet paths.",
  "keywords": [
    "pilot training after 12th PCM",
    "commercial pilot license cost India",
    "DGCA CPL process India"
  ],
  "h1": "Commercial Pilot Training After 12th PCM: Exact Cost, DGCA Exams & Cadet Programs",
  "readTime": "3 min read",
  "quickSummary": "Becoming a Commercial Pilot in India requires 10+2 with Physics & Maths (no JEE needed!), DGCA Class 2 & Class 1 Medical clearance, 200 hours of flying, and DGCA ground exams. Budget ₹45–60 Lakhs for conventional CPL + Type Rating, or ₹95L–₹1.2Cr for airline cadet programs.",
  "sections": [
    {
      "heading": "1. Step-by-Step CPL Roadmap & Real Cost Breakdown",
      "paragraphs": [
        "NEVER pay a single rupee to any flying club before passing your DGCA Class 2 and Class 1 Medical fitness tests—medical disqualification cannot be bypassed later.",
        "Compare conventional CPL (cheaper, you apply to airlines yourself afterward) vs Airline Cadet Pilot Programs (IndiGo/Air India—higher upfront fee, structured airline absorption)."
      ],
      "table": {
        "caption": "Conventional CPL vs Airline Cadet Program (2026–2027 Estimates)",
        "headers": [
          "Factor",
          "Conventional CPL + Type Rating",
          "Airline Cadet Program (e.g., IndiGo/AI)"
        ],
        "rows": [
          [
            "Total Cost (CPL + A320/B737 TR)",
            "₹45L – ₹65 Lakhs",
            "₹95L – ₹1.25 Crore"
          ],
          [
            "Time to Cockpit",
            "2.5 – 4 years (depends on airline hiring)",
            "18 – 26 months (structured pipeline)"
          ],
          [
            "Job Guarantee",
            "Apply via open airline vacancies",
            "Conditional Letter of Intent (LOI) if you pass all checks"
          ],
          [
            "Junior First Officer Pay",
            "₹1.8L – ₹2.8L/month (post-line release)",
            "₹1.8L – ₹2.8L/month -> ₹6L–₹9L+ as Captain"
          ]
        ]
      },
      "mustRead": {
        "label": "Army, Navy & Air Force Entries",
        "href": "/army-navy-airforce-entrance-after-12th-pcm-pcb"
      }
    },
    {
      "heading": "2. Exact 5-Step Sequence (Don't Skip Step 1!)",
      "paragraphs": [
        "Step 1: Get DGCA Computer Number & pass Class 2 -> Class 1 Medical. Step 2: Clear DGCA Ground Exams (Air Navigation, Meteorology, Air Regulations, Technical General, RTR).",
        "Step 3: Complete 200 flying hours at a DGCA/ICAO-approved school (India, South Africa, US, NZ). Step 4: Convert license & complete Airbus A320 / Boeing 737 Type Rating."
      ],
      "formulaBox": {
        "label": "Pilot Safety Rule",
        "formula": "Class 1 Medical FIRST -> Clear DGCA Ground Papers -> Then Pay Flying School",
        "example": "Clearing DGCA ground exams before flying saves 4–6 months of expensive hostel/visa delays."
      },
      "bullets": [
        {
          "lead": "What If I Didn't Have Physics/Maths in 12th?",
          "text": "You can clear Physics and Maths through NIOS On-Demand exams to become eligible for DGCA CPL."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do I need JEE Main to become a commercial pilot?",
      "answer": "No! Commercial Pilot License (CPL) only requires passing Class 12 with Physics and Mathematics (minimum marks vary by cadet program, typically 51–60%)."
    }
  ],
  "relatedGuides": [
    {
      "label": "Alternative Careers After JEE",
      "href": "/jee-failed-alternative-career-options-2027",
      "tag": "JEE Guide"
    },
    {
      "label": "Alternative Careers After NEET",
      "href": "/neet-failed-alternative-career-options-2027",
      "tag": "NEET Guide"
    },
    {
      "label": "MBBS vs Engineering 10-Yr ROI",
      "href": "/mbbs-vs-engineering-salary-comparison-10-year-view",
      "tag": "Comparison"
    },
    {
      "label": "Book 1:1 Mentor Call (₹0)",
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
