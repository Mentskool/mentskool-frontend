import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "bsc-nursing-career-salary-scope-after-neet-failure",
  "breadcrumbLabel": "B.Sc Nursing Career & Salary",
  "examFocus": "NEET",
  "metaTitle": "B.Sc Nursing Career, Salary & Global Scope After NEET",
  "metaDescription": "Explore B.Sc Nursing admission (AIIMS/NEET/State), starting govt salary via NORCET, and lucrative UK/US/Australia nursing opportunities.",
  "keywords": [
    "BSc nursing salary in India",
    "AIIMS NORCET nursing salary",
    "BSc nursing after NEET"
  ],
  "h1": "B.Sc Nursing Career, Salary & Global Scope After NEET: Why It's a Top Healthcare Path",
  "readTime": "3 min read",
  "quickSummary": "B.Sc Nursing is one of the highest-demand, recession-proof healthcare degrees in the world. Clearing AIIMS NORCET after a 4-year govt B.Sc Nursing lands a Group-B Central Govt Nursing Officer post paying ₹75,000–₹95,000/month.",
  "sections": [
    {
      "heading": "1. India vs Abroad Career & Salary Breakdown",
      "paragraphs": [
        "Forget outdated stereotypes—modern B.Sc Nursing combines clinical hospital leadership, ICU/OT specialization, and massive global mobility.",
        "Top government institutions (AIIMS, PGIMER, JIPMER, Army MNS, State Govt Colleges) charge nominal fees and offer near-100% job absorption."
      ],
      "table": {
        "caption": "B.Sc Nursing Salary & Progression",
        "headers": [
          "Career Track",
          "Entry Exam / Requirement",
          "Typical Compensation"
        ],
        "rows": [
          [
            "AIIMS / Central Govt Nursing Officer",
            "AIIMS NORCET (Post B.Sc)",
            "₹75,000 – ₹95,000/month (Pay Level 7 + allowances)"
          ],
          [
            "Military Nursing Service (MNS)",
            "NEET + MNS Selection",
            "Commissioned Officer rank & armed forces perks"
          ],
          [
            "Private Corporate Hospitals (India)",
            "Direct / Registration",
            "₹25,000 – ₹45,000/mo starting -> ₹60k+ ICU/Admin"
          ],
          [
            "UK / Australia / US / Ireland",
            "OET/IELTS + NMC/NCLEX",
            "₹35L – ₹75L+ equivalent annual package"
          ]
        ]
      },
      "mustRead": {
        "label": "Alternative Careers After NEET",
        "href": "/neet-failed-alternative-career-options-2027"
      }
    },
    {
      "heading": "2. Best Colleges & Exams to Target",
      "paragraphs": [
        "Apply for AIIMS B.Sc (Hons) Nursing (separate entrance in June), State Nursing CETs, and NEET-accepting central/state nursing colleges (like BHU, JIPMER, RAK, LHMC).",
        "Focus on maintaining a clean clinical record and start NORCET + OET prep in your 4th year."
      ],
      "formulaBox": {
        "label": "Nursing ROI Equation",
        "formula": "4-Year Govt B.Sc Nursing + AIIMS NORCET = ₹9–11 LPA Central Govt Career at Age 22",
        "example": "Few 4-year undergraduate degrees offer faster financial independence than govt B.Sc Nursing."
      },
      "bullets": [
        {
          "lead": "Check Male vs Female Seat Ratios",
          "text": "AIIMS B.Sc (Hons) Nursing is predominantly for female candidates, while State/Private/PGIMER/NORCET recruitment is open to both (per 80:20 / state norms)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is NEET mandatory for B.Sc Nursing in India?",
      "answer": "Some central/state universities use NEET-UG scores, while AIIMS and several state boards conduct dedicated B.Sc Nursing entrance exams."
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
