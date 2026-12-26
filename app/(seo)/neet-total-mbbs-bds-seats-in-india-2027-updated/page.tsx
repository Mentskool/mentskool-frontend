import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-total-mbbs-bds-seats-in-india-2027-updated",
  "breadcrumbLabel": "Total MBBS & BDS Seats in India 2027",
  "examFocus": "NEET",
  "metaTitle": "Total MBBS, BDS, BAMS & AYUSH Seats in India (2027 Updated",
  "metaDescription": "Complete breakdown of total medical seats filled through NEET UG 2027: ~1.15L+ MBBS, ~27,000+ BDS, and ~52,000+ AYUSH (BAMS/BHMS/BUMS) seats.",
  "keywords": [
    "total MBBS seats in India 2027",
    "total BDS BAMS seats NEET 2027",
    "how many government medical seats in India"
  ],
  "h1": "Total MBBS, BDS, BAMS & AYUSH Seats in India (2027 Updated Overview)",
  "readTime": "3 min read",
  "quickSummary": "Every NEET UG aspirant competes for a share of roughly 2 lakh+ total medical, dental, and AYUSH seats across India—yet only ~58,000+ of those are affordable government MBBS seats! Understanding the full seat pyramid helps you set realistic rank targets.",
  "sections": [
    {
      "heading": "1. Complete NEET UG Seat Pyramid Across India (2027)",
      "paragraphs": [
        "Exact seat counts rise slightly each summer as NMC grants Letters of Permission (LoP) to new medical colleges—always verify the final MCC & State seat matrices published before Round 1.",
        "Here is the macro breakdown across medical, dental, and AYUSH streams."
      ],
      "table": {
        "headers": [
          "Course Stream",
          "Approx Total Seats in India",
          "Govt / Subsidized Share",
          "Counseling Body"
        ],
        "rows": [
          [
            "MBBS (750+ Colleges)",
            "~1,15,000 – 1,20,000+ seats",
            "~58,000+ Govt (incl. AIIMS/JIPMER)",
            "MCC (15% AIQ/AIIMS/Deemed) + State DMEs (85%)"
          ],
          [
            "BDS (Dental ~320+ Colleges)",
            "~27,000 – 28,000 seats",
            "~3,500+ Govt Dental (GDCs)",
            "MCC + State DMEs"
          ],
          [
            "AYUSH (BAMS/BHMS/BUMS/BSMS)",
            "~52,000+ seats",
            "~7,000+ Govt AYUSH",
            "AACCC (15% AIQ/National) + State AYUSH"
          ],
          [
            "BVSc & AH (15% VCI + State)",
            "~5,000+ seats (~600+ VCI AIQ)",
            "Mostly Govt Veterinary Colleges",
            "VCI (15% AIQ) + State Vet Univs"
          ]
        ]
      },
      "mustRead": {
        "label": "Newly Approved Medical Colleges 2026–27",
        "href": "/neet-new-medical-colleges-approved-2026-2027-list"
      }
    },
    {
      "heading": "2. Why ~1.15 Lakh MBBS Seats Still Require Top-25,000 AIR for General AIQ",
      "paragraphs": [
        "Even though 58,000+ government MBBS seats exist nationally, half of those belong to reserved categories and 85% are locked inside home-state quotas—leaving ~25,000 AIR as the realistic General 15% AIQ cutoff!",
        "Meanwhile, BVSc & AH (Veterinary) and Govt BAMS offer terrific low-fee alternatives right behind MBBS."
      ],
      "formulaBox": {
        "label": "The Seat Reality Ratio",
        "formula": "~58k Govt MBBS / ~22L+ Applicants = ~2.6% Overall Govt MBBS Selection Rate",
        "example": "Don't panic over 22 lakh applicants—half are non-serious or under-prepared; only ~2.5 lakh seriously compete!"
      },
      "bullets": [
        {
          "lead": "Check Newly Approved GMCs",
          "text": "NMC approves dozens of new 50–100 seat GMCs each cycle—watch Round 2/3 additions."
        },
        {
          "lead": "Include VCI Veterinary",
          "text": "Don't forget VCI 15% AIQ counseling if interested in BVSc & AH."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many total government MBBS seats are there in India?",
      "answer": "India has approximately 58,000+ government MBBS seats across AIIMS, JIPMER, Central Universities, ESIC, AFMC, and State GMCs (out of ~1.15–1.20 lakh+ total MBBS seats including private and deemed)."
    },
    {
      "question": "How many BDS and AYUSH seats are filled via NEET?",
      "answer": "NEET UG scores fill roughly 27,000–28,000 BDS seats and 52,000+ AYUSH (BAMS, BHMS, BUMS, BSMS) seats nationwide."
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
