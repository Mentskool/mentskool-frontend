import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-dropper-backup-plan-bsc-nursing-paramedical",
  "breadcrumbLabel": "NEET Dropper Backup Options",
  "examFocus": "NEET",
  "metaTitle": "NEET Dropper Backup Plan",
  "metaDescription": "Want a safe healthcare career backup alongside or after a NEET drop? Compare B.Sc Nursing, BPT, Pharmacy, Vet Science, and Paramedical scope.",
  "keywords": [
    "NEET dropper backup plan",
    "BSc nursing paramedical after NEET",
    "best backup options for NEET dropper"
  ],
  "h1": "NEET Dropper Backup Plan: B.Sc Nursing, Paramedical, BPT & Allied Health Options",
  "readTime": "3 min read",
  "quickSummary": "Smart NEET droppers always keep a structured Plan B ready—not out of pessimism, but so exam-day anxiety never paralyzes them. B.Sc Nursing (including AIIMS/NORCET), B.V.Sc, BPT, and B.Pharm offer strong clinical careers.",
  "sections": [
    {
      "heading": "1. Top Healthcare & Allied Backups Compared",
      "paragraphs": [
        "Many students overlook that AIIMS B.Sc Nursing, State Nursing, and Veterinary (BVSc via NEET) lead to stable government hospital jobs and strong overseas pathways.",
        "Check application forms for AIIMS B.Sc Nursing, CUET, and state paramedical exams between February and April so you never miss deadlines."
      ],
      "table": {
        "caption": "Best NEET Backup Degrees (Fees, Entry & Career Scope)",
        "headers": [
          "Degree",
          "Entry Exam",
          "Govt Job / Salary Scope"
        ],
        "rows": [
          [
            "B.V.Sc & A.H (Veterinary)",
            "NEET-UG Score (VCI / State)",
            "Govt Vet Officer / Clinic: ₹6L–₹14L+"
          ],
          [
            "B.Sc Nursing (AIIMS / Govt)",
            "AIIMS Nursing / NEET / State",
            "NORCET AIIMS Nursing Officer (~₹75k–₹95k/mo) + global demand"
          ],
          [
            "BPT (Physiotherapy)",
            "NEET / CUET / State",
            "Sports/Rehab Clinics & Hospitals: ₹4L–₹12L+"
          ],
          [
            "B.Pharm (Pharmacy)",
            "CUET / State CET / NEET",
            "Pharma R&D, Regulatory, MBA Healthcare: ₹4L–₹12L+"
          ],
          [
            "B.Sc Paramedical (OT/Radiology)",
            "AIIMS Paramedical / State",
            "Diagnostic & Hospital Specialist: ₹3.5L–₹8L+"
          ]
        ]
      },
      "mustRead": {
        "label": "B.Sc Nursing Career & Salary",
        "href": "/bsc-nursing-career-salary-scope-after-neet-failure"
      }
    },
    {
      "heading": "2. How Having a Plan B Actually Raises Your NEET Score",
      "paragraphs": [
        "When you feel 'MBBS or my life is over', your hands shake on tough Physics questions in the exam hall.",
        "Knowing you have AIIMS Nursing / Vet / BPT / CUET forms filled removes desperation—ironically helping you score higher in NEET itself."
      ],
      "formulaBox": {
        "label": "Zero-Panic Backup Rule",
        "formula": "100% Focus on NEET + Fill 2 Backup Forms (AIIMS Nursing / CUET) = Calm Exam Execution",
        "example": "Filling AIIMS B.Sc Nursing and CUET takes 2 hours in March and protects your entire year."
      },
      "bullets": [
        {
          "lead": "Never Wait Until NEET Results to Research Forms",
          "text": "Most allied-health and CUET forms close BEFORE NEET results are declared."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I do B.Sc Nursing or B.Sc Biotech while preparing for NEET as a partial drop?",
      "answer": "Yes—NEET has no restriction on being enrolled in a B.Sc degree, though attendance and exam dates vary by college."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Biology High-Yield Weightage",
      "href": "/neet-biology-chapter-wise-weightage-ncert-analysis",
      "tag": "Biology"
    },
    {
      "label": "NEET Physics 0 to 120 Strategy",
      "href": "/neet-dropper-physics-zero-to-120-marks-strategy",
      "tag": "Physics"
    },
    {
      "label": "NEET Organic Chemistry Restart",
      "href": "/neet-dropper-organic-chemistry-restart-approach",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 Medical Mentor Call (₹0)",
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
