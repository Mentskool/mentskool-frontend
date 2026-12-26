import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "bsc-agriculture-career-scope-and-salary-2027",
  "breadcrumbLabel": "B.Sc Agriculture Scope & Salary",
  "examFocus": "NEET",
  "metaTitle": "B.Sc Agriculture Career Scope & Salary in 2027",
  "metaDescription": "Explore B.Sc Agriculture (4-year professional degree) via ICAR/CUET: IBPS AFO govt bank jobs, State Agri Officer, NABARD, and agribusiness MBA.",
  "keywords": [
    "BSc agriculture career scope and salary",
    "ICAR CUET agriculture jobs",
    "IBPS AFO salary after BSc agriculture"
  ],
  "h1": "B.Sc Agriculture Career Scope & Salary in 2027: Govt Officers, ICAR, Banking & Agribusiness",
  "readTime": "3 min read",
  "quickSummary": "B.Sc (Hons) Agriculture is a 4-year professional degree—not a generic 3-year B.Sc—with dedicated government recruitment channels like IBPS Agriculture Field Officer (AFO), State ADO/AO, NABARD, and top IIM Agri-Business Management (ABM) seats.",
  "sections": [
    {
      "heading": "1. Dedicated Career Channels Exclusively for Agri Graduates",
      "paragraphs": [
        "Unlike general life-science graduates competing in crowded pools, B.Sc Agriculture students get exclusive technical seats in public-sector banks (IBPS SO-AFO) and state agriculture departments.",
        "Additionally, IIM Ahmedabad (FABM) and IIM Lucknow (ABM) offer dedicated MBA tracks where Agri grads hold a clear edge."
      ],
      "table": {
        "caption": "Top Career & Salary Paths After B.Sc Agriculture",
        "headers": [
          "Career Path",
          "Entry Route",
          "Starting Pay / Growth"
        ],
        "rows": [
          [
            "IBPS SO (Agri Field Officer)",
            "IBPS AFO Exam (Exclusive)",
            "₹65,000 – ₹80,000/mo + Scale-I Officer perks"
          ],
          [
            "State Agri Officer (ADO / AO)",
            "State PSC Exam",
            "₹55,000 – ₹75,000/mo (Gazetted/State Govt)"
          ],
          [
            "IIM ABM / Corporate Agribusiness",
            "CAT + PI (IIM-A/L, MANAGE)",
            "₹14L – ₹25L+ LPA (Bayer, Syngenta, FMCG)"
          ],
          [
            "ICAR Scientist (ARS) / M.Sc",
            "ICAR PG -> ASRB NET",
            "₹75,000 – ₹1L+/mo in Govt Research"
          ]
        ]
      },
      "mustRead": {
        "label": "CUET Alongside JEE/NEET",
        "href": "/cuet-preparation-alongside-jee-neet-is-it-feasible"
      }
    },
    {
      "heading": "2. How to Get Into Top Govt Agri Universities",
      "paragraphs": [
        "Admission to top State Agricultural Universities (PAU, GBPUAT, TNAU, BHU, IARI) happens through CUET (ICAR-UG) and respective state agriculture CETs.",
        "Always ensure your college is ICAR-accredited—many private colleges lack ICAR accreditation, which hurts govt job and M.Sc eligibility."
      ],
      "formulaBox": {
        "label": "Agri Degree Checklist",
        "formula": "ICAR-Accredited Govt/State University + IBPS AFO or IIM ABM = Recession-Proof Career",
        "example": "Never join an unaccredited private B.Sc Agriculture college without checking ICAR approval first."
      },
      "bullets": [
        {
          "lead": "Open to Both PCB and PCM/Agri",
          "text": "Most ICAR/CUET B.Sc Agriculture programs accept PCB, PCM, or ABC combinations."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is ICAR-UG merged with CUET?",
      "answer": "Yes, admission to the 20% All-India ICAR quota seats in State Agricultural Universities is conducted via CUET (ICAR-UG) by NTA."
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
