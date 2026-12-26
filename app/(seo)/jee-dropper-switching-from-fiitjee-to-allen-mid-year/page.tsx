import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-switching-from-fiitjee-to-allen-mid-year",
  "breadcrumbLabel": "Switching Coaching Mid-Drop Year",
  "examFocus": "JEE",
  "metaTitle": "Switching Coaching Mid-Drop Year (e.g., FIITJEE to Allen)",
  "metaDescription": "Thinking of leaving your offline coaching mid-year during your JEE drop? Weigh syllabus mismatch, sunk-cost fees, and smarter online/test pivots.",
  "keywords": [
    "switching coaching mid year JEE",
    "FIITJEE to Allen drop year",
    "leave coaching mid year JEE dropper"
  ],
  "h1": "Switching Coaching Mid-Drop Year (e.g., FIITJEE to Allen): Should You Do It or Pivot Online?",
  "readTime": "3 min read",
  "quickSummary": "Switching from one offline institute to another in August–October almost always hurts droppers because chapter sequences never match. Instead of chasing a second offline batch, keep your test series and pivot weak chapters to targeted online lectures + self-study.",
  "sections": [
    {
      "heading": "1. Why Mid-Year Offline Coaching Switches Backfire",
      "paragraphs": [
        "If Batch A finished Thermodynamics and started Electrostatics while Batch B is doing Optics and Rotation, you immediately inherit huge gaps in 4 chapters at once.",
        "Plus, you lose ₹80k–₹1.4L in non-refundable fees and 2–3 weeks adjusting to new teachers and module numbering."
      ],
      "table": {
        "caption": "Mid-Year Coaching Switch vs Smart Hybrid Pivot",
        "headers": [
          "Option",
          "Syllabus Continuity",
          "Cost Impact",
          "Recommended?"
        ],
        "rows": [
          [
            "Switch Offline A -> Offline B",
            "Broken (different chapter order)",
            "High (double fee loss)",
            "No (except extreme center shutdown)"
          ],
          [
            "Stay Enrolled + Fix Weak Subjects Online",
            "100% preserved",
            "Zero extra offline cost",
            "Yes (best for 80% of cases)"
          ],
          [
            "Exit Offline -> Pure Self-Study + National Test Series",
            "Full control over weak chapters",
            "Low (just test series)",
            "Yes, if offline pace is too slow/fast"
          ]
        ]
      },
      "mustRead": {
        "label": "Coaching vs Self-Study for Droppers",
        "href": "/jee-dropper-coaching-vs-self-study-comparison-2027"
      }
    },
    {
      "heading": "2. How to Execute a Clean Mid-Year Pivot Without Panicking",
      "paragraphs": [
        "If your current offline teacher in one subject is genuinely bad, keep attending the other two good classes (or tests) and replace only that weak subject with structured recorded lectures in a library.",
        "Do not jump across 3 YouTube teachers—pick one instructor per subject and finish their PYQ-aligned playlist."
      ],
      "formulaBox": {
        "label": "Mid-Year Rescue Rule",
        "formula": "Keep Existing Test Schedule + Replace Only Weak Subject With 1 Online Track = Zero Momentum Loss",
        "example": "Droppers who fix a single weak subject via focused self-study recover 30+ marks faster than switching campuses."
      },
      "bullets": [
        {
          "lead": "Never Switch Modules Mid-Year",
          "text": "Finish your existing sheet + 2019–2026 PYQs rather than buying a brand-new institute's 18 booklets in October."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What if my offline coaching center shut down or faculty left mid-year?",
      "answer": "Use a reputable online dropper crash/full batch for remaining chapters, stick to a daily 8 AM–8 PM library routine, and join an all-India CBT test series."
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
