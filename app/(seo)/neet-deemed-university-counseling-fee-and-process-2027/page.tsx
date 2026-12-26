import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-deemed-university-counseling-fee-and-process-2027",
  "breadcrumbLabel": "Deemed University NEET Counseling 2027",
  "examFocus": "NEET",
  "metaTitle": "NEET Deemed University Counseling 2027",
  "metaDescription": "Complete MCC Deemed University MBBS counseling guide 2027: Kasturba (KMC), Symbiosis, Hamdard, JSS fees, Rs 2,00,000 security deposit, and NRI quota.",
  "keywords": [
    "NEET deemed university counseling 2027",
    "deemed medical college fee India",
    "MCC deemed university Rs 2 lakh deposit"
  ],
  "h1": "NEET Deemed University Counseling 2027: Fee Structure, Rs 2L Deposit & Process",
  "readTime": "3 min read",
  "quickSummary": "Deemed Medical Universities (such as KMC Manipal/Mangalore, JSS Mysuru, Symbiosis Pune, Hamdard Delhi, and Sri Ramachandra) are counseled centrally by MCC at mcc.nic.in with ZERO domicile restriction—any state's student can apply.",
  "sections": [
    {
      "heading": "1. Deemed University Fees, Deposit & Key MCC Rules",
      "paragraphs": [
        "Unlike the Rs 10,000 AIQ government security deposit, ticking 'Deemed Universities' in MCC requires a Rs 2,00,000 refundable security deposit plus Rs 5,000 non-refundable registration.",
        "Annual tuition across top Deemed colleges ranges from ~Rs 14.4 lakh/year (Hamdard/Symbiosis/KS Hegde) up to Rs 22–28 lakh/year (DY Patil, SRMC, Bharati Vidyapeeth)."
      ],
      "table": {
        "headers": [
          "College Tier / Example",
          "Approx Annual Tuition",
          "5.5-Yr Total Budget (w/ Hostel)",
          "Key Advantage"
        ],
        "rows": [
          [
            "KMC Manipal / Mangalore",
            "~Rs 17.7L / yr",
            "~Rs 90L – 98L",
            "Top USMLE/PG pedigree & clinical exposure"
          ],
          [
            "Symbiosis (Pune) / Hamdard (Delhi)",
            "~Rs 10L – 16L / yr",
            "~Rs 60L – 82L",
            "Lower deemed fee; strong metro patient load"
          ],
          [
            "JSS Mysuru / KS Hegde",
            "~Rs 17.5L – 19.5L / yr",
            "~Rs 92L – 1.05 Cr",
            "Clean South Indian teaching hospitals"
          ],
          [
            "NRI Quota (15% Deemed)",
            "$35,000 – $55,000 / yr",
            "Rs 1.6 Cr – 2.5 Cr+",
            "Requires valid sponsor/NRI relationship docs"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Security Deposit & Refund Rules",
        "href": "/neet-counseling-security-deposit-fee-refund-rules"
      }
    },
    {
      "heading": "2. How to Avoid Losing Your Rs 2,00,000 Security Deposit",
      "paragraphs": [
        "In MCC Round 1, you get a Free Exit—if you don't join, your Rs 2L stays safe. From Round 2 onward, NOT joining an allotted Deemed seat forfeits ALL Rs 2,00,000 immediately!",
        "Never add expensive Rs 25L/yr Deemed campuses to your Round 2/3 list unless your family is genuinely ready to pay."
      ],
      "formulaBox": {
        "label": "Deemed Budget Safety Check",
        "formula": "Total 4.5-Year Tuition + Hostel + 10% Misc <= Confirmed Family Budget BEFORE Round 2 Lock",
        "example": "Remember most deemed universities charge 4.5 years of tuition (verify exact installment schedule before joining)."
      },
      "bullets": [
        {
          "lead": "Pay From Own Bank Account",
          "text": "Always pay the Rs 2,00,000 deposit from a parent/student account, never a third-party cyber cafe."
        },
        {
          "lead": "Compare Against Open-State Pvt",
          "text": "Karnataka/UP/Kerala state-quota private MBBS seats (~Rs 11–14L/yr) are often much cheaper than Deemed."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is there any state domicile requirement for Deemed Medical Universities?",
      "answer": "No—100% of Management/Paid seats in Deemed Universities under MCC are open to NEET-qualified candidates from every Indian state."
    },
    {
      "question": "When is the Rs 2,00,000 MCC Deemed deposit forfeited?",
      "answer": "If you are allotted a seat in MCC Round 2 or Round 3 and fail to join within the reporting deadline, the Rs 2,00,000 deposit is forfeited."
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
