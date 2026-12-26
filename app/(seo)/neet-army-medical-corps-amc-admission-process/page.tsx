import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-army-medical-corps-amc-admission-process",
  "breadcrumbLabel": "AFMC Pune & AMC Admission 2027",
  "examFocus": "NEET",
  "metaTitle": "AFMC Pune & Army Medical Corps (AMC) MBBS Admission Process",
  "metaDescription": "Complete guide to AFMC Pune admission via NEET UG: MCC registration, ToELR English/Logic test, Psychological Assessment, medical fitness, and 7-year service bond.",
  "keywords": [
    "AFMC Pune admission process 2027",
    "Army Medical Corps MBBS NEET",
    "AFMC ToELR interview medical test"
  ],
  "h1": "AFMC Pune & Army Medical Corps (AMC) MBBS Admission Process via NEET (2027)",
  "readTime": "3 min read",
  "quickSummary": "Armed Forces Medical College (AFMC) Pune is one of India's most prestigious medical institutions—offering zero tuition fee, uniform allowance, and officer commissioning in the Army Medical Corps. Getting in requires clearing NEET, registering on MCC, and passing AFMC's Pune screening (ToELR, Interview, and Medicals).",
  "sections": [
    {
      "heading": "1. 5-Stage AFMC Pune Selection Pipeline (Boys & Girls)",
      "paragraphs": [
        "Roughly 150 seats (115 boys + 30 girls + 5 Govt-sponsored foreign check) are filled each year—so girls' NEET cutoff for AFMC screening is often noticeably higher than boys' cutoff!",
        "You MUST explicitly tick 'AFMC Pune' inside MCC Round 1 registration to be shortlisted for Pune screening."
      ],
      "table": {
        "headers": [
          "Stage",
          "What Happens",
          "Key Requirement"
        ],
        "rows": [
          [
            "1. NEET UG Score",
            "Typically ~620–650+ (check yearly paper difficulty)",
            "Plus >= 60% PCB aggregate & >= 50% in each PCB+English in Class 12"
          ],
          [
            "2. MCC Round 1 Tick",
            "Register on mcc.nic.in & select AFMC option",
            "Only registered candidates are called to Pune!"
          ],
          [
            "3. ToELR CBT at Pune",
            "40 MCQs in 30 mins (English, Logic & Reasoning)",
            "Added to NEET score (/720 + /80 scaled -> /200)"
          ],
          [
            "4. Interview & Medicals",
            "50-mark Interview + strict Armed Forces Medical Board",
            "Eyesight, flat foot, color blindness & BMI strictly checked"
          ],
          [
            "5. Service Bond",
            "Permanent (PC) or Short Service Commission (SSC)",
            "7-year SSC or Rs 60L+ bond if leaving early—read carefully!"
          ]
        ]
      },
      "mustRead": {
        "label": "AFMC Pune Cutoff & Admission Details",
        "href": "/afmc-pune-admission-process-and-cutoff-2027"
      }
    },
    {
      "heading": "2. Check Armed Forces Medical Standards Before Traveling to Pune",
      "paragraphs": [
        "Read the official AFMC Information Brochure's medical table (myopia/astigmatism diopter limits, hearing, scoliosis, hemoglobin) before banking solely on AFMC.",
        "Prepare for the Interview cleanly: show genuine motivation to serve as a military medical officer—not just 'free MBBS tuition'."
      ],
      "formulaBox": {
        "label": "AFMC Selection Weightage",
        "formula": "Final Merit = [(NEET Score + ToELR Score) / 4] + Interview Marks (50)",
        "example": "Prepare basic logical reasoning & English grammar for 3 days before ToELR—those 40 questions swing final merit."
      },
      "bullets": [
        {
          "lead": "Class 12 Single-Attempt Rule",
          "text": "AFMC requires passing Class 12 in first attempt with >= 60% PCB and >= 50% in English & each science."
        },
        {
          "lead": "Age Limit Check",
          "text": "Verify AFMC's exact 17–24 years age bracket (as of Dec 31) in the 2027 brochure."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I apply for AFMC Pune MBBS?",
      "answer": "After NEET UG results, register on the MCC counseling portal (mcc.nic.in) in Round 1 and select AFMC Pune—shortlisted candidates are then called to Pune for ToELR, Interview, and Medical Examination."
    },
    {
      "question": "What is the bond amount for AFMC Pune?",
      "answer": "Graduates are commissioned into the Armed Forces Medical Services (Permanent or Short Service Commission for 7 years); leaving the liability attracts a substantial bond penalty (historically Rs 60+ lakhs)."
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
