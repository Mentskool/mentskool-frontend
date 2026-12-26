import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-paragraph-based-questions-reading-strategy",
  "breadcrumbLabel": "JEE Advanced Paragraph Strategy",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Paragraph-Based Questions",
  "metaDescription": "Stop losing double marks on JEE Advanced Comprehension Paragraphs. Learn how to extract variables in 20 seconds, decouple Part 2 from Part 1, and verify consistency.",
  "keywords": [
    "JEE Advanced paragraph based questions strategy",
    "comprehension questions JEE Advanced",
    "JEE Advanced Paper 1 Paper 2 tips",
    "multi concept paragraph physics"
  ],
  "h1": "JEE Advanced Paragraph-Based Questions: Smart Reading & Solving Strategy",
  "readTime": "3 min read",
  "quickSummary": "Comprehension Paragraphs (1 setup followed by 2 or 3 linked questions) are a signature feature of JEE Advanced. Because a single misread setup word can cost you -2 across two or three questions, structured variable extraction is essential.",
  "sections": [
    {
      "heading": "The 3-Step Paragraph Extraction Protocol",
      "paragraphs": [
        "Never read a 12-line Physics or Organic Chemistry paragraph passively like a story. Convert every sentence directly into a clean diagram or reaction arrow on your rough sheet."
      ],
      "table": {
        "caption": "Paragraph Solving Workflow Across Physics, Chemistry & Maths",
        "headers": [
          "Subject",
          "What to Extract First",
          "Chain-Error Prevention"
        ],
        "rows": [
          [
            "Physics Paragraph",
            "Draw FBD / circuit + list given symbols & frames",
            "Check if Q2 uses a NEW assumption ('Now suppose friction is doubled...')"
          ],
          [
            "Organic Chem Paragraph",
            "Draw A → B → C → D skeleton with reagents above arrows",
            "Count carbons & check stereochemistry at every single step!"
          ],
          [
            "Maths Paragraph",
            "Write domain, constraints & target expression",
            "Test Q1's intermediate result against Q2's options for consistency!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Match-the-Column Elimination Technique",
        "href": "/jee-advanced-match-the-column-elimination-technique"
      }
    },
    {
      "heading": "Using Part 2 Options to Verify Part 1 (Hidden Cross-Check!)",
      "paragraphs": [
        "In linked paragraphs, Q2's options often reveal the exact functional form or structure of Q1's answer—giving you a built-in sanity check!"
      ],
      "formulaBox": {
        "label": "Variable Isolation Rule",
        "formula": "Read Q1 & Q2 prompts BEFORE re-reading the paragraph",
        "example": "Knowing what the two questions actually ask lets you skip irrelevant background fluff in the paragraph."
      },
      "bullets": [
        {
          "lead": "Watch Condition Resets",
          "text": "Part 2 frequently modifies a parameter from Part 1 ('If the battery is now disconnected...'). Underline resets!"
        },
        {
          "lead": "Zero-Negative Advantage",
          "text": "Many JEE Advanced paragraphs carry +3/0 (no negative marking)—check instructions on screen."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should I read the questions before reading the paragraph in JEE Advanced?",
      "answer": "Yes! Skimming the 2 questions first tells you exactly which variables and outcomes matter."
    },
    {
      "question": "What is the biggest danger in Organic Chemistry paragraphs?",
      "answer": "Misidentifying Compound A or B early, which cascades into wrong structures for C and D. Verify molecular formula/carbon counts at every step."
    },
    {
      "question": "Can Part 2 of a paragraph be solved independently of Part 1?",
      "answer": "Often yes—especially if Part 2 introduces a fresh condition or asks a qualitative property."
    },
    {
      "question": "How long should I spend on a 2-question paragraph?",
      "answer": "Aim for 4 to 5 minutes total (~2–2.5 mins per question)."
    },
    {
      "question": "How can Mentskool help with JEE Advanced Paper 1 & 2?",
      "answer": "Mentskool IITian mentors review your dual-paper mock performance weekly 1-on-1."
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
