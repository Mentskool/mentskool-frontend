import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-300-marks-which-colleges-can-i-get",
  "breadcrumbLabel": "300 Marks in NEET: Real Options",
  "examFocus": "NEET",
  "metaTitle": "300 Marks in NEET: Which Colleges & Courses Can You Actually",
  "metaDescription": "Honest 2027 options at 300/720 marks in NEET UG: GMC reality check, Deemed/Private MBBS budgets, BAMS/BHMS/BDS, BSc Nursing, Allied Health, or structured drop.",
  "keywords": [
    "300 marks in NEET which college",
    "can I get MBBS with 300 marks in NEET",
    "options at 300 marks NEET 2027"
  ],
  "h1": "300 Marks in NEET: Which Colleges & Courses Can You Actually Get? (2027)",
  "readTime": "4 min read",
  "quickSummary": "Scoring around 300 out of 720 in NEET UG puts you well above the qualifying cutoff (so you are NEET-qualified!), yet far below government MBBS closing marks across all categories. Here is the honest reality of every college, budget, and career path open at 300 marks.",
  "sections": [
    {
      "heading": "1. Realistic College Options at 300/720 Marks (2027)",
      "paragraphs": [
        "First, ignore fake agents promising '300 marks government MBBS seat via backdoor'—100% of MBBS admissions run strictly through MCC and State DME merit portals.",
        "With 300 marks, your realistic routes split by whether your family can afford Deemed/Private fees vs preferring zero-debt courses or a 1-year drop."
      ],
      "table": {
        "headers": [
          "Option at ~300 Marks",
          "Feasibility (Check Category & State)",
          "Realistic Cost / Note"
        ],
        "rows": [
          [
            "Govt MBBS (AIQ / State GMC)",
            "Not possible (even SC/ST usually need much higher)",
            "Do not fall for fraudulent 'backdoor seat' scams!"
          ],
          [
            "Deemed / Private MBBS (Mgmt/NRI)",
            "Possible in higher-fee Deemed/Private campuses",
            "Rs 85L – 1.4 Cr+ total budget; verify exact round cutoffs"
          ],
          [
            "Private BDS / BAMS / BHMS",
            "Widely available in private dental & AYUSH colleges",
            "Rs 8L – 22L total depending on state & course"
          ],
          [
            "MBBS Abroad (NMC-Approved)",
            "Eligible since NEET-qualified! (Check 2027 FMGL rules)",
            "Rs 22L – 40L total; MUST clear NEXT/FMGE back in India"
          ],
          [
            "BSc Nursing / Allied Health / Drop",
            "Strong govt/private Allied Health or 1 focused drop",
            "If 1st attempt & hungry for GMC, 300 -> 580+ is doable with overhaul"
          ]
        ]
      },
      "mustRead": {
        "label": "Below 300 Marks Alternative Careers",
        "href": "/neet-below-300-marks-career-options-other-than-mbbs"
      }
    },
    {
      "heading": "2. Should You Take Private Deemed MBBS, MBBS Abroad, or Drop?",
      "paragraphs": [
        "Never rush into a Rs 1.2 Cr loan or a dubious foreign MBBS college out of panic! Compare MBBS Abroad FMGE pass-rate reality, private BPT/Nursing/Biotech careers, and whether a disciplined 1-year drop fits your energy.",
        "Remember: 300 usually means Biology NCERT was read < 2 times and Physics was skipped—both are very fixable in 10 focused months if you truly want MBBS."
      ],
      "formulaBox": {
        "label": "Scam-Alert Rule",
        "formula": "Zero Backdoor MBBS Seats Exist -> ALL Admissions Happen Strictly via mcc.nic.in & State DME Portals",
        "example": "Never pay cash to any 'admission counselor' claiming guaranteed seats outside official counseling."
      },
      "bullets": [
        {
          "lead": "Check Qualifying Cutoff First",
          "text": "Verify you cleared the year's General/Category qualifying percentile before applying for Deemed/Abroad."
        },
        {
          "lead": "Explore Allied Health Careers",
          "text": "BSc Nursing, BPT, Radiology Tech, and Optometry offer steady hospital careers at low fees."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get a government MBBS seat with 300 marks in NEET?",
      "answer": "No—300/720 is below government MBBS cutoffs across all vertical categories (except very rare specific sub-quotas like severe PwD in select states)."
    },
    {
      "question": "Can I study MBBS abroad with 300 marks in NEET?",
      "answer": "Yes—as long as your 300 score clears the official NEET UG qualifying cutoff for your category, you meet the eligibility requirement for NMC-compliant foreign medical universities (check FMGL 2021 rules carefully)."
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
