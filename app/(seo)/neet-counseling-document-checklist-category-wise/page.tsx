import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-counseling-document-checklist-category-wise",
  "breadcrumbLabel": "NEET Counseling Documents",
  "examFocus": "NEET",
  "metaTitle": "NEET Counseling Document Checklist 2027 (Category-Wise ",
  "metaDescription": "Complete category-wise document checklist for MCC AIQ and State NEET MBBS/BDS counseling: scorecard, allotment letter, caste/EWS dates, and gap certificate.",
  "keywords": [
    "NEET counseling document checklist",
    "documents required for MBBS admission",
    "NEET dropper gap certificate"
  ],
  "h1": "NEET Counseling Document Checklist 2027 (Category-Wise & Original Rules)",
  "readTime": "3 min read",
  "quickSummary": "Once MCC or your state allots an MBBS seat, you typically get only 4 to 6 days to physically report to the medical college with ALL original certificates. Missing a single gap affidavit, migration certificate, or fresh OBC-NCL/EWS certificate can block admission on the spot.",
  "sections": [
    {
      "heading": "1. Universal + Category-Specific NEET Admission Documents",
      "paragraphs": [
        "Keep one neat transparent zipper folder with ALL originals PLUS 3 sets of self-attested photocopies and 10 identical passport photos.",
        "Droppers: don't forget your notarized Gap Certificate (Rs 50–100 stamp paper) explaining your drop year!"
      ],
      "table": {
        "headers": [
          "Document",
          "Who Needs It",
          "Important Verification Rule"
        ],
        "rows": [
          [
            "NEET Admit Card + Rank/Scorecard",
            "All Candidates",
            "Original NTA downloads"
          ],
          [
            "MCC / State Allotment Letter",
            "All Candidates",
            "Downloaded after round result"
          ],
          [
            "Class 10 & 12 Marksheets + Passing Certs",
            "All Candidates",
            "Plus Transfer (TC) & Migration Certificate"
          ],
          [
            "Character & Gap Affidavit",
            "All / Droppers",
            "School character cert + notarized Gap affidavit for repeaters"
          ],
          [
            "OBC-NCL / GEN-EWS Certificate",
            "OBC-NCL / EWS only",
            "Issued on/after April 1 in Central Govt format for AIQ"
          ],
          [
            "SC / ST / PwD + Domicile",
            "Reserved / State Quota",
            "MCC-designated medical board cert required for PwD!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Security Deposit & Refund Rules",
        "href": "/neet-counseling-security-deposit-fee-refund-rules"
      }
    },
    {
      "heading": "2. Crucial Rule for PwD & State Domicile Candidates",
      "paragraphs": [
        "For MCC AIQ PwD seats, a normal district hospital certificate is NOT accepted—you MUST get your disability certificate verified at one of MCC's officially designated Disability Assessment Centers before choice locking.",
        "Also keep 2–3 Demand Draft / UPI / RTGS readiness for college tuition + hostel fee at reporting."
      ],
      "formulaBox": {
        "label": "Pre-Reporting Folder Rule",
        "formula": "Originals + 3 Photocopy Sets + 10 Photos + Gap Affidavit + Bond Paper = Smooth Reporting",
        "example": "Checking every document in June prevents frantic courthouse runs during a 4-day reporting window."
      },
      "bullets": [
        {
          "lead": "Match Spelling Across All Docs",
          "text": "Fix minor mother/father/student name mismatches via notarized affidavit early."
        },
        {
          "lead": "Keep Scanned PDFs on Cloud",
          "text": "Store < 200 KB PDFs of every document on Google Drive for state online uploads."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Do NEET droppers need a gap certificate for MBBS admission?",
      "answer": "Yes—almost all medical colleges require a simple notarized Gap Certificate on stamp paper confirming you were preparing for NEET and not enrolled elsewhere (or TC if you left another college)."
    },
    {
      "question": "Can I use a normal district PwD certificate for MCC NEET counseling?",
      "answer": "No—MCC strictly requires an online-generated PwD certificate issued by one of its officially designated medical assessment centers."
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
