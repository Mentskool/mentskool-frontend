import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "josaa-counseling-complete-guide-2027-step-by-step",
  "breadcrumbLabel": "JoSAA Counseling Guide 2027",
  "examFocus": "JEE",
  "metaTitle": "JoSAA Counseling Complete Guide 2027",
  "metaDescription": "Complete 2027 JoSAA counseling walkthrough for IITs, NITs, IIITs, and GFTIs: registration, mock allocations, Freeze/Float/Slide, PAF, and CSAB.",
  "keywords": [
    "JoSAA counseling 2027 step by step",
    "JoSAA registration process",
    "IIT NIT admission process JoSAA"
  ],
  "h1": "JoSAA Counseling Complete Guide 2027: Step-by-Step Process & Rounds",
  "readTime": "3 min read",
  "quickSummary": "One careless click during JoSAA counseling can cost you an IIT or NIT seat even with a great rank. Follow this step-by-step 2027 JoSAA workflow—from registration and two Mock Allocations to document upload, Seat Acceptance Fee, and CSAB special rounds.",
  "sections": [
    {
      "heading": "6-Stage JoSAA 2027 Counseling Timeline",
      "paragraphs": [
        "JoSAA runs centrally at josaa.nic.in right after JEE Advanced results, covering 120+ institutes (23 IITs, 32 NITs, 26 IIITs, and GFTIs) in one unified choice list."
      ],
      "table": {
        "caption": "Step-by-Step JoSAA 2027 Process",
        "headers": [
          "Stage",
          "What Happens",
          "Critical Deadline / Trap"
        ],
        "rows": [
          [
            "1. Registration & Choice Filling",
            "Rank-order 100–300+ institute+branch choices",
            "Order strictly by TRUE preference—never by last year's cutoff!"
          ],
          [
            "2. Mock Seat Allocation 1 & 2",
            "Shows tentative seat based on current choices",
            "Edit & reorder choices before final lock deadline"
          ],
          [
            "3. Choice Locking",
            "Lock final priority list before cutoff hour",
            "Auto-locks if missed, but manual lock avoids glitches"
          ],
          [
            "4. Seat Allotment Rounds (1–5)",
            "Choose Freeze / Float / Slide + upload docs + pay SAF",
            "Missing doc-query reply by 5 PM cancels your seat!"
          ],
          [
            "5. Partial Admission Fee (PAF)",
            "NIT+ system candidates pay PAF after final round",
            "Mandatory to confirm NIT/IIIT/GFTI seat before reporting"
          ],
          [
            "6. CSAB Special Rounds",
            "Extra rounds for vacant NIT/IIIT/GFTI seats",
            "Requires separate CSAB registration after JoSAA ends"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Choice Filling Strategy & Mistakes",
        "href": "/josaa-choice-filling-strategy-and-common-mistakes"
      }
    },
    {
      "heading": "Three Golden Rules Every JoSAA Candidate Must Remember",
      "paragraphs": [
        "First, ALWAYS log in daily during rounds to check 'Discrepancy / Query Raised' by verifying officers—missing a 24-hour document fix cancels your seat permanently. Second, fill aspirational dream choices ABOVE safe choices. Third, pay the Seat Acceptance Fee (SAF) in Round 1 when first allotted."
      ],
      "formulaBox": {
        "label": "Choice Ordering Golden Rule",
        "formula": "Dream Choices at Top -> Realistic Targets in Middle -> Safe Backups at Bottom",
        "example": "JoSAA's algorithm NEVER penalizes putting IIT Bombay CSE at #1; it simply scans top-to-bottom until your rank qualifies."
      },
      "bullets": [
        {
          "lead": "Check Both CRL & Category Rank",
          "text": "JoSAA uses CRL for Open seats and Category Rank for reserved seats automatically."
        },
        {
          "lead": "Keep Backup Funds Ready",
          "text": "Keep Seat Acceptance Fee (~Rs 30,000–35,000 Gen/OBC; check 2027 notice) ready in a high-limit UPI/netbanking account."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is JoSAA counseling registration free?",
      "answer": "Yes, registering and filling choices on JoSAA is free; you only pay the Seat Acceptance Fee once a seat is allotted to you."
    },
    {
      "question": "What happens if I forget to reply to a JoSAA document verification query?",
      "answer": "If you do not respond with corrected documents before the stipulated deadline in that round, your allotted seat is cancelled and you exit JoSAA."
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
