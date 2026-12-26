import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-aab-registration-fee-and-process-2027",
  "breadcrumbLabel": "JEE Advanced Registration 2027",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced 2027 Registration",
  "metaDescription": "Complete step-by-step JEE Advanced 2027 registration guide on jeeadv.ac.in: top-2.5L login, Rs 3,200/1,600 fee slabs, document uploads, and deadlines.",
  "keywords": [
    "JEE Advanced registration 2027",
    "JEE Advanced registration fee process",
    "jeeadv.ac.in registration guide"
  ],
  "h1": "JEE Advanced 2027 Registration: Eligibility, Fee, Documents & Choice Centers",
  "readTime": "3 min read",
  "quickSummary": "Unlike JEE Main's long 4-week window, JEE Advanced registration stays open for barely 7 to 10 days right after JEE Main Session 2 results! Even if you qualified inside the top 2,50,000, you are NOT automatically registered—you must log into jeeadv.ac.in and pay the fee before the cutoff.",
  "sections": [
    {
      "heading": "JEE Advanced 2027 Registration Steps & Fee Structure",
      "paragraphs": [
        "Keep your Class 10/12 certificates, category certificates (or declaration if awaiting April-1 renewal—check 2027 brochure), and scanned photo ready BEFORE JEE Main April results drop."
      ],
      "table": {
        "caption": "JEE Advanced Registration Fees & Key Steps (Indicative)",
        "headers": [
          "Category (Indian Nationals)",
          "Registration Fee (Check 2027 Notice)",
          "Mandatory Uploads"
        ],
        "rows": [
          [
            "Female Candidates (All Categories)",
            "~Rs 1,600",
            "Class 10 Cert + Class 12 Marksheet (if passed) + Photo/Sign"
          ],
          [
            "SC / ST / PwD Candidates",
            "~Rs 1,600",
            "Plus valid Caste / PwD Certificate"
          ],
          [
            "All Other Candidates (Gen / OBC / EWS Male)",
            "~Rs 3,200",
            "Plus OBC-NCL / EWS cert or declaration as specified"
          ],
          [
            "Foreign / OCI / PIO Candidates",
            "Check USD fee slab",
            "Passport / OCI card + foreign eligibility proofs"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Paper Pattern & Marking Scheme",
        "href": "/jee-advanced-paper-pattern-marking-scheme-2027"
      }
    },
    {
      "heading": "Three Common JEE Advanced Registration Traps to Avoid",
      "paragraphs": [
        "First, select at least 8 exam-city choices carefully—centers fill fast in metro hubs. Second, pay the fee and wait for the 'Registration Confirmation Page' PDF (never stop at bank deduction!). Third, check whether you appear as Class 12 Appearing vs Passed accurately."
      ],
      "formulaBox": {
        "label": "7-Day Window Alert",
        "formula": "Top 2.5L Qualified != Registered -> Complete jeeadv.ac.in Form & Fee Immediately!",
        "example": "Set a phone alert the exact day JEE Main Session 2 results release."
      },
      "bullets": [
        {
          "lead": "Check 2-Attempt Rule",
          "text": "Only candidates who passed Class 12 in 2026 or are appearing in 2027 are eligible for JEE Advanced 2027."
        },
        {
          "lead": "Save Confirmation PDF",
          "text": "Download and store your Registration Confirmation Page until JoSAA completes."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Am I automatically registered for JEE Advanced if I qualify the JEE Main top 2.5 lakh cutoff?",
      "answer": "No—qualifying JEE Main only makes you eligible. You must separately register on jeeadv.ac.in, upload documents, select exam cities, and pay the registration fee within the short 7–10 day window."
    },
    {
      "question": "What is the JEE Advanced registration fee for female candidates?",
      "answer": "Female candidates across all categories pay the concessional fee slab (historically Rs 1,600 vs Rs 3,200 for General/OBC/EWS male candidates—confirm exact 2027 fee in the brochure)."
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
  ],
  "officialResources": [
    {
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
    },
    {
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
