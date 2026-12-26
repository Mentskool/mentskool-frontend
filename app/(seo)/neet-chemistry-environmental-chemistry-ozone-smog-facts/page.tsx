import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-environmental-chemistry-ozone-smog-facts",
  "breadcrumbLabel": "Environmental Chemistry Notes",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Environmental Chemistry",
  "metaDescription": "Check NMC NEET 2027 syllabus status for Environmental Chemistry alongside high-yield NCERT facts on ozone depletion, photochemical smog, BOD, and acid rain.",
  "keywords": [
    "NEET environmental chemistry",
    "photochemical smog vs classical smog",
    "NMC NEET syllabus environmental chemistry"
  ],
  "h1": "NEET Chemistry Environmental Chemistry: Ozone, Smog & 2027 Syllabus Status",
  "readTime": "3 min read",
  "quickSummary": "Important update: Environmental Chemistry was dropped in the revised NMC/NTA NEET UG syllabus, so check the latest NTA brochure first. If you still review it for state exams or bonus awareness, here are the exact NCERT facts.",
  "sections": [
    {
      "heading": "1. Smog Types, Pollutants & Water Quality Benchmarks",
      "paragraphs": [
        "Before spending hours memorizing Environmental Chemistry, confirm the active NMC NEET UG 2027 syllabus—this chapter was removed in the rationalized NCERT/NMC update.",
        "However, concepts like Biological Oxygen Demand (BOD) and Greenhouse Gases still overlap with Ecology in Class 12 Biology, making a 10-minute summary worthwhile."
      ],
      "table": {
        "headers": [
          "Concept",
          "Key NCERT Value / Composition",
          "Exam Relevance"
        ],
        "rows": [
          [
            "Classical Smog (London)",
            "Smoke + Fog + SO2 (Reducing, cool humid)",
            "Was deleted in rationalized Chemistry"
          ],
          [
            "Photochemical Smog (LA)",
            "O3 + PAN + Acrolein + NO2 (Oxidising, sunny)",
            "Warm dry climate"
          ],
          [
            "Clean Water BOD",
            "< 5 ppm (Clean) | >= 17 ppm (Highly polluted)",
            "Also tested in NEET Biology Ecology"
          ],
          [
            "Drinking Water Limits",
            "F- = 1 ppm, NO3- <= 50 ppm, Pb <= 50 ppb",
            "High nitrate causes methemoglobinemia"
          ],
          [
            "Ozone Depletion",
            "CFCs release Cl* radical -> breaks O3 to O2",
            "Also covered in Biology Organisms/Env"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET 650+ Marks Strategy",
        "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
      }
    },
    {
      "heading": "2. Smart Prioritization for NEET 2027",
      "paragraphs": [
        "Do not spend full study days on deleted Chemistry chapters until you have mastered Electrochemistry, Solutions, and Organic name reactions.",
        "Keep the 5 water-quality ppm limits and Ozone/Greenhouse facts in mind because Ecology (Biology) shares those exact themes."
      ],
      "formulaBox": {
        "label": "Greenhouse & Acid Rain Benchmarks",
        "formula": "Normal Rain pH = 5.6  |  Acid Rain pH < 5.6 (H2SO4 + HNO3)",
        "example": "Normal rainwater is slightly acidic (pH 5.6) due to dissolved CO2 forming weak carbonic acid."
      },
      "bullets": [
        {
          "lead": "BOD Overlap",
          "text": "Higher BOD means more organic sewage waste and lower dissolved oxygen—tested directly in Class 12 Biology."
        },
        {
          "lead": "PAN Full Form",
          "text": "Peroxyacetyl nitrate (PAN) is a primary eye-irritant component of photochemical smog."
        },
        {
          "lead": "Syllabus Discipline",
          "text": "Verify the official NTA NEET 2027 Information Bulletin before revising deleted Chemistry chapters."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Environmental Chemistry in the NEET 2027 syllabus?",
      "answer": "Environmental Chemistry was removed from the rationalized NMC NEET Chemistry syllabus, though BOD and ozone concepts still appear in Class 12 Biology Ecology."
    },
    {
      "question": "What is the pH threshold for acid rain?",
      "answer": "Rainwater with pH below 5.6 is classified as acid rain."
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
