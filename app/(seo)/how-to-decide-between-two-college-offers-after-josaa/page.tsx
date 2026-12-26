import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-decide-between-two-college-offers-after-josaa",
  "breadcrumbLabel": "Deciding Between Two College Offers",
  "examFocus": "JEE",
  "metaTitle": "How to Decide Between Two College Offers After JoSAA (NIT vs",
  "metaDescription": "Practical 5-factor scorecard to compare two real engineering offers (e.g., NIT ECE vs IIIT CSE vs DTU vs BITS) by ROI, median package, coding culture, and grad school.",
  "keywords": [
    "how to choose between two engineering colleges",
    "NIT vs IIIT vs DTU decision",
    "college comparison framework JEE"
  ],
  "h1": "How to Decide Between Two College Offers After JoSAA (NIT vs IIIT vs BITS/DTU)",
  "readTime": "3 min read",
  "quickSummary": "Once JoSAA, JAC Delhi, BITSAT, and state rounds finish, having 2 or 3 solid offers creates surprising stress. Skip emotional YouTube campus vlogs and score both colleges objectively across five factors that actually shape your 4-year career.",
  "sections": [
    {
      "heading": "The 5-Factor Engineering Offer Scorecard (100 Points)",
      "paragraphs": [
        "Ask yourself honestly: 'Do I want software/quant placements right after B.Tech, an MBA/MS abroad, or core engineering / PSU exams?' Your goal changes the weights."
      ],
      "table": {
        "caption": "Objective 5-Factor Offer Comparison",
        "headers": [
          "Factor (Weight)",
          "What to Compare Realistically",
          "Where to Find Truth"
        ],
        "rows": [
          [
            "1. Branch Interest & Flexibility (30%)",
            "CSE/IT/ECE vs core Mech/Chem + branch-change/minor options",
            "Official curriculum PDF + 2nd-yr seniors on LinkedIn"
          ],
          [
            "2. Median Package & Recruiter Mix (25%)",
            "Check MEDIAN (not highest!) CTC + % placed",
            "RTI / NIRF / Official placement reports"
          ],
          [
            "3. Total 4-Year Fee & ROI (20%)",
            "NIT/DTU (~Rs 7–10L) vs IIIT/Private (~Rs 16–28L)",
            "First-year salary vs loan EMI pressure"
          ],
          [
            "4. Peer Group & Coding/Startup Culture (15%)",
            "Hackathons, GSoC, research labs, alumni network",
            "LinkedIn alumni outcomes 3–5 years out"
          ],
          [
            "5. Campus Location & Attendance Policy (10%)",
            "Tech hub access (Delhi/Blr/Hyd) + free time for self-prep",
            "Strict 85% vs flexible attendance"
          ]
        ]
      },
      "mustRead": {
        "label": "Lower Branch at Better IIT vs CSE at New IIT",
        "href": "/should-i-take-lower-branch-at-better-iit-or-cse-at-new-iit"
      }
    },
    {
      "heading": "Never Decide Using 'Highest Package' Headlines",
      "paragraphs": [
        "One Rs 1.2 Cr international outlier hides a Rs 7.5 LPA median. Always compare median package, percentage of eligible students placed, and total 4-year out-of-pocket cost."
      ],
      "formulaBox": {
        "label": "The 4-Year ROI Equation",
        "formula": "ROI Score = (Expected Median Starting CTC) / (Total 4-Year Tuition + Hostel Cost)",
        "example": "A Rs 9L NIT/DTU seat paying Rs 15 LPA median beats a Rs 26L private seat paying Rs 13 LPA."
      },
      "bullets": [
        {
          "lead": "Message 3 Current 3rd-Yr Students",
          "text": "Reach out politely to 3rd-year students from that exact branch on LinkedIn before locking."
        },
        {
          "lead": "Book a Mentor Reality Check",
          "text": "Talk 1-on-1 with an IIT/NIT senior on Mentskool (/book-call) to weigh your exact two offers."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I pick a tier-1 college core branch or a tier-2 college CSE?",
      "answer": "If you strongly want software jobs and dislike non-coding core labs, CSE at a strong NIT/IIIT/DTU often gives smoother placements; if you want top brand/MBA/startup exposure, tier-1 IIT/NIT core with self-taught coding also works well."
    },
    {
      "question": "Why is median package more important than average package?",
      "answer": "A handful of massive international offers pull the average up sharply, whereas the median shows what the typical student in the middle of the batch actually earns."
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
      "label": "JoSAA Official Counseling & Cutoff Ranks",
      "url": "https://josaa.nic.in/",
      "note": "Official opening and closing ranks for IITs, NITs, IIITs, and GFTIs."
    },
    {
      "label": "CSAB Special Round Portal",
      "url": "https://csab.nic.in/",
      "note": "Special round schedules and seat vacancy data."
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
