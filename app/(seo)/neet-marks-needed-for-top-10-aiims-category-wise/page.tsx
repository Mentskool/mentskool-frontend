import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-marks-needed-for-top-10-aiims-category-wise",
  "breadcrumbLabel": "Marks Needed for Top 10 AIIMS",
  "examFocus": "NEET",
  "metaTitle": "NEET Marks Needed for Top 10 AIIMS (Category-Wise Ranks ",
  "metaDescription": "Realistic AIR rank & safe NEET UG score bands for AIIMS Delhi, Jodhpur, Bhubaneswar, Bhopal, Rishikesh, Patna, Raipur, Nagpur, Mangalagiri, and Kalyani.",
  "keywords": [
    "marks needed for top 10 AIIMS",
    "AIIMS category wise cutoff NEET",
    "AIIMS Delhi Jodhpur Bhopal safe score"
  ],
  "h1": "NEET Marks Needed for Top 10 AIIMS (Category-Wise Ranks & Safe Scores 2027)",
  "readTime": "3 min read",
  "quickSummary": "Because NEET question-paper difficulty shifts marks-vs-rank every year (such as 2024's inflation vs tougher 2025/2026 patterns), ALWAYS anchor your AIIMS goal on All-India Rank (AIR) first, then convert to safe mock scores.",
  "sections": [
    {
      "heading": "1. Top 10 AIIMS Closing AIR Ranks & Safe Score Bands",
      "paragraphs": [
        "AIIMS seats are 100% All-India Open via MCC—there is NO home-state quota in any AIIMS campus.",
        "Target the AIR closing rank column first; treat the marks column as a typical moderate-paper benchmark."
      ],
      "table": {
        "headers": [
          "AIIMS Campus",
          "UR Closing AIR (Approx)",
          "OBC / EWS AIR Band",
          "SC / ST AIR Band"
        ],
        "rows": [
          [
            "AIIMS New Delhi",
            "~AIR 45 – 55",
            "OBC ~200 | EWS ~215",
            "SC ~700 | ST ~1,700"
          ],
          [
            "AIIMS Jodhpur / Bhubaneswar",
            "~AIR 400 – 650",
            "OBC ~950 | EWS ~1,100",
            "SC ~5,500 | ST ~12,000"
          ],
          [
            "AIIMS Bhopal / Rishikesh",
            "~AIR 550 – 850",
            "OBC ~1,200 | EWS ~1,400",
            "SC ~6,500 | ST ~15,000"
          ],
          [
            "AIIMS Patna / Raipur / Nagpur",
            "~AIR 1,200 – 1,800",
            "OBC ~2,100 | EWS ~2,600",
            "SC ~11,000 | ST ~24,000"
          ],
          [
            "AIIMS Mangalagiri / Kalyani",
            "~AIR 1,800 – 2,600",
            "OBC ~2,900 | EWS ~3,500",
            "SC ~15,000 | ST ~32,000"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Marks to Rank Conversion Guide",
        "href": "/neet-marks-to-rank-conversion-formula-explained"
      }
    },
    {
      "heading": "2. Why Older AIIMS (2012 Batch) vs New AIIMS (2019–2020) Differ",
      "paragraphs": [
        "The 2012 AIIMS campuses (Jodhpur, Bhubaneswar, Bhopal, Rishikesh, Patna, Raipur) have mature 900+ bed hospitals, established alumni, and full research labs—making them rivals to top metro state GMCs.",
        "Newer AIIMS campuses (Nagpur, Mangalagiri, Kalyani, Gorakhpur, Bathinda) still offer central AIIMS infrastructure, zero rural bond, and tiny ~Rs 5,856 total 5-year tuition!"
      ],
      "formulaBox": {
        "label": "AIIMS Target Rule",
        "formula": "Rank Under AIR 2,500 (UR) / AIR 3,500 (OBC-EWS) -> Locks Top-10 AIIMS Seat!",
        "example": "Notice how all 10 top AIIMS close within top ~0.12% of all NEET test-takers."
      },
      "bullets": [
        {
          "lead": "Zero Rural Bond Advantage",
          "text": "Every AIIMS MBBS seat carries zero compulsory rural service bond."
        },
        {
          "lead": "INI-CET Roster Note",
          "text": "AIIMS MBBS graduates compete strongly for INI-CET PG seats (check institutional preference rules in latest prospectus)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What rank is needed for AIIMS Delhi in General category?",
      "answer": "AIIMS New Delhi typically closes around AIR 45 to 55 in the Open (General) category via MCC Round 1."
    },
    {
      "question": "Do AIIMS colleges have a state domicile quota?",
      "answer": "No—100% of seats across all AIIMS campuses are filled through All-India counseling conducted by MCC without state domicile quotas."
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
