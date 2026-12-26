import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-should-i-join-bams-bhms-and-reattempt-neet",
  "breadcrumbLabel": "BAMS/BHMS + NEET Repeat Plan",
  "examFocus": "NEET",
  "metaTitle": "Should I Join BAMS / BHMS and Reattempt NEET Next Year? (2027",
  "metaDescription": "Honest guide to taking a BAMS or BHMS seat through AACCC/State AYUSH counseling while preparing for NEET MBBS: Sanskrit/anatomy load, bonds, and schedule.",
  "keywords": [
    "join BAMS and reattempt NEET",
    "BAMS BHMS partial drop NEET",
    "AYUSH counseling bond rules NEET"
  ],
  "h1": "Should I Join BAMS / BHMS and Reattempt NEET Next Year? (2027 Guide)",
  "readTime": "3 min read",
  "quickSummary": "AACCC and State AYUSH counseling often run a few weeks after MBBS rounds, tempting borderline 450–560 NEET aspirants to lock a BAMS or BHMS seat as a backup while repeating NEET. Weigh the 1st-year Sanskrit/Samhita workload and state bond rules carefully before committing.",
  "sections": [
    {
      "heading": "1. BAMS / BHMS Partial Drop: Workload & Bond Reality",
      "paragraphs": [
        "In 1st-year BAMS (NCISM 18-month new curriculum), you study Sanskrit, Padartha Vigyana, Kriya Sharira, and Rachana Sharira—which takes significant memorization alongside 75% mandatory attendance.",
        "Like BDS, government BAMS/BHMS colleges in several states charge seat-leaving bonds if you quit after admission."
      ],
      "table": {
        "headers": [
          "Course",
          "1st-Yr Study Load",
          "Overlap With NEET",
          "Bond / Exit Check"
        ],
        "rows": [
          [
            "BAMS",
            "Heavy (Anatomy + Physiology + Sanskrit/Samhita)",
            "Modest (Physiology overlap)",
            "Check state AYUSH seat-leaving bond (often Rs 1L–5L)"
          ],
          [
            "BHMS",
            "Moderate-Heavy (Anatomy, Physiology, Organon)",
            "Modest (Physiology overlap)",
            "Verify state & college original-document retention rules"
          ],
          [
            "Full Drop (No AYUSH)",
            "Zero college subjects",
            "100% NEET focus + 2–5 PM mocks",
            "Zero bond risk"
          ]
        ]
      },
      "mustRead": {
        "label": "BDS + NEET Partial Drop Guide",
        "href": "/neet-should-i-join-bds-and-reattempt-next-year"
      }
    },
    {
      "heading": "2. When Joining BAMS/BHMS Makes Complete Sense",
      "paragraphs": [
        "Only take BAMS or BHMS if you genuinely respect and are willing to complete that degree if MBBS doesn't happen next year—never join purely as a 'placeholder' if you hate Ayurveda/Homeopathy.",
        "If you ARE happy with BAMS as a Plan B and scored 520+ in NEET, 4.5 focused daily hours can still give you a real shot at MBBS."
      ],
      "formulaBox": {
        "label": "Plan-B Respect Test",
        "formula": "Only Join BAMS/BHMS If You'd Proudly Practice It If Next NEET Falls Short",
        "example": "Respecting your backup removes constant panic and lets you study calmly."
      },
      "bullets": [
        {
          "lead": "Check AACCC vs State AYUSH",
          "text": "AACCC (aaccc.gov.in) handles 15% AIQ + National Institutes (NIA Jaipur, ITRA Jamnagar, BHU) separately from state AYUSH."
        },
        {
          "lead": "Confirm Original Doc Return",
          "text": "Ask clearly about bond fee & TC release timeline if upgrading to MBBS next year."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I prepare for NEET MBBS while doing 1st year BAMS?",
      "answer": "Yes—many students do, though 75% attendance and new subjects like Sanskrit and Samhita leave only 4 to 5 hours daily for NEET revision."
    },
    {
      "question": "Are there seat-leaving penalties if I leave a government BAMS college for MBBS?",
      "answer": "Several states enforce a bond penalty if you resign a government AYUSH seat after final counseling rounds—always read your state AYUSH brochure first."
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
