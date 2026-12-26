import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jac-delhi-counseling-dtu-nsut-iiit-delhi-guide-2027",
  "breadcrumbLabel": "JAC Delhi Counseling 2027",
  "examFocus": "JEE",
  "metaTitle": "JAC Delhi Counseling 2027",
  "metaDescription": "Step-by-step JAC Delhi 2027 counseling guide: 85% Delhi vs 15% Outside Delhi quota, JEE Main rank cutoffs, physical verification, and spot round.",
  "keywords": [
    "JAC Delhi counseling 2027",
    "DTU NSUT IIIT Delhi cutoff",
    "JAC Delhi 85% Delhi quota"
  ],
  "h1": "JAC Delhi Counseling 2027: DTU, NSUT, IIIT-Delhi & IGDTUW Complete Guide",
  "readTime": "3 min read",
  "quickSummary": "JAC Delhi (jacdelhi.admissions.nic.in) runs separately from JoSAA to fill B.Tech seats at DTU, NSUT, IIIT-Delhi, IGDTUW, and DSEU using your JEE Main CRL rank. Because 85% of seats go to students who passed Class 12 from Delhi schools, cutoffs for Delhi vs Outside Delhi candidates differ dramatically.",
  "sections": [
    {
      "heading": "JAC Delhi 2027 Participating Institutes & Quota Split",
      "paragraphs": [
        "Remember: Delhi region eligibility depends ONLY on where your Class 12 school is located (NCT Delhi), NOT your home address or Aadhaar card!"
      ],
      "table": {
        "caption": "JAC Delhi 2027 Institutes & Key Admission Rules",
        "headers": [
          "Institute",
          "Seat Matrix Highlight",
          "Important Note"
        ],
        "rows": [
          [
            "DTU (Delhi Tech Univ)",
            "85% Delhi / 15% Outside Delhi",
            "Uses pure JEE Main CRL rank; huge CSE/ECE intake"
          ],
          [
            "NSUT (Main + East/West)",
            "85% Delhi / 15% Outside Delhi",
            "Strong tech placements; separate campus branch codes"
          ],
          [
            "IIIT-Delhi",
            "JEE Main + IIIT-D Bonus Points (up to 2 pts)",
            "Higher fee structure; bonus points for Olympiads/NTSE"
          ],
          [
            "IGDTUW",
            "Women-only engineering university",
            "High ROI & lower closing ranks for female candidates"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Counseling Complete Guide 2027",
        "href": "/josaa-counseling-complete-guide-2027-step-by-step"
      }
    },
    {
      "heading": "Physical Reporting After Round 1 Is Mandatory in JAC Delhi",
      "paragraphs": [
        "Unlike JoSAA's online-only Round 1 verification, JAC Delhi historically requires physical document verification at the allotted campus right after your first seat allotment—missing it cancels your seat immediately!"
      ],
      "formulaBox": {
        "label": "Delhi Quota Eligibility Rule",
        "formula": "Class 12 School Located Inside NCT Delhi = 85% Delhi Region Quota",
        "example": "Even UP/Haryana NCR residents who attended a Delhi school get 85% Delhi Region quota."
      },
      "bullets": [
        {
          "lead": "Separate From JoSAA",
          "text": "Register independently on jacdelhi.admissions.nic.in—JoSAA does NOT cover DTU/NSUT/IIIT-D."
        },
        {
          "lead": "Watch Spot Round",
          "text": "JAC Delhi Spot Round often drops cutoffs sharply for vacant core branches."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Who gets the 85% Delhi quota in JAC Delhi counseling?",
      "answer": "Any candidate who passed their Class 12 qualifying examination from a school located within the National Capital Territory (NCT) of Delhi."
    },
    {
      "question": "Does IIIT-Delhi use only JEE Main rank?",
      "answer": "IIIT-Delhi ranks candidates using JEE Main percentile plus optional bonus points (if eligible for Olympiads/sports/culture) for part of its merit list."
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
