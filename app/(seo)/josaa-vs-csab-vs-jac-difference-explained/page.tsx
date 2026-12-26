import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "josaa-vs-csab-vs-jac-difference-explained",
  "breadcrumbLabel": "JoSAA vs CSAB vs JAC Explained",
  "examFocus": "JEE",
  "metaTitle": "JoSAA vs CSAB vs JAC Delhi",
  "metaDescription": "Stop confusing JoSAA, CSAB Special Rounds, and JAC Delhi: which colleges each covers, separate fees, and how to play all three safely.",
  "keywords": [
    "JoSAA vs CSAB vs JAC difference",
    "CSAB special round explained",
    "difference between JoSAA and JAC Delhi"
  ],
  "h1": "JoSAA vs CSAB vs JAC Delhi: Exact Difference, Institutes & Timeline (2027)",
  "readTime": "3 min read",
  "quickSummary": "After JEE Main and Advanced results, three counseling acronyms dominate every group chat: JoSAA, CSAB, and JAC. Missing that JAC is totally separate from JoSAA—or that CSAB fills leftover NIT/IIIT seats AFTER JoSAA—costs students prime engineering seats every July.",
  "sections": [
    {
      "heading": "JoSAA vs CSAB Special vs JAC Delhi Compared",
      "paragraphs": [
        "Think of JoSAA as the main national round (IITs + NITs + IIITs), CSAB as the post-JoSAA NIT+/IIIT vacancy cleanup, and JAC Delhi as Delhi's independent premier portal."
      ],
      "table": {
        "caption": "JoSAA vs CSAB vs JAC Delhi Comparison",
        "headers": [
          "Portal",
          "Colleges Covered",
          "Ranks Accepted",
          "Timing"
        ],
        "rows": [
          [
            "JoSAA (josaa.nic.in)",
            "23 IITs + 32 NITs + 26 IIITs + GFTIs",
            "JEE Adv (IITs) + JEE Main (NIT+)",
            "June – July (Rounds 1–5)"
          ],
          [
            "CSAB Special (csab.nic.in)",
            "Vacant seats in NITs, IIITs & GFTIs ONLY (NO IITs!)",
            "JEE Main CRL rank only",
            "Late July – August (2 Special Rounds)"
          ],
          [
            "JAC Delhi (jacdelhi.admissions.nic.in)",
            "DTU, NSUT, IIIT-Delhi, IGDTUW, DSEU",
            "JEE Main CRL (+ IIIT-D bonus)",
            "June – July (runs parallel to JoSAA!)"
          ]
        ]
      },
      "mustRead": {
        "label": "JAC Delhi Counseling Guide 2027",
        "href": "/jac-delhi-counseling-dtu-nsut-iiit-delhi-guide-2027"
      }
    },
    {
      "heading": "How Smart Students Play JoSAA + JAC + CSAB Together",
      "paragraphs": [
        "1) Register for BOTH JoSAA and JAC Delhi in June! 2) If you get a mid NIT seat in JoSAA Round 5, pay PAF to secure it, and THEN register for CSAB Special Rounds to upgrade—your JoSAA seat stays safe unless CSAB upgrades you!"
      ],
      "formulaBox": {
        "label": "CSAB Golden Upgrade Rule",
        "formula": "Retained JoSAA NIT Seat + Enter CSAB Special = Safe Backup While Hunting Vacant Higher NITs",
        "example": "Warning: CSAB is ONLY for NITs/IIITs/GFTIs—IITs NEVER participate in CSAB."
      },
      "bullets": [
        {
          "lead": "CSAB Registration Fee",
          "text": "CSAB requires a separate special-round registration + enrollment fee even if you already paid JoSAA SAF/PAF."
        },
        {
          "lead": "JAC Needs Physical Verification",
          "text": "Remember JAC Delhi requires on-campus Round 1 verification—plan travel early if allotted."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are IIT seats included in CSAB Special Rounds?",
      "answer": "No—IITs only participate in JoSAA counseling. CSAB Special Rounds strictly fill vacant seats remaining in NITs, IIITs, and GFTIs after JoSAA concludes."
    },
    {
      "question": "Do I need to apply separately for DTU and NSUT outside JoSAA?",
      "answer": "Yes—DTU, NSUT, IIIT-Delhi, and IGDTUW are NOT part of JoSAA; you must register separately on the JAC Delhi portal."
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
