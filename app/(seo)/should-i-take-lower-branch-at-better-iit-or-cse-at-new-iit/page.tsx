import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "should-i-take-lower-branch-at-better-iit-or-cse-at-new-iit",
  "breadcrumbLabel": "Lower Branch Old IIT vs CSE New IIT",
  "examFocus": "JEE",
  "metaTitle": "Lower Branch at Top 7 IIT vs CSE at New IIT / Top NIT",
  "metaDescription": "Solve the classic JEE dilemma: Civil/Chemical/Meta at IIT Bombay/Delhi/Madras vs CSE at IIT Tirupati/Palakkad or NIT Trichy/Surathkal.",
  "keywords": [
    "lower branch at old IIT vs CSE at new IIT",
    "IIT Bombay Civil vs new IIT CSE",
    "branch vs college IIT"
  ],
  "h1": "Lower Branch at Top 7 IIT vs CSE at New IIT / Top NIT: Honest 2027 Guide",
  "readTime": "3 min read",
  "quickSummary": "Every top-8,000 JEE Advanced ranker faces this exact crossroads: take Metallurgy/Civil/Biotech at IIT Bombay/Delhi/Madras, or take CSE at a 3rd-gen IIT or top NIT. Neither choice is universally wrong—your best pick depends on how much coding vs non-tech/MBA flexibility you want.",
  "sections": [
    {
      "heading": "Old IIT Core/Lower Branch vs New IIT / Top NIT CSE",
      "paragraphs": [
        "First verify whether your target old IIT still allows 1st-year Branch Change—several IITs (including IIT Bombay and IIT Madras) discontinued or tightened branch change recently!"
      ],
      "table": {
        "caption": "Old IIT Non-Core vs New IIT / Top NIT CSE",
        "headers": [
          "Parameter",
          "Old IIT (Civil / Chem / Meta / Biotech)",
          "New IIT CSE / Top-3 NIT CSE"
        ],
        "rows": [
          [
            "Coding Placement Access",
            "Allowed in ~60–70% software firms; ~30% restrict to circuital",
            "Eligible for 100% software/quant roles"
          ],
          [
            "Campus Ecosystem & Alumni",
            "Unmatched clubs, VC/startup alumni, fest scale",
            "Growing rapidly (top NITs already have huge tech alumni)"
          ],
          [
            "Non-Tech / Consulting / MBA",
            "Top preference for MBB consulting, Finance, IIMs",
            "Strong, though old IIT brand shines slightly brighter in MBB"
          ],
          [
            "Workload Balance",
            "Must study core labs + self-learn DSA/coding alongside",
            "Your degree syllabus IS coding & CS fundamentals"
          ]
        ]
      },
      "mustRead": {
        "label": "Should I Join NIT or Drop for IIT?",
        "href": "/should-i-join-nit-or-take-a-drop-for-iit"
      }
    },
    {
      "heading": "Who Should Pick Old IIT vs Who Should Pick CSE",
      "paragraphs": [
        "Pick CSE at a 2nd/3rd-gen IIT (Hyderabad/Indore/Ropar/BHU/Jodhpur/Patna) or NIT Trichy/Surathkal/Warangal if you 100% want software/AI engineering. Pick IIT Bombay/Delhi/Madras/Kanpur/Kharagpur non-core if you love campus breadth, consulting/finance/MBA, or MS abroad."
      ],
      "formulaBox": {
        "label": "Branch-Change Warning Rule",
        "formula": "NEVER Join a Branch You Hate Banking Purely on 'I'll Upgrade to CSE in Sem 2'",
        "example": "Only top 1–2% of the entire batch get CSE branch changes—and several IITs removed it completely."
      },
      "bullets": [
        {
          "lead": "Check Coding Eligibility Stats",
          "text": "Ask 3rd-year seniors at that specific old IIT how many non-circuital students landed SDE roles."
        },
        {
          "lead": "Look at 2nd-Gen IITs Too",
          "text": "IIT Hyderabad, Indore, BHU, Gandhinagar, and Ropar offer strong balances of IIT brand + circuital."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Civil or Chemical at IIT Bombay better than CSE at a newer IIT?",
      "answer": "For consulting, finance, startups, and holistic brand exposure, IIT Bombay holds a big edge; for pure software engineering/AI placements without studying non-CS labs, CSE at a 2nd-gen IIT or top NIT is cleaner."
    },
    {
      "question": "Do all IITs allow branch change after 1st year?",
      "answer": "No—several IITs have discontinued or heavily restricted branch change, so never join a branch assuming you will switch to CSE."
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
