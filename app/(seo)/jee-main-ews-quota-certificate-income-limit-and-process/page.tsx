import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-ews-quota-certificate-income-limit-and-process",
  "breadcrumbLabel": "JEE Main EWS Income & Process",
  "examFocus": "JEE",
  "metaTitle": "JEE Main GEN-EWS Quota 2027",
  "metaDescription": "Verify all 5 mandatory GEN-EWS criteria for JEE Main & JoSAA 2027—including ALL-source Rs 8L income, flat/land caps, and post-April 1 renewal.",
  "keywords": [
    "JEE Main EWS income limit 2027",
    "GEN EWS asset criteria JEE JoSAA",
    "EWS certificate validity JEE 2027"
  ],
  "h1": "JEE Main GEN-EWS Quota 2027: Rs 8 Lakh Income, Asset Limits & Form Process",
  "readTime": "3 min read",
  "quickSummary": "Claiming 10% GEN-EWS reservation in JEE Main and JoSAA gives a solid ~11-percentile cushion on JEE Advanced qualification (~81%ile vs ~93%ile) and a ~1,500–4,000 rank cushion at NITs. However, failing even ONE of the five strict income/asset caps voids the certificate immediately.",
  "sections": [
    {
      "heading": "All 5 Mandatory GEN-EWS Income & Property Conditions",
      "paragraphs": [
        "Unlike OBC-NCL, GEN-EWS counts gross annual family income from ALL sources combined (salary + business + agriculture + profession) for the prior financial year."
      ],
      "table": {
        "caption": "Mandatory GEN-EWS Eligibility Caps (Verify All 5)",
        "headers": [
          "Criterion",
          "Strict Upper Cap",
          "Who Counts as 'Family'?"
        ],
        "rows": [
          [
            "Gross Annual Family Income",
            "Strictly BELOW Rs 8,00,000 (ALL sources)",
            "Candidate + Parents + Siblings < 18 + Spouse"
          ],
          [
            "Agricultural Land",
            "Below 5 Acres",
            "Combined family holdings across India"
          ],
          [
            "Residential Flat",
            "Below 1,000 sq. ft.",
            "Combined family residential flats"
          ],
          [
            "Residential Plot (Notified Municipality)",
            "Below 100 sq. yards",
            "In notified municipal areas"
          ],
          [
            "Residential Plot (Non-Notified Area)",
            "Below 200 sq. yards",
            "Outside notified municipalities"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Get OBC-NCL & EWS Cert for JEE 2027",
        "href": "/how-to-get-obc-ncl-ews-certificate-for-jee-2027"
      }
    },
    {
      "heading": "April 1 Financial-Year Validity Trap in JoSAA",
      "paragraphs": [
        "An EWS certificate issued in January or February 2027 expires on March 31, 2027! Always renew your GEN-EWS certificate on or after April 1, 2027 before JoSAA Round 1 opens."
      ],
      "formulaBox": {
        "label": "EWS Renewal Rule",
        "formula": "Valid for FY 2027–28 ONLY When Issued ON/AFTER April 1, 2027!",
        "example": "Keep parent Form-16 / ITR & Patwari revenue records ready in March so April issuance stays fast."
      },
      "bullets": [
        {
          "lead": "General Category Only",
          "text": "Only candidates NOT covered under SC, ST, or OBC lists can claim GEN-EWS."
        },
        {
          "lead": "Match Central Annexure Format",
          "text": "Ensure your Tehsildar/SDM issues it in the exact DoPT Income & Asset format."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is parents' salary included in the Rs 8 lakh EWS income limit for JEE?",
      "answer": "Yes—for GEN-EWS, gross annual family income from all sources including salary, agriculture, business, and profession must be below Rs 8,00,000."
    },
    {
      "question": "Can I use my January 2027 EWS certificate for June 2027 JoSAA counseling?",
      "answer": "No—JoSAA requires a valid GEN-EWS certificate issued on or after April 1, 2027 covering financial year 2027–28."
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
