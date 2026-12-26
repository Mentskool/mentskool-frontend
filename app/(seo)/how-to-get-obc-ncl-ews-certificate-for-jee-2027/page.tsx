import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-get-obc-ncl-ews-certificate-for-jee-2027",
  "breadcrumbLabel": "OBC-NCL & EWS Certificate for JEE 2027",
  "examFocus": "JEE",
  "metaTitle": "How to Get OBC-NCL & GEN-EWS Certificate for JEE 2027",
  "metaDescription": "Complete 2027 guide to getting Central-format OBC-NCL and GEN-EWS certificates for JEE Main & JoSAA: April 1 validity rule, NCBC list, and required documents.",
  "keywords": [
    "OBC NCL certificate for JEE 2027",
    "EWS certificate for JEE Main",
    "April 1 validity JoSAA OBC EWS"
  ],
  "h1": "How to Get OBC-NCL & GEN-EWS Certificate for JEE 2027 (Step-by-Step)",
  "readTime": "3 min read",
  "quickSummary": "Every June, deserving OBC-NCL and GEN-EWS candidates get pushed into General during JoSAA Round 1 because their certificate used a state-only format or was issued before April 1. Apply via your state e-District portal in the first week of April so your Central-format certificate arrives on time.",
  "sections": [
    {
      "heading": "OBC-NCL vs GEN-EWS Requirements for JEE & JoSAA 2027",
      "paragraphs": [
        "Remember: NTA's JEE Main form allows declaration/earlier certs during registration, but JoSAA Round 1 strictly requires a valid Central-format certificate issued on or after April 1, 2027."
      ],
      "table": {
        "caption": "OBC-NCL vs GEN-EWS Checklist for JEE 2027",
        "headers": [
          "Criterion",
          "OBC-NCL (27% Quota)",
          "GEN-EWS (10% Quota)"
        ],
        "rows": [
          [
            "Validity Issue Date",
            "On or after April 1, 2027 (for JoSAA)",
            "On or after April 1, 2027 (FY 2027–28)"
          ],
          [
            "Income / Asset Cap",
            "Rs 8L/yr gross non-salary/agri check (DoPT)",
            "< Rs 8L/yr ALL sources + < 5 acres / 1000 sq ft flat"
          ],
          [
            "Format Required",
            "Central Govt Format referencing NCBC Central List",
            "Central DoPT Income & Asset Proforma"
          ],
          [
            "Issuing Authority",
            "Tehsildar / SDO / DM / Revenue Officer",
            "Tehsildar / SDM / District Magistrate"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Document Verification Checklist 2027",
        "href": "/josaa-document-verification-checklist-2027"
      }
    },
    {
      "heading": "Step-by-Step Online Application Workflow",
      "paragraphs": [
        "1) Verify your caste on ncbc.nic.in (for OBC-NCL). 2) Gather parents' ITR/Form 16, Aadhaar, ration card, and Patwari/village revenue report. 3) Apply on your state e-District / MeeSeva / Aaple Sarkar portal specifically selecting 'Central Government Format'."
      ],
      "formulaBox": {
        "label": "The April-1 Renewal Rule",
        "formula": "Apply First Week of April 2027 -> Central Format + Post-April 1 Date = Zero JoSAA Query",
        "example": "Never wait until June JEE Advanced results—state Tehsildar portals take 10–21 days."
      },
      "bullets": [
        {
          "lead": "Check Central NCBC List",
          "text": "If your caste is only in the State OBC list (not Central), register as General in JEE Main."
        },
        {
          "lead": "Match Spelling Exactly",
          "text": "Ensure candidate & father names match Class 10 marksheet cleanly."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I upload an old OBC-NCL certificate during JEE Main registration?",
      "answer": "Follow the official 2027 NTA JEE Main brochure for form-stage rules (NTA often provides a declaration or accepts existing details at registration), but you MUST obtain a fresh Central-format certificate issued on/after April 1, 2027 before JoSAA counseling."
    },
    {
      "question": "Does a state-format OBC certificate work in JoSAA?",
      "answer": "No—JoSAA verifying officers reject state-only OBC formats and require the Central Government OBC-NCL format referencing NCBC resolutions."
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
