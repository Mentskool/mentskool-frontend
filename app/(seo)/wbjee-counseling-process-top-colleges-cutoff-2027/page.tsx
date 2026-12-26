import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "wbjee-counseling-process-top-colleges-cutoff-2027",
  "breadcrumbLabel": "WBJEE Counseling 2027",
  "examFocus": "JEE",
  "metaTitle": "WBJEE Counseling Process 2027",
  "metaDescription": "Complete 2027 WBJEE counseling walkthrough: registration, Jadavpur University domicile rules, JEE Main seats, choice filling, and Mop-Up rounds.",
  "keywords": [
    "WBJEE counseling 2027",
    "Jadavpur University cutoff WBJEE",
    "WBJEE domicile certificate rules"
  ],
  "h1": "WBJEE Counseling Process 2027: Jadavpur University, IEM & Cutoff Guide",
  "readTime": "3 min read",
  "quickSummary": "WBJEEB conducts centralized online counseling at wbjeeb.nic.in for West Bengal government universities (led by Jadavpur University and Kalyani Govt Engineering College) plus private colleges like IEM, Heritage, and Techno India—supporting both WBJEE and JEE Main rank seats.",
  "sections": [
    {
      "heading": "WBJEE 2027 Rounds, Quotas & Top Colleges",
      "paragraphs": [
        "Jadavpur University offers one of India's highest engineering ROIs (under Rs 15,000 total 4-year tuition for most branches!), making West Bengal domicile verification critical."
      ],
      "table": {
        "caption": "WBJEE 2027 Counseling Highlights",
        "headers": [
          "College / Quota",
          "Exam Accepted",
          "Key Rule / Highlight"
        ],
        "rows": [
          [
            "Jadavpur University (JU)",
            "WBJEE GMR Rank only",
            "90% WB Domicile + 10% All-India; ultra-low tuition"
          ],
          [
            "KGEC / JGEC (State Govt)",
            "WBJEE Rank + WB Domicile",
            "Requires valid Proforma A1/A2/B domicile certificate"
          ],
          [
            "IEM / Heritage / Techno",
            "WBJEE + 10% JEE Main seats",
            "Separate choice filling for JEE Main vs WBJEE ranks"
          ],
          [
            "TFW (Tuition Fee Waiver)",
            "Family income < Rs 2.5L/yr",
            "Separate TFW branch choice codes—check carefully!"
          ]
        ]
      },
      "mustRead": {
        "label": "WBJEE Cutoff for Jadavpur University",
        "href": "/wbjee-cutoff-for-jadavpur-university-engineering"
      }
    },
    {
      "heading": "Round 1 Upgradation & Physical Verification Rule",
      "paragraphs": [
        "After Round 1 allotment, pay the Seat Acceptance Fee (Rs 5,000) and report physically to the allotted institute for verification—even if you submit the 'Yes-Upgradation' form for Round 2!"
      ],
      "formulaBox": {
        "label": "WBJEE Domicile Proforma Check",
        "formula": "10 Years Continuous Residence in WB (Proforma A1/A2/B) = State Govt + JU Domicile",
        "example": "Get Proforma A1/A2 signed by SDO/BDO/DM or school head (Proforma B) well before June."
      },
      "bullets": [
        {
          "lead": "Don't Miss Mop-Up Round",
          "text": "Fresh registration/fee lets unallotted and upgraded candidates target late JU/KGEC vacancies."
        },
        {
          "lead": "Check Branch-Wise TFW Codes",
          "text": "TFW seats cannot be surrendered back to normal quota easily—only select TFW if eligible."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can non-West Bengal students get admission to Jadavpur University?",
      "answer": "Yes—10% of seats at Jadavpur University are open to All-India candidates through WBJEE General Merit Rank (GMR), though cutoffs are much tighter than domicile seats."
    },
    {
      "question": "Does Jadavpur University accept JEE Main scores?",
      "answer": "No—Jadavpur University B.Tech admissions are strictly through WBJEE rank, not JEE Main."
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
