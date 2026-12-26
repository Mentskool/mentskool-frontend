import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "josaa-choice-filling-strategy-and-common-mistakes",
  "breadcrumbLabel": "JoSAA Choice Filling Strategy",
  "examFocus": "JEE",
  "metaTitle": "JoSAA Choice Filling Strategy & 7 Common Mistakes That Cost",
  "metaDescription": "Master optimal JoSAA choice ordering: why putting safe branches above dream branches is fatal, and how to use opening/closing ranks smartly.",
  "keywords": [
    "JoSAA choice filling strategy",
    "JoSAA choice filling mistakes",
    "how to fill JoSAA choices"
  ],
  "h1": "JoSAA Choice Filling Strategy & 7 Common Mistakes That Cost Seats",
  "readTime": "3 min read",
  "quickSummary": "JoSAA's computerized seat allocation scans your preference list from #1 downward and gives you the HIGHEST choice on your list where your rank clears the cutoff. That means putting a 'safe' option above a 'better' option permanently blocks your upgrade!",
  "sections": [
    {
      "heading": "5 Fatal Choice-Filling Mistakes to Avoid in JoSAA 2027",
      "paragraphs": [
        "Spend 4 full hours researching curriculum, placements, location, and previous 3-year closing ranks before locking your list."
      ],
      "table": {
        "caption": "Common Choice-Filling Traps & Fixes",
        "headers": [
          "Mistake",
          "Why It Hurts You",
          "Correct Strategy"
        ],
        "rows": [
          [
            "Putting 'safe' seat at #1",
            "Once #1 is allotted, you can NEVER Float upward!",
            "Always put true dream preferences first, safe seats lower"
          ],
          [
            "Filling only 15–20 choices",
            "Cutoff shifts leave you with ZERO seat",
            "Fill 80–150+ realistic + safe choices you'd actually join"
          ],
          [
            "Adding random unwanted branches",
            "Getting stuck with an unloved branch on Freeze/last round",
            "NEVER add any college+branch you wouldn't actually attend"
          ],
          [
            "Ignoring 4-yr B.Tech vs 5-yr Dual",
            "Wrong degree length or fee surprise",
            "Check exact degree code (4-Yr vs 5-Yr BS-MS/Dual) carefully"
          ]
        ]
      },
      "mustRead": {
        "label": "Freeze vs Float vs Slide Explained",
        "href": "/josaa-seat-allotment-freeze-float-slide-explained"
      }
    },
    {
      "heading": "The 3-Bucket Choice Architecture",
      "paragraphs": [
        "Bucket 1 (Top 25%): Dream choices slightly above your rank (in case cutoffs dip). Bucket 2 (Middle 50%): Realistic choices within ±25% of your rank. Bucket 3 (Bottom 25%): Rock-solid safety branches you are genuinely happy to attend."
      ],
      "formulaBox": {
        "label": "Upward-Only Algorithm Rule",
        "formula": "Allotted Choice #42 -> Float/Slide Can ONLY Upgrade to Choices #1 through #41",
        "example": "Choices #43 and below are permanently discarded once #42 is allotted."
      },
      "bullets": [
        {
          "lead": "Use Mock Rounds Wisely",
          "text": "Mock Round 1 & 2 show where your list lands—reorder immediately after Mock 1."
        },
        {
          "lead": "Check Home State Quota",
          "text": "For NITs, your Class 12 passing state determines Home State (HS) quota, NOT your birth state."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many choices should I fill in JoSAA counseling?",
      "answer": "Fill as many choices as you would genuinely be willing to attend—typically 80 to 200+ ordered strictly from most preferred to least preferred."
    },
    {
      "question": "Can I add new choices after Round 1 allotment in JoSAA?",
      "answer": "No—once choice locking closes before Round 1, you cannot add, delete, or reorder choices in JoSAA."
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
      "label": "Download Free JEE Error Log Template (CSV)",
      "url": "/downloads/jee-error-log-template.csv",
      "note": "Ready for Excel & Google Sheets — tracks error types and 7-day re-attempts.",
      "download": true
    },
    {
      "label": "Download Free JEE Mock Test Analysis Sheet (CSV)",
      "url": "/downloads/jee-mock-test-analysis-template.csv",
      "note": "Track subject accuracy, silly errors, and weekly revision targets.",
      "download": true
    },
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
