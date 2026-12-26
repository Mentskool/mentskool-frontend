import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "iit-hostel-mess-fee-and-monthly-expenses-breakdown",
  "breadcrumbLabel": "IIT Hostel & Monthly Expenses",
  "examFocus": "JEE",
  "metaTitle": "IIT Hostel, Mess Fee & Realistic Monthly Expenses Breakdown",
  "metaDescription": "How much does living inside an IIT campus actually cost per month? Complete breakdown of hostel rent, mess bills, laundry, canteen, and pocket money.",
  "keywords": [
    "IIT hostel mess fee",
    "monthly expenses at IIT",
    "IIT campus living cost"
  ],
  "h1": "IIT Hostel, Mess Fee & Realistic Monthly Expenses Breakdown (2027)",
  "readTime": "3 min read",
  "quickSummary": "Because IIT campuses are residential towns with subsidized mess halls and shared hostels, your day-to-day living cost inside an IIT is surprisingly low—often cheaper than living in a metro PG! Here is a realistic semester and monthly expense breakdown.",
  "sections": [
    {
      "heading": "Semester Hostel/Mess Bills + Monthly Personal Spend Breakdown",
      "paragraphs": [
        "Exact hostel and mess fees vary slightly between old metro IITs (Bombay/Delhi/Madras) and 2nd/3rd-gen IITs, yet the monthly pocket-money range stays remarkably consistent."
      ],
      "table": {
        "caption": "Realistic IIT Campus Living Cost (2027)",
        "headers": [
          "Expense Head",
          "Typical Cost",
          "Notes"
        ],
        "rows": [
          [
            "Hostel Seat Rent + Gymkhana",
            "Rs 12,000 – 22,000 / semester",
            "Includes Wi-Fi, water, electricity, sports facilities"
          ],
          [
            "Mess Advance (3 meals + snacks)",
            "Rs 18,000 – 25,000 / semester (~Rs 4,200/mo)",
            "Subsidized student-run / tendered campus messes"
          ],
          [
            "Night Canteen / Tea / Snacks",
            "Rs 1,200 – 2,500 / month",
            "Late-night parathas, Maggi & coffee with wingmates"
          ],
          [
            "Laundry, Toiletries, Books, Outings",
            "Rs 1,500 – 3,000 / month",
            "Books mostly free via campus library & PDFs!"
          ]
        ]
      },
      "mustRead": {
        "label": "First Year at IIT: What to Expect",
        "href": "/first-year-at-iit-what-to-expect-and-how-to-prepare"
      }
    },
    {
      "heading": "Total Monthly Pocket Money Needed at an IIT",
      "paragraphs": [
        "Once semester hostel & mess bills are paid, most IIT students live very comfortably on Rs 3,000 to Rs 5,500 per month in personal pocket money! By Year 2–3, many earn their own pocket money via summer internships, TAships, or online mentoring on Mentskool."
      ],
      "formulaBox": {
        "label": "Realistic Monthly Budget",
        "formula": "Mess (~Rs 4.2k Paid in Sem Bill) + Rs 3.5k–5k Pocket Money = Comfortable IIT Life",
        "example": "One-time Year-1 setup costs: mattress/cycle/bucket (~Rs 5,000) + a reliable Rs 45k–75k laptop."
      },
      "bullets": [
        {
          "lead": "Buy a Second-Hand Cycle on Campus",
          "text": "Graduating seniors sell campus bicycles and coolers cheaply every August—don't buy brand new!"
        },
        {
          "lead": "Use Campus Library Before Buying Books",
          "text": "IIT libraries stock 20+ copies of every semester textbook for free borrowing."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How much pocket money does an IIT student need per month?",
      "answer": "Since hostel and mess fees are paid semester-wise, Rs 3,000 to Rs 5,500 per month is enough for snacks, toiletries, laundry, and occasional city outings."
    },
    {
      "question": "Are IIT hostels single-room or shared in 1st year?",
      "answer": "In most IITs, 1st-year students stay in double- or triple-sharing hostel rooms before moving to single rooms in 2nd or 3rd year."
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
