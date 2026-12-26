import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-formula-sheet-how-to-create-and-revise-daily",
  "breadcrumbLabel": "JEE Formula Sheet Daily Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Formula Sheet: How to Create & Revise Physics, Maths ",
  "metaDescription": "Build a high-retention JEE Formula Sheet and master the 20-minute daily recall loop so you never blank out on a formula in JEE Main or Advanced.",
  "keywords": [
    "JEE formula sheet how to revise daily",
    "Physics Maths formula notebook JEE",
    "how to remember JEE formulas",
    "daily formula revision JEE"
  ],
  "h1": "JEE Formula Sheet: How to Create & Revise Daily Without Forgetting",
  "readTime": "3 min read",
  "quickSummary": "In JEE Main, roughly 35% of Physics and Physical Chemistry questions are direct formula applications—yet students lose 20+ marks because they confuse ½ mv² vs ⅖, or forget a minus sign in Optics. A clean Formula Sheet revised for 20 minutes daily eliminates formula amnesia completely.",
  "sections": [
    {
      "heading": "How to Structure Your 3-Subject Formula Sheet",
      "paragraphs": [
        "Keep your Formula Sheet strictly separate from your detailed class notes—it should contain ONLY equations, conditions of validity, and SI units."
      ],
      "table": {
        "caption": "20-Minute Daily Formula Recall Loop",
        "headers": [
          "Time Window",
          "Subject Focus",
          "Active Recall Method"
        ],
        "rows": [
          [
            "Morning (10 Mins)",
            "Physical Chemistry + Physics",
            "Cover right column with hand & recite formula + validity condition aloud"
          ],
          [
            "Night (10 Mins)",
            "Maths Identities + Trig / Conics / Calc",
            "Write 5 tricky formulas blind on rough paper & verify against sheet"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Make Effective Short Notes for JEE Revision",
        "href": "/how-to-make-effective-short-notes-for-jee-revision"
      }
    },
    {
      "heading": "Never Write a Formula Without Its Validity Condition!",
      "paragraphs": [
        "Writing 'v = √(2gh)' alone is dangerous. Always add '(only if a << A and single uniform fluid)' right beside it in brackets!"
      ],
      "formulaBox": {
        "label": "Active vs Passive Formula Review",
        "formula": "Writing 10 formulas blind from memory > Reading 100 formulas passively",
        "example": "Spend 10 minutes before bed testing yourself blank-page style on whichever unit you revised that week."
      },
      "bullets": [
        {
          "lead": "Highlight Confusing Pairs",
          "text": "Put Hollow vs Solid sphere moments of inertia or Mirror vs Lens velocity signs side by side."
        },
        {
          "lead": "Carry 1-Sheet Cards on Weekends",
          "text": "Keep a slim pocket sheet for quick 5-minute scans before Sunday mocks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I download someone else's PDF formula sheet or make my own?",
      "answer": "Writing your own formula sheet builds 3x stronger muscle memory—use PDFs only as a checklist to make sure you didn't miss an equation."
    },
    {
      "question": "How often should I revise my JEE Formula Sheet?",
      "answer": "20 minutes daily (rotating Physics, Physical Chemistry, and Maths every 3 days)."
    },
    {
      "question": "Why do I forget formulas during the exam even after revising?",
      "answer": "Usually because you read them passively instead of testing blank-page recall and solving quick 2-line numericals on each formula."
    },
    {
      "question": "How can Mentskool help me lock 100% formula retention?",
      "answer": "Mentskool IITian mentors quiz you on weak formula clusters during weekly 1:1 calls."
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
