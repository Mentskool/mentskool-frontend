import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-esic-medical-college-counseling-ip-quota-2027",
  "breadcrumbLabel": "ESIC Medical College IP Quota 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET ESIC Medical College Counseling & Insured Persons (IP)",
  "metaDescription": "Complete guide to ESIC Medical Colleges (Faridabad, Bengaluru, Chennai, Hyderabad, Alwar, Bihta) and the lower-cutoff Insured Persons (IP) Ward quota.",
  "keywords": [
    "ESIC medical college counseling 2027",
    "ESIC IP quota NEET cutoff",
    "Ward of Insured Person certificate ESIC"
  ],
  "h1": "NEET ESIC Medical College Counseling & Insured Persons (IP) Quota 2027",
  "readTime": "3 min read",
  "quickSummary": "If either of your parents is registered under the Employees' State Insurance Corporation (ESIC) scheme, you may qualify for the ESIC 'Ward of Insured Person (IP)' quota—which can drop government MBBS cutoffs by 25 to 60 marks below normal AIQ!",
  "sections": [
    {
      "heading": "1. ESIC Quota Eligibility, Campuses & Service Bond Rules",
      "paragraphs": [
        "ESIC Medical Colleges (including Faridabad, Rajajinagar Bengaluru, KK Nagar Chennai, Sanathnagar Hyderabad, Joka Kolkata, Alwar, and Bihta Patna) are allotted centrally through MCC.",
        "Seats are split into 15% AIQ, State Quota, and the dedicated ESIC Insured Persons (IP) Ward Quota."
      ],
      "table": {
        "headers": [
          "ESIC Feature",
          "Key Rule (Verify 2027 Notice)",
          "What Families Must Watch"
        ],
        "rows": [
          [
            "Who Qualifies for IP Quota?",
            "Ward of ESIC Insured Person meeting continuous contribution tenure",
            "Must obtain official online 'Ward of IP' certificate from ESIC before MCC!"
          ],
          [
            "Fee Structure",
            "~Rs 24,000/yr for IP Wards (~Rs 1L/yr general check)",
            "Ultra-affordable central government medical college fee"
          ],
          [
            "Compulsory ESIC Bond",
            "1-year ESIC service bond (or Rs 5L penalty check)",
            "Verify exact 2027 ESIC bond duration before locking"
          ],
          [
            "Cutoff Advantage",
            "Often 20–60 marks lower than UR AIQ in same campus",
            "Huge lifeline for 550–615 scorers with ESIC coverage"
          ]
        ]
      },
      "mustRead": {
        "label": "MCC AIQ Round-Wise Process 2027",
        "href": "/mcc-neet-counseling-aiq-round-wise-process-2027"
      }
    },
    {
      "heading": "2. How to Get the ESIC 'Ward of IP' Certificate Without Rejection",
      "paragraphs": [
        "Never wait until NEET counseling opens in July! Watch esic.gov.in right after the NEET exam for the annual 'Ward of Insured Persons' application window.",
        "Ensure your parent's employer contributions, Aadhaar, and dependent-family records in the ESIC portal match your NEET admit card name and date of birth cleanly."
      ],
      "formulaBox": {
        "label": "ESIC IP Certificate Timing",
        "formula": "Apply on esic.gov.in Immediately When IP Notice Releases -> Download Signed Certificate Before MCC",
        "example": "Without the official ESIC-issued IP Ward Certificate, MCC will reject your IP quota selection."
      },
      "bullets": [
        {
          "lead": "1-Year Bond Is Light",
          "text": "Serving 1 paid year inside an ESIC hospital is far lighter than 3–5 year rural state bonds."
        },
        {
          "lead": "Also Apply Under AIQ/State",
          "text": "Your IP quota works alongside normal AIQ and State eligibility."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Who is eligible for the ESIC IP quota in NEET?",
      "answer": "Children of Employees' State Insurance Corporation (ESIC) Insured Persons who meet the minimum continuous contribution period and age/dependency criteria specified in the annual ESIC admission notice."
    },
    {
      "question": "Is ESIC medical college counseling done by MCC or state authorities?",
      "answer": "Both 15% AIQ and the ESIC Insured Persons (IP) quota seats are allotted centrally by MCC (mcc.nic.in)."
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
  ],
  "officialResources": [
    {
      "label": "MCC NEET-UG Official Counseling Portal",
      "url": "https://mcc.nic.in/",
      "note": "Official AIQ 15%, AIIMS, JIPMER, BHU, AMU, and Deemed counseling notices."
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
