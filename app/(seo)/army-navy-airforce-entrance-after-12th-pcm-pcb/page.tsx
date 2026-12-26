import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "army-navy-airforce-entrance-after-12th-pcm-pcb",
  "breadcrumbLabel": "Defense Careers After 12th",
  "examFocus": "JEE",
  "metaTitle": "Army, Navy & Air Force Officer Entries After 12th (PCM/PCB)",
  "metaDescription": "Want to wear the uniform after Class 12? Complete guide to NDA, Army TES, Navy 10+2 B.Tech (via JEE Main), and AFMC Pune (via NEET).",
  "keywords": [
    "army navy airforce after 12th",
    "JEE Main Army TES Navy BTech",
    "AFMC Pune NEET cutoff"
  ],
  "h1": "Army, Navy & Air Force Officer Entries After 12th (PCM/PCB): NDA, TES, 10+2 B.Tech & AFMC",
  "readTime": "3 min read",
  "quickSummary": "Class 12 PCM and PCB students have prestigious direct officer pathways into the Indian Armed Forces: NDA (all streams for Army; PCM for Air Force/Navy), JEE-based Army TES & Navy 10+2 B.Tech, and NEET-based AFMC Pune for future military doctors.",
  "sections": [
    {
      "heading": "1. All Officer Entry Routes After Class 12 Compared",
      "paragraphs": [
        "If you already prepared for JEE Main, do NOT miss Army Technical Entry Scheme (TES) and Indian Navy 10+2 B.Tech—both shortlist directly for SSB interviews using JEE Main CRL rank + Class 12 PCM %!",
        "For PCB NEET toppers, Armed Forces Medical College (AFMC) Pune offers zero-fee world-class MBBS + guaranteed Army Medical Corps commission."
      ],
      "table": {
        "caption": "Armed Forces Officer Entries After Class 12",
        "headers": [
          "Entry Scheme",
          "Stream & Exam",
          "Training & Outcome"
        ],
        "rows": [
          [
            "NDA (UPSC)",
            "PCM (Navy/AF) or Any (Army) + UPSC NDA + SSB",
            "3 yrs NDA Khadakwasla + 1 yr IMA/INA/AFA -> Lieutenant / Flying Officer"
          ],
          [
            "Army TES (Technical Entry)",
            "Class 12 PCM (>=60%) + JEE Main + SSB",
            "4 yrs Free B.Tech (CME/MCTE/MCEME) -> Permanent Commission"
          ],
          [
            "Navy 10+2 (B.Tech) Cadet",
            "Class 12 PCM (>=70%) + JEE Main + SSB",
            "4 yrs B.Tech at INA Ezhimala -> Sub-Lieutenant"
          ],
          [
            "AFMC Pune (MBBS)",
            "Class 12 PCB + NEET-UG + ToELR + Interview",
            "5.5 yrs MBBS (virtually free) -> Captain in Armed Forces Medical Services"
          ]
        ]
      },
      "mustRead": {
        "label": "Pilot Training Career & Cost",
        "href": "/pilot-training-career-after-12th-pcm-cost-and-process"
      }
    },
    {
      "heading": "2. Preparing for SSB Alongside JEE/NEET",
      "paragraphs": [
        "Written clearance is only 50% of the battle—the 5-day Services Selection Board (SSB) evaluates officer-like qualities, physical stamina, communication, and logical clarity.",
        "Keep basic running/fitness active and practice clear English group discussion if defense is a serious goal."
      ],
      "formulaBox": {
        "label": "Defense Entry Advantage",
        "formula": "JEE Main / NEET Score + 60–70% PCM/PCB + SSB Clearance = Free Degree + Gazetted Officer Commission",
        "example": "Always appear in JEE Main if you want Army TES or Navy 10+2 B.Tech—JEE Main is mandatory for SSB shortlisting."
      },
      "bullets": [
        {
          "lead": "Check Strict Medical & Vision Standards",
          "text": "Verify eyesight, flat-foot, and height norms on joinindianarmy.nic.in / joinindiannavy.gov.in early."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is JEE Main mandatory for Army TES and Navy 10+2 B.Tech entries?",
      "answer": "Yes. Both Indian Army TES and Indian Navy 10+2 B.Tech Cadet Entry require appearing in JEE Main alongside meeting Class 12 PCM percentage cutoffs."
    }
  ],
  "relatedGuides": [
    {
      "label": "Alternative Careers After JEE",
      "href": "/jee-failed-alternative-career-options-2027",
      "tag": "JEE Guide"
    },
    {
      "label": "Alternative Careers After NEET",
      "href": "/neet-failed-alternative-career-options-2027",
      "tag": "NEET Guide"
    },
    {
      "label": "MBBS vs Engineering 10-Yr ROI",
      "href": "/mbbs-vs-engineering-salary-comparison-10-year-view",
      "tag": "Comparison"
    },
    {
      "label": "Book 1:1 Mentor Call (₹0)",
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
