import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-permutation-combination-common-overcounting-errors",
  "breadcrumbLabel": "P&C Overcounting Error Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Permutation & Combination",
  "metaDescription": "Stop overcounting in JEE Main P&C! Master identical object grouping, Beggar's method, derangements, dictionary rank, and the 'select first, arrange later' rule.",
  "keywords": [
    "JEE Main permutation combination overcounting errors",
    "identical vs distinct distribution P&C",
    "dictionary rank shortcut JEE",
    "derangement formula JEE Main"
  ],
  "h1": "JEE Main Permutation & Combination: Fixing the Top Overcounting Errors",
  "readTime": "4 min read",
  "quickSummary": "Permutation & Combination (P&C) is notorious in JEE Main because your wrong answer almost always looks completely reasonable—until results show you overcounted by 2x or 6x! Following the 'Select First, Arrange Later' principle and clean Beggar's Method eliminates 90% of overcounting errors.",
  "sections": [
    {
      "heading": "The Top 5 P&C Overcounting Traps vs Verified Fixes",
      "paragraphs": [
        "The #1 cause of overcounting is trying to pick '1 from group A and then remaining from all' in a single step—which counts every pair twice!"
      ],
      "table": {
        "caption": "Common P&C Overcounting Traps & Exact Formulas",
        "headers": [
          "Problem Type",
          "Overcounting Trap",
          "Exact Error-Free Method"
        ],
        "rows": [
          [
            "At least 1 from Group A",
            "C(A,1) × C(Total-1, k-1) (counts AB & BA twice!)",
            "Always use Total - C(non-A, k), or split disjoint cases!"
          ],
          [
            "Dividing n Distinct into Equal Groups",
            "Forgets dividing by k! when groups are unlabeled",
            "Dividing 2m into 2 equal unlabeled groups = (2m)! / [(m!)² · 2!]"
          ],
          [
            "Identical Balls into Distinct Boxes",
            "Applies kⁿ instead of Stars-and-Bars",
            "Total ways = ⁿ⁺ʳ⁻¹C_{r-1} (each ≥ 1: ⁿ⁻¹C_{r-1})"
          ],
          [
            "Derangements (D_n)",
            "Forgets alternating inclusion-exclusion signs",
            "D₁=0, D₂=1, D₃=2, D₄=9, D₅=44 (memorize 1–5!)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Probability & Statistics Common Traps",
        "href": "/jee-main-probability-and-statistics-common-traps"
      }
    },
    {
      "heading": "15-Second Dictionary Rank Shortcut (With & Without Repetition)",
      "paragraphs": [
        "To find the alphabetical rank of a word like 'MOTHER' or 'SACHIN', write the alphabetical order rank above each letter, count how many letters to its RIGHT are strictly smaller, and multiply by factorials 0!, 1!, 2!... from right to left—then add 1!"
      ],
      "formulaBox": {
        "label": "Dictionary Rank With Repeated Letters",
        "formula": "Count smaller letters to the right × (remaining)! ÷ (repeat factorials including current letter!)",
        "example": "For 'SUCCESS', divide each position's count by the factorial of all identical letters from that position rightward."
      },
      "bullets": [
        {
          "lead": "Circular Permutations",
          "text": "(n - 1)! for distinct seats; ½(n - 1)! for necklaces/garlands where clockwise = counter-clockwise."
        },
        {
          "lead": "Number of Functions",
          "text": "Total A→B = |B|^|A|; One-one = P(|B|, |A|); Onto to 2 elements = 2^n - 2."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why does C(4,1) × C(9,2) overcount 'committees of 3 with at least 1 girl'?",
      "answer": "Because choosing Girl-1 first and Girl-2 among the remaining 2 counts the exact same committee {G1, G2, B1} twice! Use Total - All Boys instead."
    },
    {
      "question": "What are the derangement values D_3, D_4, and D_5?",
      "answer": "D_3 = 2, D_4 = 9, and D_5 = 44."
    },
    {
      "question": "What is Beggar's Method (Stars and Bars) for non-negative integer solutions of x₁ + x₂ + ... + x_r = n?",
      "answer": "ⁿ⁺ʳ⁻¹C_{r-1}."
    },
    {
      "question": "How many ways can 10 distinct books be divided equally into 2 unlabeled bundles?",
      "answer": "10! / [(5!)² × 2!]. (If distributed to 2 named students, multiply by 2!, giving 10! / (5!)²)."
    },
    {
      "question": "What is the number of onto functions from a 5-element set to a 2-element set?",
      "answer": "2⁵ - 2 = 30."
    },
    {
      "question": "How can Mentskool help me stop overcounting in P&C?",
      "answer": "Mentskool IITian mentors review your P&C test cases 1-on-1 and train you on disjoint-case splitting."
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
