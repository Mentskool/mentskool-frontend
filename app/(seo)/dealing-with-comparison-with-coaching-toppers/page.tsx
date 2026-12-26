import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "dealing-with-comparison-with-coaching-toppers",
  "breadcrumbLabel": "Dealing With Coaching Comparison",
  "examFocus": "JEE",
  "metaTitle": "Dealing With Comparison & Coaching Toppers During JEE Prep",
  "metaDescription": "Feeling demotivated because batchmates score higher in coaching tests? Learn why coaching test ranks mislead and how to build a personal score-growth system.",
  "keywords": [
    "dealing with comparison coaching toppers JEE",
    "batchmates scoring higher JEE motivation",
    "coaching rank anxiety JEE",
    "how to stop comparing in JEE prep"
  ],
  "h1": "Dealing With Comparison & Coaching Toppers During JEE Preparation",
  "readTime": "3 min read",
  "quickSummary": "Sitting in a coaching batch where three students solve every board question in 10 seconds while you struggle can quietly destroy your confidence. Remember one crucial truth: many 'batch toppers' peek at next-day module solutions or repeat Class 9–10 foundation material—while your real competition is only your own score from last Sunday.",
  "sections": [
    {
      "heading": "Why Coaching Batch Ranks Are Often Misleading",
      "paragraphs": [
        "Toppers in early Class 11 coaching tests frequently come from 3–4 year foundation batches, whereas real JEE ranks are decided by steady compounding over 12–18 months."
      ],
      "table": {
        "caption": "Toxic Comparison vs Topper Growth Mindset",
        "headers": [
          "Situation",
          "Comparison Trap",
          "Winning Growth Shift"
        ],
        "rows": [
          [
            "Friend scores 210, you score 115",
            "Quits solving hard problems; feels inferior",
            "Audits own 115 paper to find +30 marks of fixable mistakes"
          ],
          [
            "Peer finishes 2 extra books",
            "Abandons coaching sheet & buys 4 new books",
            "Finishes 1 core sheet + PYQs cleanly (depth > breadth)"
          ],
          [
            "Demoted to lower batch",
            "Stops attending classes out of embarrassment",
            "Uses calmer pace to clear backlogs & hit 99%ile independently"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Stay Motivated After Multiple Failed Mocks",
        "href": "/how-to-stay-motivated-after-multiple-failed-mocks"
      }
    },
    {
      "heading": "The +15 Marks Per Month Rule",
      "paragraphs": [
        "Instead of looking at someone else's 220/300, focus strictly on adding +15 to +20 marks to your own mock score every 30 days."
      ],
      "formulaBox": {
        "label": "Compounding Score Math",
        "formula": "105 → 125 → 145 → 165 → 185 → 205 = 99.3+ Percentile in 5 Months!",
        "example": "Steady +20 mark monthly gains beat erratic comparison every single time."
      },
      "bullets": [
        {
          "lead": "Mute Rank-Bragging Groups",
          "text": "Leave Telegram/WhatsApp groups that obsess over coaching ranks and rumors."
        },
        {
          "lead": "Find a 1:1 Anchor",
          "text": "Talk regularly to an IITian mentor who judges your progress fairly against your starting baseline."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do some students top every coaching test yet underperform in real JEE?",
      "answer": "Coaching tests often reward memorizing exact module patterns, whereas real JEE rewards calm adaptability and zero-panic error control."
    },
    {
      "question": "What if I got demoted to a lower coaching batch?",
      "answer": "Hundreds of top IITians came from middle or lower batches—use the opportunity to master fundamentals at your own pace."
    },
    {
      "question": "How can Mentskool help with coaching batch anxiety?",
      "answer": "Mentskool pairs you 1:1 with a supportive IITian senior who focuses purely on your personal weekly improvement."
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
