import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "anki-flashcards-for-jee-chemistry-and-physics-formulas",
  "breadcrumbLabel": "Anki Flashcards for JEE Formulas",
  "examFocus": "JEE",
  "metaTitle": "Anki Flashcards for JEE Chemistry & Physics Formulas (15-Min",
  "metaDescription": "Use Anki spaced repetition cleanly for JEE Main & Advanced: Inorganic trends, Organic reagents, Physics edge-case formulas, and zero card overload.",
  "keywords": [
    "Anki flashcards for JEE",
    "Anki chemistry physics formulas JEE",
    "spaced repetition JEE preparation"
  ],
  "h1": "Anki Flashcards for JEE Chemistry & Physics Formulas (15-Min Daily Recall)",
  "readTime": "3 min read",
  "quickSummary": "Forgetting Inorganic exceptions, Organic reagents, and subtle Physics conditions (like hollow vs solid sphere inertia) costs 30+ easy marks in JEE Main. Spending just 15 minutes daily on Anki spaced-repetition cards keeps every volatile fact sharp until May.",
  "sections": [
    {
      "heading": "What Belongs in a JEE Anki Deck vs What Doesn't",
      "paragraphs": [
        "Never put multi-step Maths proofs or long Physics derivations into Anki! Use Anki strictly for 3-second atomic facts—named reactions, colors, pK_a/basicity orders, and formula edge cases."
      ],
      "table": {
        "caption": "High-ROI JEE Anki Card Categories",
        "headers": [
          "Subject",
          "Best Anki Card Content",
          "Sample Front -> Back"
        ],
        "rows": [
          [
            "Inorganic Chemistry",
            "Colors, precipitates, geometries, anomalous trends, ores/alloys",
            "Front: Color of [Fe(H2O)5(NO)]2+ (Brown ring)? -> Back: Brown"
          ],
          [
            "Organic Chemistry",
            "Reagent -> Product, named reactions, distinction tests",
            "Front: PCC converts 1 deg alcohol to? -> Back: Aldehyde (stops cleanly)"
          ],
          [
            "Physics",
            "Moments of inertia, lens/mirror signs, semiconductor/EMW facts",
            "Front: Solid sphere I about diameter? -> Back: (2/5) M R^2"
          ],
          [
            "Maths",
            "Standard integrals, trig values, conic tangents/normals",
            "Front: Tangent to y^2 = 4ax in slope m form? -> Back: y = mx + a/m"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Formula Sheet Daily Guide",
        "href": "/jee-formula-sheet-how-to-create-and-revise-daily"
      }
    },
    {
      "heading": "Preventing Anki Burnout (The 15-Minute Daily Cap)",
      "paragraphs": [
        "Limit new cards to 10–15 per day and cap daily review time at 15 minutes—because your core 80% of JEE prep MUST remain pen-and-paper problem solving!"
      ],
      "formulaBox": {
        "label": "JEE Anki Golden Ratio",
        "formula": "15 Mins Anki (Volatile Facts) + 8 Hrs Pen-and-Paper Problem Solving = Zero Forgetting",
        "example": "Turn every missed Inorganic or formula mock question into a 1-line Anki Cloze card immediately."
      },
      "bullets": [
        {
          "lead": "Use Cloze Deletions",
          "text": "Blank out ONLY the reagent or exponent so each card takes < 4 seconds."
        },
        {
          "lead": "Review Offline",
          "text": "Keep Wi-Fi off during your 15-minute evening Anki sprint."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Anki helpful for JEE Main and Advanced?",
      "answer": "Yes—especially for Inorganic Chemistry, Organic reagents/tests, Physics constants/moments of inertia, and Maths standard formulas via 15-minute daily spaced repetition."
    },
    {
      "question": "Should I make Anki cards for Physics numericals?",
      "answer": "No—solve numericals on paper; only put tricky formula conditions or recurring conceptual mistakes into Anki."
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
