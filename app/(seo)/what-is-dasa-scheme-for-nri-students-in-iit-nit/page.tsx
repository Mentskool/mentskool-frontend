import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "what-is-dasa-scheme-for-nri-students-in-iit-nit",
  "breadcrumbLabel": "DASA Scheme for NRI/OCI in NITs",
  "examFocus": "JEE",
  "metaTitle": "What Is DASA Scheme for NRI, OCI & Foreign Students in",
  "metaDescription": "Complete 2027 DASA & CIWG guide for NRI, PIO, OCI, and Foreign Nationals seeking NIT, IIIT, and SPA seats via JEE Main rank—including huge CIWG fee savings.",
  "keywords": [
    "DASA scheme NIT IIIT 2027",
    "DASA CIWG fee structure",
    "NRI admission NIT JEE Main"
  ],
  "h1": "What Is DASA Scheme for NRI, OCI & Foreign Students in NITs/IIITs? (2027)",
  "readTime": "3 min read",
  "quickSummary": "Direct Admission of Students Abroad (DASA at dasanit.org) offers dedicated supernumerary seats in NITs, IIITs, SPAs, and premier GFTIs for Foreign Nationals, PIOs, OCIs, and NRIs who studied Class 11–12 abroad. Note: DASA uses JEE Main CRL rank (not SAT!) and does NOT cover IITs.",
  "sections": [
    {
      "heading": "DASA Eligibility, JEE Main Rule & CIWG Gulf Fee Advantage",
      "paragraphs": [
        "Two huge points to know in 2027: first, DASA requires JEE Main scores (not SAT); second, Indian students living in Gulf countries qualify for the CIWG quota—paying standard Indian tuition instead of $8,000/year!"
      ],
      "table": {
        "caption": "DASA 2027 Quotas, Fees & Eligibility",
        "headers": [
          "DASA Sub-Category",
          "Class 11–12 Requirement",
          "Approx Annual Tuition (Verify 2027)",
          "Institutes Covered"
        ],
        "rows": [
          [
            "Non-SAARC Foreign / OCI / NRI",
            "2 yrs (11th & 12th) abroad + >= 75% aggregate",
            "~$8,000 USD / year",
            "NITs, IIITs, SPAs, DTU/NSUT (No IITs)"
          ],
          [
            "SAARC Countries",
            "2 yrs abroad in SAARC nation",
            "~$4,000 USD / year",
            "NITs, IIITs, SPAs"
          ],
          [
            "CIWG (Children of Indian Workers in Gulf)",
            "Indian passport + parent working in Gulf + 11–12 there",
            "Standard Indian NIT fee (~Rs 1.25L/yr!)",
            "1/3rd of DASA seats reserved for CIWG!"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Counseling Complete Guide 2027",
        "href": "/josaa-counseling-complete-guide-2027-step-by-step"
      }
    },
    {
      "heading": "Important Note for OCI/PIO Students & IIT Admissions",
      "paragraphs": [
        "IITs do NOT participate in DASA—OCI/PIO students wanting IITs must write JEE Main/Advanced under current Supernumerary Foreign/OCI rules or Open category as notified in the 2027 JEE Advanced brochure."
      ],
      "formulaBox": {
        "label": "CIWG Gulf Fee Advantage",
        "formula": "CIWG (Gulf NRI) = Same Low Cutoff Tier as DASA + Standard Rs 1.25L/Yr NIT Fee!",
        "example": "Always check Indian Embassy / Employer Gulf documentation for CIWG months in advance."
      },
      "bullets": [
        {
          "lead": "DASA Uses JEE Main Rank",
          "text": "Register and write JEE Main (available at international centers like Dubai, Doha, Singapore, Muscat)."
        },
        {
          "lead": "Separate From JoSAA",
          "text": "DASA runs its own counseling portal at dasanit.org—apply independently of JoSAA."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does DASA cover IIT admissions for NRI students?",
      "answer": "No—DASA only covers NITs, IIITs, SPAs, and select centrally/state-funded institutions like DTU/NSUT; IITs have separate JEE Advanced foreign/OCI rules."
    },
    {
      "question": "Does DASA still accept SAT scores for NITs?",
      "answer": "No—since 2021, DASA admissions to NITs and IIITs are based strictly on JEE Main All-India Rank, not SAT."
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
