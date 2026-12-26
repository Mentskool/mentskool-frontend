import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mbbs-hostel-mess-monthly-expenses-realistic-breakdown",
  "breadcrumbLabel": "MBBS Hostel & Monthly Expenses",
  "examFocus": "NEET",
  "metaTitle": "MBBS Hostel, Mess & Monthly Expenses",
  "metaDescription": "How much does living in a medical college actually cost per month? Honest breakdown of hostel rent, mess food, dissection kits, stethoscopes, and books.",
  "keywords": [
    "MBBS hostel mess monthly expenses",
    "cost of MBBS books instruments",
    "medical college monthly budget India"
  ],
  "h1": "MBBS Hostel, Mess & Monthly Expenses: Realistic Breakdown (Govt vs Pvt)",
  "readTime": "3 min read",
  "quickSummary": "Even in a government medical college with Rs 20,000 tuition, families still need a realistic budget for hostel, mess bills, Rs 10,000 worth of 1st-year Anatomy/Physiology textbooks, white coats, and stethoscopes. Here is what medical students actually spend each month.",
  "sections": [
    {
      "heading": "1. Monthly & Year-1 Setup Expenses in Medical College",
      "paragraphs": [
        "In government GMCs and AIIMS, hostel rent is tiny (Rs 1,500–8,000/year), leaving mess bills (~Rs 3,500–5,000/month) as your main recurring expense.",
        "In private/deemed colleges, mandatory AC/non-AC hostel + mess packages often run Rs 1.5L–3L per year."
      ],
      "table": {
        "headers": [
          "Expense Item",
          "Govt GMC / AIIMS",
          "Private / Deemed Medical College"
        ],
        "rows": [
          [
            "Hostel Seat Rent",
            "Rs 1,500 – Rs 10,000 / year",
            "Rs 90,000 – Rs 2,20,000 / year (often mandatory)"
          ],
          [
            "Mess Food (3 meals)",
            "Rs 3,500 – Rs 5,000 / month",
            "Rs 4,500 – Rs 7,000 / month"
          ],
          [
            "1st-Yr Books & Instruments",
            "Rs 8,000 – Rs 14,000 (one-time)",
            "Rs 8,000 – Rs 14,000 (buy 2nd-hand from seniors!)"
          ],
          [
            "Personal / Snacks / Travel",
            "Rs 2,500 – Rs 4,500 / month",
            "Rs 4,000 – Rs 7,000 / month"
          ]
        ]
      },
      "mustRead": {
        "label": "MBBS First Year Subjects & Survival Guide",
        "href": "/mbbs-first-year-subjects-and-what-to-expect"
      }
    },
    {
      "heading": "2. How MBBS Seniors Save Rs 15,000+ on Books & Equipment",
      "paragraphs": [
        "Don't buy brand-new Rs 5,000 B.D. Chaurasia or Guyton sets before Orientation Week! Every medical hostel has 2nd-year seniors selling gently used Anatomy/Physiology books and bone sets at 50–60% off—plus library copies and iPad/tablet PDFs.",
        "During your 1-year compulsory internship (Year 5.5), you actually earn a monthly stipend (Rs 12,000–30,000+/month depending on state/central AIIMS)!"
      ],
      "formulaBox": {
        "label": "Govt GMC Monthly Pocket Budget",
        "formula": "Mess (~Rs 4,000) + Personal (~Rs 3,000) = ~Rs 7,000/Month Total Living Cost",
        "example": "After Year-1 books & stethoscope (~Rs 12k), recurring costs in GMCs stay remarkably affordable."
      },
      "bullets": [
        {
          "lead": "Wait for Senior Book Sales",
          "text": "Ask 2nd-year MBBS seniors during orientation before ordering Anatomy atlases or dissection kits."
        },
        {
          "lead": "Budget Stethoscope Works Fine",
          "text": "A reliable Rs 1,200–2,000 stethoscope (Microtone/Elko) is plenty for MBBS—save Littmann for internship/PG."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much does an MBBS student spend per month in a government medical college?",
      "answer": "Typically Rs 6,500 to Rs 9,500 per month covering mess food (~Rs 3,500–5,000), toiletries, tea/snacks, and local commute, since govt hostel rent is minimal."
    },
    {
      "question": "How expensive are 1st-year MBBS books?",
      "answer": "Buying new standard textbooks costs Rs 10,000–15,000, though most students cut this in half by buying senior-used copies or using college library editions."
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
