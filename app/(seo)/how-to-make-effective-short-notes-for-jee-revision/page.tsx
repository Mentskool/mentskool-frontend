import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-make-effective-short-notes-for-jee-revision",
  "breadcrumbLabel": "Effective JEE Short Notes Guide",
  "examFocus": "JEE",
  "metaTitle": "How to Make Effective Short Notes for JEE Revision (2-Page",
  "metaDescription": "Stop rewriting entire textbooks! Learn the 2-Page Short Notes framework used by IIT toppers—capturing only formulas, tricky exceptions, and personal mock mistakes.",
  "keywords": [
    "how to make short notes for JEE",
    "JEE short notes format",
    "2 page short notes JEE",
    "best way to make revision notes JEE"
  ],
  "h1": "How to Make Effective Short Notes for JEE Revision (Without Wasting Time)",
  "readTime": "3 min read",
  "quickSummary": "Most students make short notes wrong: they copy 30 pages of coaching slides neatly in 4 colors, turning 'short notes' into another 25-page textbook they never revise! True JEE short notes fit on 1 to 2 A4 sheets per chapter and are written AFTER solving PYQs—not during your first lecture.",
  "sections": [
    {
      "heading": "When & How to Write Short Notes (The 3-Rule System)",
      "paragraphs": [
        "Never make short notes while watching your first lecture—you don't know what is actually important until you have solved 40 PYQs!"
      ],
      "table": {
        "caption": "Bad Short Notes vs Topper Short Notes",
        "headers": [
          "Element",
          "Ineffective 'Pretty' Notes",
          "High-ROI Topper Short Notes"
        ],
        "rows": [
          [
            "Length per Chapter",
            "10–15 pages (rewrites theory)",
            "1 to 2 A4 sheets maximum (Front & Back)"
          ],
          [
            "When Created",
            "During initial lecture",
            "AFTER solving chapter sheet + 30 PYQs"
          ],
          [
            "What Goes In",
            "Basic definitions you already know",
            "ONLY tricky formulas, sign rules, exceptions & missed PYQ twists"
          ],
          [
            "Revision Time",
            "Takes 2 hours to read",
            "Takes 10 minutes per chapter on Sunday morning"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Formula Sheet: How to Create & Revise Daily",
        "href": "/jee-formula-sheet-how-to-create-and-revise-daily"
      }
    },
    {
      "heading": "Use Blank A4 Sheets + 2 Colors Only",
      "paragraphs": [
        "Write on unruled A4 sheets folded into 2 or 3 neat columns. Use black/blue for formulas and red strictly for edge-case traps (e.g., 'PV^γ = const ONLY if reversible!')."
      ],
      "formulaBox": {
        "label": "Space-for-Mistakes Rule",
        "formula": "Leave 25% of Page 2 BLANK initially",
        "example": "Fill that blank quarter exclusively with insights from future Sunday mock tests!"
      },
      "bullets": [
        {
          "lead": "Skip Copying Derivations",
          "text": "Write final conditions and boundary limits, not 10-line derivations."
        },
        {
          "lead": "Bind by Subject",
          "text": "Keep all Physics, Chemistry, and Maths A4 sheets in 3 slim ring-binders."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When is the best time to make short notes for a JEE chapter?",
      "answer": "Immediately after completing the chapter's main problem sheet and 25–30 PYQs, when you know which formulas and traps actually matter."
    },
    {
      "question": "Should I make short notes for Organic Chemistry?",
      "answer": "Yes! Make 1-page reagent flowcharts (Substrate → Reagent → Product + Stereochemistry) instead of writing paragraphs."
    },
    {
      "question": "How long should a chapter's short notes be?",
      "answer": "Strictly 1 to 2 pages (one A4 sheet front-and-back) for 90% of chapters."
    },
    {
      "question": "How can Mentskool help review my revision notes?",
      "answer": "Mentskool IITian mentors inspect your short-note and error-log structure during 1:1 weekly calls."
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
