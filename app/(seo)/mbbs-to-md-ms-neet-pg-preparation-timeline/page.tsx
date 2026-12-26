import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mbbs-to-md-ms-neet-pg-preparation-timeline",
  "breadcrumbLabel": "MBBS to MD/MS Career Timeline",
  "examFocus": "NEET",
  "metaTitle": "MBBS to MD/MS Timeline in India",
  "metaDescription": "Year-by-year roadmap from MBBS admission to MD/MS specialist: 1st–Final Profs, 1-year CRMI internship, rural service bonds, and NEET PG / INI-CET.",
  "keywords": [
    "MBBS to MD MS timeline India",
    "how many years to become specialist doctor India",
    "MBBS internship NEET PG"
  ],
  "h1": "MBBS to MD/MS Timeline in India: 5.5 Years, Internship, Bonds & NEET PG (2027)",
  "readTime": "3 min read",
  "quickSummary": "Getting into MBBS is the start of a marathon, not the finish line. Understanding the full 8.5-to-12-year medical career timeline—from 4.5 years of Prof exams and 1-year internship to NEET PG / INI-CET and optional Super-Specialty (DM/MCh)—helps families plan finances and life milestones realistically.",
  "sections": [
    {
      "heading": "1. Complete MBBS-to-Consultant Timeline in India",
      "paragraphs": [
        "Note that MBBS takes 4.5 academic years + 12 months mandatory rotating internship (CRMI) = 5.5 years before receiving permanent NMC medical registration.",
        "In states with compulsory post-MBBS rural bonds (1–2 years), check whether bond service happens BEFORE PG or can be deferred until after MD/MS."
      ],
      "table": {
        "headers": [
          "Stage",
          "Duration",
          "Key Exam / Milestone"
        ],
        "rows": [
          [
            "1st & 2nd Prof MBBS",
            "~2.5 years",
            "Anatomy, Physio, Biochem -> Patho, Pharma, Micro"
          ],
          [
            "3rd Prof (Part 1 & Part 2)",
            "~2.0 years",
            "FMT, PSM, ENT, Ophthal -> Medicine, Surgery, OBG, Paeds"
          ],
          [
            "CRMI Rotating Internship",
            "12 months",
            "Paid hospital rotations + NEET PG / NExT eligibility"
          ],
          [
            "MD / MS Residency (Postgrad)",
            "3 years",
            "Admitted via NEET PG / INI-CET (paid Rs 65k–1L+/mo stipend!)"
          ],
          [
            "DM / MCh / DrNB (Optional SS)",
            "3 years",
            "Super-specialization via NEET SS / INI-SS"
          ]
        ]
      },
      "mustRead": {
        "label": "When to Start NEET PG Prep in MBBS",
        "href": "/neet-pg-preparation-when-to-start-during-mbbs"
      }
    },
    {
      "heading": "2. The Positive Side: Residency Is Paid!",
      "paragraphs": [
        "Once you finish MBBS and enter MD/MS residency, you do NOT pay massive tuition in government colleges—residents earn Rs 65,000 to Rs 1,10,000+ per month stipend while training!",
        "Even during 1-year MBBS internship, you earn a monthly stipend while learning hands-on clinical procedures."
      ],
      "formulaBox": {
        "label": "Total Specialist Timeline",
        "formula": "5.5 Yrs (MBBS + Intern) + 3 Yrs (MD/MS) = ~8.5 to 9.5 Years to Become a Specialist",
        "example": "Add 1–2 years if serving a state rural bond or taking a post-internship PG prep drop."
      },
      "bullets": [
        {
          "lead": "Check Rural Bond Deferment",
          "text": "Always check state bond deferment rules before picking state GMCs during NEET UG counseling."
        },
        {
          "lead": "Learn Clinical Skills Early",
          "text": "Attend ward postings sincerely from 2nd year onward—clinical logic solves 70% of PG questions."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many years does it take to become an MD or MS doctor in India?",
      "answer": "It takes 5.5 years for MBBS (including 1-year internship) plus 3 years for MD/MS residency—roughly 8.5 to 9.5 years minimum (longer if serving state bonds or repeating PG)."
    },
    {
      "question": "Do MD/MS resident doctors get paid a salary in India?",
      "answer": "Yes—MD/MS junior residents in government and AIIMS/Central hospitals earn monthly stipends typically ranging from Rs 65,000 to Rs 1,10,000+."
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
