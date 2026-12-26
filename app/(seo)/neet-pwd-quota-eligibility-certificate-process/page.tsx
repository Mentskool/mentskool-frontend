import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-pwd-quota-eligibility-certificate-process",
  "breadcrumbLabel": "NEET PwD Quota & Certificate 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET PwD Quota Eligibility & Designated Assessment",
  "metaDescription": "Crucial 2027 guide to 5% horizontal PwD reservation in NEET UG: NMC disability criteria, 40%+ benchmark, and mandatory MCC-designated Medical Board centers.",
  "keywords": [
    "NEET PwD quota eligibility",
    "NEET PwD certificate process 2027",
    "MCC designated disability centers NEET"
  ],
  "h1": "NEET PwD Quota Eligibility & Designated Assessment Certificate Process (2027)",
  "readTime": "3 min read",
  "quickSummary": "Under the RPwD Act 2016 and NMC guidelines, 5% horizontal reservation across every category (UR, EWS, OBC, SC, ST) is reserved for Persons with Benchmark Disabilities (>= 40%). However, failing to visit an official MCC-designated Disability Assessment Center after NEET results is the #1 reason valid PwD candidates lose their seats.",
  "sections": [
    {
      "heading": "1. Two-Step PwD Verification: Normal UDID vs MCC Board Certificate",
      "paragraphs": [
        "While your regular state UDID / Medical Board certificate (>= 40%) is used when filling the initial NEET UG form (and to request compensatory exam time / scribe), MCC does NOT accept normal district certificates for MBBS admission!",
        "Once NEET results are declared, MCC opens a specific list of ~16 designated Central Disability Assessment Centers (such as VMMC Safdarjung Delhi, LHMC Delhi, IPGMER Kolkata, Grant Medical Mumbai, etc.)."
      ],
      "table": {
        "headers": [
          "Stage",
          "Which Certificate Works?",
          "Critical Rule"
        ],
        "rows": [
          [
            "1. NEET Application & Exam Day",
            "Valid State/Govt Hospital >= 40% PwD / UDID card",
            "Upload to claim PwD status + 60-min extra time / scribe"
          ],
          [
            "2. Before MCC Choice Filling",
            "MANDATORY MCC-Designated Assessment Center Cert!",
            "Visit designated center physically; online MCC portal prints signed cert"
          ],
          [
            "3. NMC Medical Eligibility",
            "Meets NMC 21-disability functional criteria for MBBS",
            "Verify NMC functional eligibility (e.g. both hands intact/vision thresholds)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Counseling Document Checklist",
        "href": "/neet-counseling-document-checklist-category-wise"
      }
    },
    {
      "heading": "2. Verify NMC Functional Eligibility Criteria Early",
      "paragraphs": [
        "NMC specifies exact functional thresholds for each of the 21 benchmark disabilities (for instance, certain visual, hearing, locomotor, or specific learning disability percentages eligible for MBBS vs ineligible).",
        "Check the latest NMC Appendix in the NTA NEET UG 2027 Information Bulletin before registering."
      ],
      "formulaBox": {
        "label": "Designated Center Mandate",
        "formula": "District PwD Card (Exam Form) -> Re-Verified at MCC Designated Center (Admission)!",
        "example": "Keep 4–5 days buffer right after NEET results to travel to your nearest MCC-designated center."
      },
      "bullets": [
        {
          "lead": "Check Scribe Rules Early",
          "text": "Read NTA's exact Appendix for scribe qualification & compensatory time (20 mins/hour) before exam week."
        },
        {
          "lead": "Carry All Old Medical Records",
          "text": "Bring audiometry, ophthalmology, or orthopedic records to the MCC Assessment Board."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I use my district hospital PwD certificate for MCC NEET counseling?",
      "answer": "No—for MBBS seat allotment under the 5% PwD quota, you must obtain a freshly verified online PwD certificate from one of MCC's officially designated Disability Assessment Centers."
    },
    {
      "question": "How much reservation is given to PwD candidates in NEET UG?",
      "answer": "5% horizontal reservation is provided across each vertical category (UR, EWS, OBC-NCL, SC, and ST) for eligible candidates with >= 40% benchmark disability."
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
      "label": "NTA NEET-UG Official Portal (Bulletin & Admit Card)",
      "url": "https://neet.nta.nic.in/",
      "note": "Official NEET-UG information bulletin, application portal, and scorecards."
    },
    {
      "label": "National Medical Commission (NMC) Official Website",
      "url": "https://www.nmc.org.in/",
      "note": "Official NEET-UG syllabus notifications and medical college rules."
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
