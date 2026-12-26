import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "kcet-counseling-process-top-colleges-karnataka-2027",
  "breadcrumbLabel": "KCET Counseling Process 2027",
  "examFocus": "JEE",
  "metaTitle": "KCET Counseling Process 2027",
  "metaDescription": "Step-by-step KEA KCET 2027 engineering counseling guide: document verification, RVCE/BMSCE/MSRIT/PES cutoffs, and Choice 1, 2, 3, 4 rules.",
  "keywords": [
    "KCET counseling 2027",
    "KEA option entry Choice 1 2 3 4",
    "RVCE BMSCE MSRIT KCET cutoff"
  ],
  "h1": "KCET Counseling Process 2027: Top Karnataka Colleges, Option Entry & Choice 1–4",
  "readTime": "3 min read",
  "quickSummary": "KEA (Karnataka Examinations Authority) runs KCET counseling for Karnataka domicile students seeking ultra-low-fee govt/aided/private engineering seats at RVCE, BMSCE, MSRIT, PES University, SJCE Mysore, and UVCE. Mastering KEA's Choice 1–4 system is essential.",
  "sections": [
    {
      "heading": "KEA KCET Choice 1, Choice 2, Choice 3 & Choice 4 Explained",
      "paragraphs": [
        "After Round 1 and Round 2 seat allotment, KEA gives you four distinct Choice buttons—clicking Choice 3 vs Choice 2 decides whether your current seat stays safe."
      ],
      "table": {
        "caption": "KEA KCET Choice 1–4 Rules",
        "headers": [
          "KEA Choice",
          "Current Seat Kept?",
          "Join Next Round?",
          "Fee Payment Required?"
        ],
        "rows": [
          [
            "Choice 1",
            "Yes—seat confirmed & locked",
            "No (Download Admission Order & report)",
            "Yes—pay full college fee + report"
          ],
          [
            "Choice 2",
            "Yes—held as safety backup",
            "Yes—competes ONLY for higher choices",
            "Yes—pay prescribed fee to hold Round 1 seat"
          ],
          [
            "Choice 3",
            "No—current seat surrendered",
            "Yes—enters Round 2 with modified list",
            "No fee now (risk: could end with lower/no seat)"
          ],
          [
            "Choice 4",
            "No—exits KEA completely",
            "No—withdraws from counseling",
            "None"
          ]
        ]
      },
      "mustRead": {
        "label": "COMEDK Counseling RVCE/MSRIT Cutoffs",
        "href": "/comedk-counseling-rvce-msrit-cutoff-2027"
      }
    },
    {
      "heading": "Don't Miss Mock Allotment & SNQ Income Quota",
      "paragraphs": [
        "Always fill 100+ options during KEA Option Entry because you can reorder/delete them after Mock Allotment! Also upload valid Income Certificate during Clause verification to unlock 5% SNQ (Supernumerary Quota) low-fee seats."
      ],
      "formulaBox": {
        "label": "KEA Clause Verification Rule",
        "formula": "Verify Clause A–O Eligibility Documents Early -> Download Verification Slip",
        "example": "Without the KEA Verification Slip and Secret Key, you cannot log into Option Entry."
      },
      "bullets": [
        {
          "lead": "Compare KCET vs COMEDK Fees",
          "text": "KCET govt-quota fee at RVCE/MSRIT is roughly ~Rs 1L/yr vs ~Rs 2.8L+/yr in COMEDK."
        },
        {
          "lead": "Watch Second Extended Round",
          "text": "Many top seats open up after JoSAA/MCC medical withdrawals in KEA's Extended Round."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the difference between Choice 2 and Choice 3 in KCET?",
      "answer": "Choice 2 holds your Round 1 seat safely by paying the fee while trying for higher options in Round 2; Choice 3 surrenders your Round 1 seat completely and enters Round 2 fresh."
    },
    {
      "question": "Can outside-Karnataka students apply for KCET?",
      "answer": "KCET engineering seats generally require Karnataka domicile/study eligibility (Clauses A–O); outside-Karnataka students apply to RVCE, BMSCE, and MSRIT via COMEDK UGET."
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
