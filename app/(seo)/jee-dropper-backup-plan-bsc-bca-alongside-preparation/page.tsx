import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-backup-plan-bsc-bca-alongside-preparation",
  "breadcrumbLabel": "B.Sc / BCA Backup Alongside JEE",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Backup Plan",
  "metaDescription": "Should you enroll in a local B.Sc or BCA degree as a safety net while preparing for JEE? Check eligibility, attendance load, and career ROI.",
  "keywords": [
    "JEE dropper backup plan BSc BCA",
    "BSc alongside JEE preparation",
    "partial drop BSc JEE"
  ],
  "h1": "JEE Dropper Backup Plan: Doing B.Sc or BCA Alongside JEE Preparation (Pros & Rules)",
  "readTime": "3 min read",
  "quickSummary": "Enrolling in a low-attendance local B.Sc or BCA gives you an academic safety net so you never lose a year on paper—making it a smart hedge if you already scored 88–95 percentile and want zero family pressure.",
  "sections": [
    {
      "heading": "1. Full Drop vs B.Sc / BCA + JEE Parallel Backup",
      "paragraphs": [
        "Unlike engineering B.Tech colleges with strict labs and 75% attendance, many state/open B.Sc or BCA programs require minimal campus hours (or only semester exams).",
        "That frees 5–7 hours/day for JEE while ensuring that even in the worst-case scenario, you have 1 year of college credits completed (opening MCA via NIMCET, IIT JAM, or tech jobs)."
      ],
      "table": {
        "caption": "Comparing Pure Drop vs B.Sc / BCA Parallel Backup",
        "headers": [
          "Factor",
          "Pure Full Drop",
          "Local B.Sc / BCA + JEE"
        ],
        "rows": [
          [
            "Daily JEE Study Time",
            "9–11 hours/day",
            "5.5–7 hours/day (+ full weekends)"
          ],
          [
            "Academic Year Risk",
            "Zero backup if exam goes wrong",
            "1st year degree safely completed"
          ],
          [
            "Future Backup Doors",
            "Have to start 1st yr next year",
            "Can pivot to NIT MCA (NIMCET), IIT JAM M.Sc, or Data/Tech"
          ],
          [
            "Best Fit For",
            "80–97%ile targeting top IIT/NIT with full support",
            "Anxious students/parents wanting zero gap-year risk"
          ]
        ]
      },
      "mustRead": {
        "label": "NIT MCA Admission After BCA/B.Sc",
        "href": "/nit-mca-admission-after-bca-or-bsc-process-2027"
      }
    },
    {
      "heading": "2. Rules Before Enrolling in B.Sc / BCA as a JEE Backup",
      "paragraphs": [
        "First, confirm attendance rules and exam dates so your B.Sc semester exams do not clash with JEE Main Session 1 (Jan) or Session 2 (April).",
        "Second, pick B.Sc (Maths/CS/Physics) or BCA—both keep technical doors open for NIT MCA (via NIMCET), IIT JAM, and software careers."
      ],
      "formulaBox": {
        "label": "Zero-Regret Backup Formula",
        "formula": "Flexible B.Sc/BCA Seat + 6 Hrs/Day JEE PYQs = Top NIT/IIT Shot With Zero Career Gap",
        "example": "Even if JEE falls short, a BCA/B.Sc + NIT MCA route lands you in the exact same top tech placements."
      },
      "bullets": [
        {
          "lead": "Verify Migration/TC Rules",
          "text": "Ensure the college returns your original Class 12 migration/TC smoothly if you crack NIT/IIT via JoSAA."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Am I eligible for JEE Main and JEE Advanced if I am enrolled in B.Sc 1st year?",
      "answer": "Yes, provided you meet the Class 12 passing-year limits (3 consecutive years for JEE Main; 2 consecutive years for JEE Advanced) and are not already admitted to an IIT."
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
