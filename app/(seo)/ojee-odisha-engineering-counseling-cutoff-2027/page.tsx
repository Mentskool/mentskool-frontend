import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "ojee-odisha-engineering-counseling-cutoff-2027",
  "breadcrumbLabel": "OJEE Odisha B.Tech Guide 2027",
  "examFocus": "JEE",
  "metaTitle": "OJEE Odisha B.Tech Counseling 2027",
  "metaDescription": "Complete 2027 OJEE Odisha B.Tech counseling walkthrough using JEE Main rank: OUTR Bhubaneswar, VSSUT Burla, IGIT Sarang, and TFW seats.",
  "keywords": [
    "OJEE counseling 2027",
    "OUTR Bhubaneswar VSSUT Burla cutoff",
    "Odisha BTech admission JEE Main"
  ],
  "h1": "OJEE Odisha B.Tech Counseling 2027: CET (OUTR), VSSUT Burla & PMEC",
  "readTime": "3 min read",
  "quickSummary": "Odisha Joint Entrance Examination (OJEE at ojee.nic.in) conducts centralized online B.Tech counseling using your JEE Main rank—governing admissions to OUTR (formerly CET Bhubaneswar), VSSUT Burla, IGIT Sarang, PMEC Berhampur, and private colleges like Silicon and CV Raman.",
  "sections": [
    {
      "heading": "OJEE 2027 Participating Institutes & Quota Rules",
      "paragraphs": [
        "85% of seats in Odisha government universities (OUTR, VSSUT, IGIT, GCE) are reserved for Odisha State candidates, while 15% (plus private seats) allow Outside-Odisha JEE Main rankers."
      ],
      "table": {
        "caption": "Top OJEE B.Tech Colleges & Key Quotas",
        "headers": [
          "Institute",
          "Rank Accepted",
          "Key Highlight"
        ],
        "rows": [
          [
            "OUTR Bhubaneswar (formerly CET)",
            "JEE Main CRL / State Category",
            "Top Odisha state tech campus; strong CSE/IT placements"
          ],
          [
            "VSSUT Burla",
            "JEE Main Rank",
            "Oldest Odisha engineering univ; strong PSU & core legacy"
          ],
          [
            "IGIT Sarang / PMEC Berhampur",
            "JEE Main Rank",
            "Low-fee state govt B.Tech options"
          ],
          [
            "TFW & Green Card Quotas",
            "Odisha Domicile + Income/Green Card",
            "Separate sub-quotas inside OJEE choice filling"
          ]
        ]
      },
      "mustRead": {
        "label": "Private vs Govt Engineering College ROI",
        "href": "/private-engineering-college-vs-government-college-roi"
      }
    },
    {
      "heading": "OJEE Freeze vs Float & Final Spot Round",
      "paragraphs": [
        "During OJEE Rounds 1–3, upload documents online, pay the part-admission fee (Rs 10,000 Gen / Rs 5,000 SC-ST), and select Freeze or Float. Remember: Spot Round is conducted for unfilled seats right before classes begin."
      ],
      "formulaBox": {
        "label": "Odisha Resident Proof Check",
        "formula": "Nativity Certificate OR Class 10/12 Passed From Odisha School (check 2027 rule)",
        "example": "Verify exact Odisha Nativity/Resident certificate rules before Round 1 locking."
      },
      "bullets": [
        {
          "lead": "Check Both OJEE & JoSAA",
          "text": "Compare OUTR/VSSUT CSE against lower NIT core branches before locking final seat."
        },
        {
          "lead": "Verify TFW Income Limit",
          "text": "Keep valid Tehsildar Income Certificate ready if opting for Tuition Fee Waiver seats."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is there a separate OJEE exam for 1st-year B.Tech admission?",
      "answer": "No—regular 4-year B.Tech admissions in Odisha are conducted through OJEE counseling purely on the basis of JEE Main rank (OJEE exam is mainly for Lateral Entry, B.Pharm, MBA, MCA)."
    },
    {
      "question": "Which are the top government colleges under OJEE counseling?",
      "answer": "OUTR (CET) Bhubaneswar, VSSUT Burla, IGIT Sarang, and PMEC Berhampur are the flagship government colleges under OJEE."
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
