import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-domicile-certificate-state-wise-process-2027",
  "breadcrumbLabel": "NEET Domicile Certificate 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET Domicile Certificate",
  "metaDescription": "Don't lose your 85% State Quota MBBS seat: exact NEET domicile rules across UP, Maharashtra, Rajasthan, Bihar, Karnataka, West Bengal, and Tamil Nadu.",
  "keywords": [
    "NEET domicile certificate process 2027",
    "85% state quota domicile rules",
    "domicile certificate for NEET state counseling"
  ],
  "h1": "NEET Domicile Certificate: State-Wise Rules & Online Process (2027 Guide)",
  "readTime": "3 min read",
  "quickSummary": "To claim 85% State Quota government MBBS seats in your home state, a mere Aadhaar card is NEVER accepted. Every state enforces its own strict domicile rules—often combining years of residence with Class 10/12 schooling inside the state.",
  "sections": [
    {
      "heading": "1. State-Wise Domicile Rules You Must Check Before May",
      "paragraphs": [
        "Apply for your state's online Tehsildar/SDO/e-District Domicile Certificate at least 45 days before NEET results—state portals get heavily backlogged in June!",
        "Carefully check whether your state allows 'Dual Domicile' (never claim 85% State Quota in two states illegally—MCC/states cross-verify affidavits!)."
      ],
      "table": {
        "headers": [
          "State",
          "Core 85% State Quota Requirement",
          "Where to Apply"
        ],
        "rows": [
          [
            "Maharashtra",
            "Domicile Cert + passed BOTH 10th & 12th in MH (check exceptions)",
            "Aaple Sarkar / MahaOnline Tehsildar"
          ],
          [
            "Uttar Pradesh",
            "Passed 10th & 12th in UP OR UP Domicile (check if 10/12 outside)",
            "e-District UP (edistrict.up.gov.in)"
          ],
          [
            "West Bengal",
            "10+ yrs residence (Proforma A1/A2) OR 10th+12th in WB (Proforma B)",
            "SDO/BDO/DM (A1/A2) or School Head (B)"
          ],
          [
            "Karnataka (KEA)",
            "7 years study in Karnataka (incl. 10th or 12th) + Clause checks",
            "Nadakacheri + KEA Clause verification"
          ],
          [
            "Rajasthan / Bihar / MP",
            "Bonafide Resident / Native Domicile Certificate",
            "e-Mitra (RJ) / RTPS (Bihar) / MP e-District"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET State Counseling Guide 2027",
        "href": "/neet-state-counseling-process-state-wise-links-2027"
      }
    },
    {
      "heading": "2. Crucial Rule for Students Who Studied Class 11–12 in Kota",
      "paragraphs": [
        "If you are originally from UP, Bihar, MP, or Jharkhand and moved to Kota ONLY for Class 11–12: verify your HOME state's exact rule! Some states (like Maharashtra) historically penalized studying 10th/12th outside, while UP/Bihar/MP allow home-state domicile with extra affidavit.",
        "Remember: you can ONLY claim ONE state's 85% State Quota!"
      ],
      "formulaBox": {
        "label": "Kota Migration Check",
        "formula": "Check Home State Class-12 Exception BEFORE Registering -> Never Claim Two States!",
        "example": "Keep parents' property/ration/voter proof + your Class 1–12 bonafides ready."
      },
      "bullets": [
        {
          "lead": "Apply by April",
          "text": "Get your digital Tehsildar/SDO Domicile Certificate issued in April–May so June verification stays effortless."
        },
        {
          "lead": "Keep Proformas Printed",
          "text": "States like West Bengal and Maharashtra mandate specific Annexure formats."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I claim 85% state quota MBBS seats in two different states?",
      "answer": "No—you can claim 85% State Quota domicile in only one state; most state counseling brochures require a signed declaration confirming you have not claimed state quota elsewhere."
    },
    {
      "question": "Is Aadhaar card enough as domicile proof for NEET state counseling?",
      "answer": "No—state medical counseling authorities require an official Domicile / Nativity / Residence Certificate issued by a Tehsildar, SDO, or District Magistrate (plus school study proofs where mandated)."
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
