import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-previous-year-cutoff-data-2018-to-2027",
  "breadcrumbLabel": "JEE Advanced Cutoff Trends 2018–2027",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Previous Year Cutoff Data (2018 to 2027)",
  "metaDescription": "Multi-year JEE Advanced CRL qualifying cutoffs (2018–2026) and why a 35% aggregate in a tough paper equals 50% in an easier paper.",
  "keywords": [
    "JEE Advanced previous year cutoff",
    "JEE Advanced aggregate subject cutoff",
    "IIT JEE cutoff marks 2018 to 2027"
  ],
  "h1": "JEE Advanced Previous Year Cutoff Data (2018 to 2027): Marks & Subject %",
  "readTime": "3 min read",
  "quickSummary": "JEE Advanced is famous for wildly swinging raw cutoffs—because IIT professors adjust paper difficulty without normalizing across shifts! In tough years like 2022, just ~15% aggregate qualified CRL, whereas in easier 2024 it crossed ~30%. Focus on percentage thresholds and AIR rank rather than raw marks.",
  "sections": [
    {
      "heading": "Historical JEE Advanced CRL Qualifying Cutoffs (Aggregate & Subject %)",
      "paragraphs": [
        "To enter the Common Rank List (CRL), you must clear BOTH the aggregate percentage AND the individual subject percentage in EACH of Physics, Chemistry, and Maths!"
      ],
      "table": {
        "caption": "JEE Advanced CRL Qualifying Cutoff Patterns (360-Mark Scale)",
        "headers": [
          "Year (Paper Difficulty)",
          "CRL Aggregate % (Marks)",
          "Min Per-Subject %",
          "Key Takeaway"
        ],
        "rows": [
          [
            "2019 – 2020 (Tough-Mod)",
            "~17.5% – 25% (~63–90/360)",
            "5% – 7%",
            "Low raw scores still yielded strong Top-5k IIT ranks!"
          ],
          [
            "2022 (Very Tough)",
            "~15.28% (55 / 360)",
            "4.17% (5 / 120)",
            "Never panic if Paper 1 feels brutal—everyone struggles equally"
          ],
          [
            "2023 (Moderate)",
            "~23.89% (86 / 360)",
            "6.83% (8 / 120)",
            "Consistent balanced PCM clears subject floors easily"
          ],
          [
            "2024 – 2025 (Mod-Scoring)",
            "~20.5% – 30.3% (~74–109/360)",
            "5.8% – 8.3%",
            "Higher scoring years raise both qualifying & Top-5k marks"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Paper Pattern & Marking Scheme",
        "href": "/jee-advanced-paper-pattern-marking-scheme-2027"
      }
    },
    {
      "heading": "Qualifying CRL Cutoff vs Getting an Actual IIT Seat",
      "paragraphs": [
        "Clearing the ~20–30% CRL qualifying cutoff only places you on the rank list (~25,000–45,000 CRL); to actually secure an IIT B.Tech seat in General category, aim for ~32–42% aggregate (typically Top 15,000–17,000 CRL)."
      ],
      "formulaBox": {
        "label": "Paper-Difficulty Composure Rule",
        "formula": "If JEE Advanced Feels Brutal -> Don't Panic & Guess! Lock 35% Clean Accuracy for Top-6k AIR",
        "example": "In 2022, scoring just 40% (144/360) earned a phenomenal Top-3,500 IIT rank."
      },
      "bullets": [
        {
          "lead": "Protect Subject Floors",
          "text": "Never score 0–5 marks in any one subject—even 120 in Physics+Chem fails CRL if Maths drops below subject cutoff."
        },
        {
          "lead": "Check Official IIT Reports",
          "text": "Review official JEE Advanced organizing-institute reports on jeeadv.ac.in."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What happens if I score 140/360 in JEE Advanced but only 4 marks in Maths?",
      "answer": "You will NOT be included in the Common Rank List (CRL) if your Maths score falls below the mandatory minimum individual subject cutoff, regardless of your high total score."
    },
    {
      "question": "Why does JEE Advanced cutoff change so much every year?",
      "answer": "Because JEE Advanced does not fix paper difficulty—in tougher years raw percentage cutoffs drop sharply to keep the CRL pool proportional to IIT seats."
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
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
    },
    {
      "label": "JoSAA Official Counseling & Cutoff Ranks",
      "url": "https://josaa.nic.in/",
      "note": "Official opening and closing ranks for IITs, NITs, IIITs, and GFTIs."
    },
    {
      "label": "CSAB Special Round Portal",
      "url": "https://csab.nic.in/",
      "note": "Special round schedules and seat vacancy data."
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
