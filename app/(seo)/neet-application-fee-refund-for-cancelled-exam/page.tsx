import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-application-fee-refund-for-cancelled-exam",
  "breadcrumbLabel": "NEET Fee Refund Rules",
  "examFocus": "NEET",
  "metaTitle": "NEET Application Fee Refund Rules",
  "metaDescription": "What happens if your NEET application fee gets deducted twice, fails mid-transaction, or you decide not to sit for the exam? Exact NTA refund rules.",
  "keywords": [
    "NEET application fee refund",
    "NEET double payment refund process",
    "NEET fee cancellation policy"
  ],
  "h1": "NEET Application Fee Refund Rules: Duplicate Payment & Cancellation Scenarios",
  "readTime": "3 min read",
  "quickSummary": "Seeing Rs 1,700 deducted from your bank account while the NEET portal still says 'Fee Pending' happens frequently during high-traffic registration days. Know when banks auto-refund duplicate payments versus when NTA's fee is strictly non-refundable.",
  "sections": [
    {
      "heading": "1. NEET Fee Scenarios: Refundable vs Non-Refundable",
      "paragraphs": [
        "First, never panic and pay a third time immediately! Wait 24 hours and check 'Payment Status' or bank statement.",
        "Once a single NEET application fee succeeds, NTA strictly marks it NON-REFUNDABLE even if you decide not to appear on exam day."
      ],
      "table": {
        "headers": [
          "Scenario",
          "Refund Eligible?",
          "What Happens Next"
        ],
        "rows": [
          [
            "Deducted twice (Duplicate Payment)",
            "YES (Extra amount auto-refunded)",
            "Gateway/bank refunds extra transaction in 5–10 working days"
          ],
          [
            "Deducted once, portal still says 'Pending'",
            "Wait 24 hrs -> Sync or Auto-refund",
            "If still pending after 24 hrs, pay again & email bank/NTA txn ID"
          ],
          [
            "Decided not to write NEET / Cancelled plan",
            "NO (Strictly Non-Refundable)",
            "NTA never refunds fees for voluntary withdrawal/absence"
          ],
          [
            "Form rejected / incomplete",
            "NO",
            "Ensure Confirmation Page generates before deadline!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Registration Mistakes & Correction",
        "href": "/neet-registration-common-mistakes-and-correction"
      }
    },
    {
      "heading": "2. How to Recover Stuck Duplicate NEET Fee Quickly",
      "paragraphs": [
        "If an un-synced duplicate payment isn't reversed within 10 working days, email NTA's payment helpdesk with BOTH Transaction Reference Numbers, Bank UTR, Application Number, and a bank statement screenshot.",
        "Always pay via Netbanking, UPI, or Debit Card from your own bank account—never cash at an unknown agent!"
      ],
      "formulaBox": {
        "label": "Payment Sync Check",
        "formula": "Wait 24 Hrs for Bank-Portal Reconciliation -> Save Every UTR / Payment Receipt Screenshot",
        "example": "Remember: your NEET form is ONLY complete when the 'Confirmation Page' PDF downloads cleanly."
      },
      "bullets": [
        {
          "lead": "Pay 48+ Hrs Before Deadline",
          "text": "Bank gateway timeouts spike in the final 6 hours of registration."
        },
        {
          "lead": "Download Confirmation Page",
          "text": "Money deducted without Confirmation Page means your form is still incomplete!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does NTA refund the NEET application fee if I don't appear for the exam?",
      "answer": "No—NEET UG application fees are strictly non-refundable once submitted, even if you stay absent on exam day."
    },
    {
      "question": "What should I do if my NEET fee was deducted twice from my bank account?",
      "answer": "Duplicate failed/extra transactions are automatically reversed to your source bank account within 5 to 10 working days; if delayed, raise a dispute with your bank and email NTA with the Transaction IDs."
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
