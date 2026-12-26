import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-aiq-choice-filling-strategy-top-50-colleges",
  "breadcrumbLabel": "NEET AIQ Choice Filling Strategy",
  "examFocus": "NEET",
  "metaTitle": "NEET AIQ Choice Filling Strategy",
  "metaDescription": "Optimize your MCC AIQ choice list: ordering AIIMS, Delhi/Mumbai/State GMCs, checking PG internal quotas, bond penalties, and hospital patient load.",
  "keywords": [
    "NEET AIQ choice filling strategy",
    "top medical colleges choice filling MCC",
    "how to fill choices in NEET counseling"
  ],
  "h1": "NEET AIQ Choice Filling Strategy: How to Rank Top 50+ Medical Colleges",
  "readTime": "3 min read",
  "quickSummary": "Just like JoSAA, MCC allocates your HIGHEST-numbered preference where your AIR clears the cutoff. Don't copy a random Telegram PDF list blindly—rank colleges by PG internal reservation, state service bond, language comfort, and clinical load.",
  "sections": [
    {
      "heading": "1. Four Smart Filters for Ordering Your AIQ MBBS Preference List",
      "paragraphs": [
        "Two colleges with similar cutoffs can differ wildly in hidden 5-year value: Delhi DU/IPU colleges give massive 50% internal PG quota, while some state GMCs carry Rs 10–40 lakh rural service bonds!",
        "Always place dream top AIIMS/Delhi colleges at #1–#15 even if your rank is 4,000 or 12,000—zero penalty!"
      ],
      "table": {
        "headers": [
          "College Tier / Factor",
          "What to Check Before Placing Higher",
          "Example Consideration"
        ],
        "rows": [
          [
            "1. AIIMS vs State Top GMC",
            "Zero bond + central tag vs older state hospital + PG quota",
            "AIIMS Delhi/Jodhpur/Bhopal vs MAMC/VMMC/KEM"
          ],
          [
            "2. Internal PG Reservation",
            "50% institutional/state PG quota after MBBS",
            "DU (MAMC/UCMS/LHMC), IPU (VMMC), BHU, AMU, state GMCs"
          ],
          [
            "3. Compulsory Rural Bond",
            "1–5 years bond or Rs 5L–40L buyout penalty",
            "Check state-wise bond rules before ranking out-of-state GMCs"
          ],
          [
            "4. Patient Load & Academics",
            "OPD volume + hostel + ragging-free culture",
            "Older established GMCs vs brand-new peripheral colleges"
          ]
        ]
      },
      "mustRead": {
        "label": "MCC AIQ Round-Wise Process 2027",
        "href": "/mcc-neet-counseling-aiq-round-wise-process-2027"
      }
    },
    {
      "heading": "2. How Many Choices Should You Fill in MCC Round 1?",
      "paragraphs": [
        "Fill EVERY AIIMS and GMC you would genuinely pack your bags to attend—often 80 to 200+ choices—ordered strictly from most desired to acceptable safety.",
        "NEVER add a faraway peripheral college or expensive Deemed University just to 'fill space' if you'd refuse to join it in Round 2/3."
      ],
      "formulaBox": {
        "label": "PG Quota + Bond Check",
        "formula": "Check: [Tuition Fee] + [Rural Bond Years] + [State PG Quota %] Before Locking Order",
        "example": "A slightly lower-ranked Delhi/Central college with zero bond and 50% PG quota often beats a heavy-bond state college."
      },
      "bullets": [
        {
          "lead": "Verify Fee Before Deemed Tick",
          "text": "Only tick Deemed Universities if your family budget comfortably covers Rs 80L–1.2Cr total MBBS fee."
        },
        {
          "lead": "Save Printable Choice PDF",
          "text": "Download and save your locked choice PDF before every round deadline."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does filling AIIMS Delhi at #1 hurt my chances for other GMCs if my rank is 8,000?",
      "answer": "No—MCC scans your list from #1 downward and simply allots the highest available choice your rank qualifies for."
    },
    {
      "question": "Why do toppers check state PG quota during MBBS choice filling?",
      "answer": "Because 50% of state/institutional MD/MS seats are reserved for graduates from that state or university, giving a huge NEET PG advantage later."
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
