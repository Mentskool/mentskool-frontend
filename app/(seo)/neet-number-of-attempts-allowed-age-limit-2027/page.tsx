import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-number-of-attempts-allowed-age-limit-2027",
  "breadcrumbLabel": "NEET Attempts & Age Limit 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET Number of Attempts Allowed & Age Limit Rules (2027",
  "metaDescription": "Official NMC & NTA 2027 rules on NEET UG: unlimited attempts, zero upper age limit, minimum age 17 (by Dec 31, 2027), and Class 12 eligibility.",
  "keywords": [
    "NEET number of attempts allowed 2027",
    "NEET age limit 2027",
    "is there upper age limit for NEET"
  ],
  "h1": "NEET Number of Attempts Allowed & Age Limit Rules (2027 Official Guide)",
  "readTime": "3 min read",
  "quickSummary": "Unlike JEE Advanced's strict 2-attempt cap, NEET UG has NO upper age limit and NO cap on the number of attempts! As long as you meet the minimum 17-year age requirement and Class 12 PCB criteria, you remain eligible.",
  "sections": [
    {
      "heading": "1. Official 2027 NEET UG Age & Attempt Rules",
      "paragraphs": [
        "NMC removed the 25-year upper age ceiling years ago, meaning candidates of any age above 17 can appear for NEET UG across India.",
        "Only note that specific armed-forces/institutional programs like AFMC Pune still enforce their own institutional age caps (typically 17–24 years)."
      ],
      "table": {
        "headers": [
          "Eligibility Criterion",
          "Official NMC / NTA Rule (2027)",
          "Important Exception / Note"
        ],
        "rows": [
          [
            "Maximum Attempts Allowed",
            "UNLIMITED (No attempt limit!)",
            "Applies to AIIMS, JIPMER, and all GMCs"
          ],
          [
            "Upper Age Limit",
            "NO upper age limit",
            "AFMC Pune & select state/scholarship quotas keep own caps"
          ],
          [
            "Minimum Age Limit",
            "Must complete 17 years on or before Dec 31, 2027",
            "Born on or before Dec 31, 2010 for 2027 admission"
          ],
          [
            "Class 12 Marks (PCB)",
            "50% Gen | 45% Gen-PwD | 40% OBC/SC/ST",
            "Must pass Physics, Chemistry, Biology/Biotech & English individually"
          ]
        ]
      },
      "mustRead": {
        "label": "Can PCM Students Give NEET? (2027)",
        "href": "/can-pcm-student-give-neet-eligibility-rules-2027"
      }
    },
    {
      "heading": "2. Just Because Attempts Are Unlimited Doesn't Mean You Should Drift",
      "paragraphs": [
        "While legally you can take 4 or 5 attempts, practically we strongly advise setting a clear 1-to-2-drop strategic boundary unless your score is climbing steadily toward 600+.",
        "Protect your prime twenties by treating each attempt with a tight, measurable weekly plan."
      ],
      "formulaBox": {
        "label": "2027 Minimum Age Check",
        "formula": "Born On or Before December 31, 2010 = Eligible for NEET UG 2027 Admission",
        "example": "Students younger than 17 on Dec 31, 2027 cannot take MBBS admission even if they pass Class 12 early."
      },
      "bullets": [
        {
          "lead": "Verify 50% PCB Aggregate",
          "text": "General candidates need >= 50% combined in Physics + Chemistry + Biology (Theory + Practical combined)."
        },
        {
          "lead": "Check AFMC Age Cap",
          "text": "If targeting AFMC Pune specifically, confirm their 17–24 yr bracket in the 2027 brochure."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is there any limit on the number of attempts in NEET UG 2027?",
      "answer": "No—under current NMC and NTA rules, there is no restriction on the number of attempts for NEET UG."
    },
    {
      "question": "What is the minimum and maximum age limit for NEET 2027?",
      "answer": "There is no upper age limit for NEET UG; the minimum age is 17 years completed on or before December 31, 2027."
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
