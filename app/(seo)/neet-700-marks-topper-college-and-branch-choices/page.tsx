import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-700-marks-topper-college-and-branch-choices",
  "breadcrumbLabel": "700+ Marks NEET Topper Choices",
  "examFocus": "NEET",
  "metaTitle": "700+ Marks in NEET 2027",
  "metaDescription": "What Top-100 AIR 700+ NEET scorers choose during MCC counseling: AIIMS Delhi vs MAMC vs VMMC vs AIIMS Jodhpur, PG quotas, and USMLE/research.",
  "keywords": [
    "700 marks in NEET college options",
    "AIIMS Delhi vs MAMC choice filling",
    "NEET 700+ topper college preference"
  ],
  "h1": "700+ Marks in NEET 2027: AIIMS Delhi, MAMC, VMMC & Topper Preferences",
  "readTime": "3 min read",
  "quickSummary": "Crossing 700 out of 720 puts you among India's top ~50 to 500 medical rankers—unlocking AIIMS New Delhi, Maulana Azad Medical College (MAMC), VMMC Safdarjung, JIPMER Puducherry, IMS BHU, and AIIMS Jodhpur. Even at AIR 60, choosing between AIIMS Delhi and MAMC involves a surprisingly important PG-quota trade-off.",
  "sections": [
    {
      "heading": "1. Topper Choice Order: AIIMS Delhi vs MAMC vs VMMC vs JIPMER",
      "paragraphs": [
        "AIIMS New Delhi remains #1 universally for research funding, global USMLE alumni network, tiny fees, and zero bond—yet right below AIR 50, toppers weigh MAMC/VMMC (50% DU/IPU internal PG quota!) against AIIMS Jodhpur/Bhubaneswar (INI-CET + central AIIMS brand).",
        "Here is how Top-200 rankers evaluate India's top five medical campuses."
      ],
      "table": {
        "headers": [
          "Campus",
          "Typical Closing AIR (UR)",
          "Biggest Topper Advantage"
        ],
        "rows": [
          [
            "AIIMS New Delhi",
            "~AIR 45 – 55",
            "India's #1 medical institution, unmatched research, peer group & global alumni"
          ],
          [
            "VMMC & Safdarjung / MAMC (Delhi)",
            "~AIR 85 – 145 (AIQ)",
            "50% Delhi Univ / IPU Internal PG reservation + huge Delhi hospital load"
          ],
          [
            "JIPMER Puducherry / IMS BHU",
            "~AIR 250 – 950",
            "50% institutional PG preference (BHU/JIPMER check) + serene campuses"
          ],
          [
            "AIIMS Jodhpur / Bhubaneswar",
            "~AIR 400 – 650",
            "Top-ranked 2012 AIIMS campuses with modern hostels & zero bond"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 700+ Marks 12-Month Plan",
        "href": "/neet-700-marks-strategy-from-scratch-12-months-plan"
      }
    },
    {
      "heading": "2. Why Some AIR 60–90 Rankers Pick MAMC / VMMC Over AIIMS Jodhpur",
      "paragraphs": [
        "In NEET PG, Delhi University (MAMC/UCMS/LHMC) and IPU (VMMC) reserve 50% of MD/MS seats purely for their own MBBS graduates—making top Radiology, Dermatology, and Medicine PG seats vastly easier to secure 5.5 years later!",
        "Meanwhile, AIIMS graduates enjoy zero rural bond and premier INI-CET clinical exposure."
      ],
      "formulaBox": {
        "label": "Top-100 Decision Lens",
        "formula": "Want Research / USMLE / Pure AIIMS? -> AIIMS Delhi/Jodhpur | Want 50% Delhi PG Cushion? -> MAMC/VMMC",
        "example": "Either path places you in the absolute top 0.01% of Indian medical education."
      },
      "bullets": [
        {
          "lead": "Check Latest INI-CET Roster Rules",
          "text": "Verify current AIIMS institutional preference policies in the latest INI-CET prospectus."
        },
        {
          "lead": "Enjoy Zero-Stress Counseling",
          "text": "At 700+, your biggest task is relaxing after an extraordinary academic achievement!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does 700 marks guarantee AIIMS Delhi in General category?",
      "answer": "In standard or tough papers, 700+ easily secures AIIMS Delhi (AIR < 55); only in rare extreme-inflation years (like 2024) did AIIMS Delhi require 715–720, whereas in tougher papers 680+ can enter Top-50."
    },
    {
      "question": "Why do toppers compare MAMC/VMMC with AIIMS Jodhpur?",
      "answer": "Because MAMC (DU) and VMMC (IPU) offer a massive 50% internal institutional quota for NEET PG seats in Delhi, whereas AIIMS Jodhpur offers central AIIMS autonomy and zero bond."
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
