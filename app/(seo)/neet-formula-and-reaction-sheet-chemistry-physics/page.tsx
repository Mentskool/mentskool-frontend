import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-formula-and-reaction-sheet-chemistry-physics",
  "breadcrumbLabel": "NEET Physics & Chem Formula Sheet",
  "examFocus": "NEET",
  "metaTitle": "NEET Formula & Reaction Sheet",
  "metaDescription": "Create a crisp, high-yield 25-page NEET Physics & Chemistry formula + named-reaction sheet for 20-minute daily revision before May.",
  "keywords": [
    "NEET formula sheet physics chemistry",
    "NEET chemistry reaction sheet",
    "short notes formula book NEET"
  ],
  "h1": "NEET Formula & Reaction Sheet: How to Build Your 25-Page Physics & Chem Bible",
  "readTime": "3 min read",
  "quickSummary": "When 28 Physics chapters and 20+ Chemistry chapters blur together in April, having a crisp 25-page personal Formula & Reaction Sheet lets you refresh EVERY equation, constant, and named reaction in under 45 minutes before every mock test.",
  "sections": [
    {
      "heading": "1. Exact Structure of a High-Yield 25-Page NEET Formula Bible",
      "paragraphs": [
        "Keep Biology inside your annotated NCERT book—use this slim 25-page sheet strictly for Physics formulas, Physical Chemistry equations, Inorganic exceptions, and Organic named reactions.",
        "Write on one side of clean A4 sheets (stapled or in a slim display folder) so you can scan two pages per morning."
      ],
      "table": {
        "headers": [
          "Section",
          "Pages Budget",
          "Must-Include High-Yield Items"
        ],
        "rows": [
          [
            "Physics Mechanics & Fluids",
            "5 pages",
            "Kinematics graphs, Rotational I table, Terminal velocity, Bernoulli, Capillary rise"
          ],
          [
            "Physics Electrodynamics & Optics",
            "6 pages",
            "Gauss/Capacitors, Drift/Wheatstone, Biot-Savart, Mirror/Lens signs, YDSE, Modern Phy 1240/lambda"
          ],
          [
            "Physical Chemistry",
            "4 pages",
            "Mole/Molarity, Thermo work signs, Nernst 0.0591/n, First-order ratios (t99.9%=10 t50%), Colligative i"
          ],
          [
            "Organic & Inorganic Chem",
            "10 pages",
            "All 35 NCERT named reactions, Distinction tests (Tollens/Lucas/Hinsberg), CFT/VSEPR/Oxoacids"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Ray Optics Shortcuts",
        "href": "/neet-physics-ray-optics-mirror-lens-formula-shortcuts"
      }
    },
    {
      "heading": "2. The 20-Minute Morning Scan Ritual",
      "paragraphs": [
        "Spend 20 minutes every morning at 7:30 AM scanning 5 pages of your Formula Bible—rotating through all 25 pages every 5 days! By May, you will have scanned every NEET Physics and Chemistry formula 20+ times.",
        "Add red stars next to any formula you blanked on in a Sunday mock."
      ],
      "formulaBox": {
        "label": "The 5-Day Rotation Rule",
        "formula": "25 Pages / 5 Pages Every Morning = Full Physics + Chemistry Formula Recall Every 5 Days!",
        "example": "Never skip constants (R = 0.0821 / 8.314, hc = 1240 eV-nm, 1 F = 96500 C) or unit traps."
      },
      "bullets": [
        {
          "lead": "Include Sign Conventions",
          "text": "Write Physics vs Chemistry Thermo work sign & Ray Optics Cartesian rule in red ink."
        },
        {
          "lead": "Update After Every Mock",
          "text": "Only add formulas that actually cost you mock marks—keep it lean."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many pages should a NEET Physics and Chemistry formula sheet be?",
      "answer": "Keep it compact at roughly 20 to 30 pages total across Physics and Chemistry so you can revise the entire sheet every 5 days in 20 minutes per morning."
    },
    {
      "question": "Should I include Biology in my formula sheet?",
      "answer": "Keep Biology annotations inside your NCERT textbooks; reserve your slim formula sheet for Physics equations, Physical Chemistry formulas, Inorganic exceptions, and Organic named reactions."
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
