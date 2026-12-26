import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-obc-cutoff-for-government-mbbs-state-wise",
  "breadcrumbLabel": "OBC Cutoff for Govt MBBS 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET OBC-NCL Cutoff for Government MBBS 2027",
  "metaDescription": "Why OBC-NCL 15% AIQ cutoffs sit within 1–2 marks of General—while State Quota BC/OBC cutoffs drop significantly in Tamil Nadu, Maharashtra, and Karnataka.",
  "keywords": [
    "NEET OBC cutoff for government MBBS",
    "OBC NCL NEET cutoff state wise",
    "AIQ OBC cutoff vs general NEET"
  ],
  "h1": "NEET OBC-NCL Cutoff for Government MBBS 2027: 15% AIQ vs State-Wise Gap",
  "readTime": "3 min read",
  "quickSummary": "Many OBC-NCL aspirants assume their 27% reservation drops the AIQ government MBBS cutoff by 50 marks—only to get shocked when 15% AIQ OBC-NCL closes within just 1,000 to 1,500 ranks of General! Here is how Central 15% AIQ vs 85% State OBC cutoffs actually behave.",
  "sections": [
    {
      "heading": "1. Central 15% AIQ OBC-NCL vs 85% State Quota OBC Cutoffs",
      "paragraphs": [
        "In 15% AIQ, competition among OBC-NCL toppers is intense—so UR (~AIR 24,500) and OBC-NCL (~AIR 25,800) sit almost side-by-side.",
        "In your 85% Home State quota, however, states like Tamil Nadu (BC/MBC/BCM), Maharashtra (OBC/NT/VJ), and Karnataka (2A/2B/3A/3B) create noticeably larger rank cushions!"
      ],
      "table": {
        "headers": [
          "Quota",
          "OBC-NCL Closing AIR Pattern",
          "Key Takeaway"
        ],
        "rows": [
          [
            "MCC 15% AIQ (Central 27%)",
            "~AIR 24,500 – 27,500 (just ~1k–2k behind UR!)",
            "Prepare as if competing for General AIR!"
          ],
          [
            "UP / Bihar / Rajasthan (85% SQ)",
            "Close to UR (~1,500–4,000 ranks behind UR)",
            "High aspirant volume keeps OBC tight"
          ],
          [
            "Maharashtra / MP / West Bengal (85% SQ)",
            "Noticeable 5,000–15,000+ rank cushion below UR",
            "Strong state-quota advantage for OBC/SEBC/NT"
          ],
          [
            "Tamil Nadu / Karnataka / Kerala (85% SQ)",
            "Sub-category splits (BC/MBC/2A/3B) vary widely",
            "Check exact state sub-caste closing ranks!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OBC-NCL Certificate Validity Rules",
        "href": "/neet-obc-ncl-certificate-income-limit-and-validity"
      }
    },
    {
      "heading": "2. Don't Lose Your 27% Seat to a Missing April-1 Central Format Certificate",
      "paragraphs": [
        "Remember: to claim OBC-NCL in MCC 15% AIQ or AIIMS, your caste MUST appear on the Central NCBC List AND your certificate must be issued on or after April 1, 2027 in Central Government format.",
        "If your caste is only in your State OBC list, apply as UR in MCC while claiming BC/OBC in your State portal."
      ],
      "formulaBox": {
        "label": "OBC Prep Mindset Rule",
        "formula": "In 15% AIQ, OBC-NCL Closes Within ~2% Ranks of General -> Train for Top-22,000 AIR!",
        "example": "Never relax thinking OBC-NCL gives a massive AIQ marks discount."
      },
      "bullets": [
        {
          "lead": "Renew Certificate in April Week 1",
          "text": "Post-April 1 Central-format certificate avoids Round 1 verification rejection."
        },
        {
          "lead": "Check Creamy Layer Rules",
          "text": "Confirm DoPT Rs 8L non-salary/agri rules accurately with your Tehsildar."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why is the NEET AIQ OBC cutoff almost the same as General category?",
      "answer": "Because a huge proportion of top-30,000 NEET candidates belong to OBC-NCL, so their 27% Central AIQ seats fill up right next to General closing ranks (~AIR 24,500–27,500)."
    },
    {
      "question": "Does state-quota OBC cutoff differ from AIQ OBC cutoff?",
      "answer": "Yes—in states like Tamil Nadu, Maharashtra, Karnataka, and Kerala, state-specific BC/OBC/MBC sub-quotas often close significantly lower than 15% AIQ."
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
      "label": "MCC NEET-UG Official Counseling Portal",
      "url": "https://mcc.nic.in/",
      "note": "Official AIQ 15%, AIIMS, JIPMER, BHU, AMU, and Deemed counseling notices."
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
