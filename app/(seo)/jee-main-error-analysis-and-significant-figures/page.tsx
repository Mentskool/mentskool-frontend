import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-error-analysis-and-significant-figures",
  "breadcrumbLabel": "Error Analysis & Significant Figures",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Error Analysis & Significant Figures",
  "metaDescription": "Lock guaranteed +4 to +8 marks in JEE Main Error Analysis, Significant Figures, Vernier Calipers, and Screw Gauge zero-error numericals.",
  "keywords": [
    "JEE Main error analysis significant figures",
    "Vernier caliper zero error JEE",
    "screw gauge least count formula",
    "percentage error propagation JEE"
  ],
  "h1": "JEE Main Error Analysis & Significant Figures: Guaranteed +8 Marks",
  "readTime": "3 min read",
  "quickSummary": "Units, Measurements, and Error Analysis deliver 1 to 2 virtually guaranteed questions (4 to 8 marks) in every JEE Main shift. Mastering percentage error propagation, significant figure rounding rules, and Vernier/Screw Gauge zero-error signs takes under 2 hours and locks 100% accuracy.",
  "sections": [
    {
      "heading": "Core Error Propagation & Instrument Formulas (JEE Main 2027)",
      "paragraphs": [
        "NTA regularly tests percentage error propagation alongside Vernier Caliper and Screw Gauge readings under the Experimental Skills unit.",
        "Always check whether an instrument has a positive or negative zero error before finalizing your reading."
      ],
      "table": {
        "caption": "Error Analysis & Measuring Instrument Master Table",
        "headers": [
          "Concept / Instrument",
          "Exact Formula",
          "Common Exam Trap"
        ],
        "rows": [
          [
            "Addition / Subtraction (Z = A ± B)",
            "ΔZ = ΔA + ΔB",
            "Errors ALWAYS add even when subtracting B!"
          ],
          [
            "Power Product (Z = Aᵃ Bᵇ / Cᶜ)",
            "%Error = a(%A) + b(%B) + c(%C)",
            "Use exact coefficients as positive multipliers"
          ],
          [
            "Vernier Caliper Least Count",
            "LC = 1 MSD - 1 VSD (typically 0.1 mm)",
            "Check non-standard N VSD = (N-1) MSD ratios!"
          ],
          [
            "Screw Gauge Least Count",
            "LC = Pitch / Total Circular Divisions",
            "Positive zero error is SUBTRACTED; negative is ADDED"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Physics Chapter-Wise Weightage (Last 3 Years)",
        "href": "/jee-main-physics-chapter-wise-weightage-last-3-years"
      }
    },
    {
      "heading": "Significant Figures & Rounding Rules Without Confusion",
      "paragraphs": [
        "In multiplication/division, round the final answer to the LEAST number of significant figures among inputs. In addition/subtraction, round to the LEAST number of decimal places."
      ],
      "formulaBox": {
        "label": "Zero-Error Reading Rule",
        "formula": "True Reading = Observed Reading - (± Zero Error)",
        "example": "If a screw gauge has +0.04 mm zero error and reads 3.52 mm, True Reading = 3.52 - (+0.04) = 3.48 mm."
      },
      "bullets": [
        {
          "lead": "Trailing Zeros Rule",
          "text": "Trailing zeros without a decimal point (e.g., 2400) are NOT significant unless written in scientific notation (2.40 × 10³ = 3 SF)."
        },
        {
          "lead": "Exact Constants",
          "text": "Counting numbers and exact conversion constants (like 2 in 2πr) have infinite significant figures."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How many questions come from Units & Error Analysis in JEE Main?",
      "answer": "Expect 1 to 2 questions (4–8 marks) in almost every shift, often including Vernier Calipers or Screw Gauge."
    },
    {
      "question": "Do errors subtract when quantities are subtracted (Z = A - B)?",
      "answer": "No! Maximum absolute error always adds: ΔZ = ΔA + ΔB."
    },
    {
      "question": "How is Screw Gauge Least Count calculated?",
      "answer": "Least Count = Pitch / Number of divisions on the circular scale."
    },
    {
      "question": "How do you apply a positive vs negative zero error?",
      "answer": "Always use True Reading = Observed Reading - Zero Error (so positive zero error gets subtracted, negative gets added)."
    },
    {
      "question": "How many significant figures are in 0.00450?",
      "answer": "3 significant figures (4, 5, and the trailing 0 after the decimal)."
    },
    {
      "question": "How can Mentskool help improve my JEE Physics score?",
      "answer": "Mentskool IITian mentors audit your mock rough sheets 1-on-1 to eliminate silly unit and sign slips."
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
