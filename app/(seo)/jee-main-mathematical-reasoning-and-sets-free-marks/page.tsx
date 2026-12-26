import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-mathematical-reasoning-and-sets-free-marks",
  "breadcrumbLabel": "Sets, Relations & Reasoning Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Sets & Mathematical Reasoning",
  "metaDescription": "Check the 2027 NTA JEE Main syllabus status of Mathematical Reasoning (deleted) vs Sets & Relations (active, guaranteed +4 marks). Master Venn diagrams and Equivalence relations.",
  "keywords": [
    "JEE Main mathematical reasoning deleted 2027",
    "sets and relations JEE Main",
    "equivalence relation number of relations formula",
    "Venn diagram 3 sets formula JEE"
  ],
  "h1": "JEE Main Sets, Relations & Mathematical Reasoning: 2027 Guide",
  "readTime": "3 min read",
  "quickSummary": "Important 2027 Update: NTA officially deleted 'Mathematical Reasoning' (tautologies, contrapositives, truth tables) from JEE Main—while retaining 'Sets, Relations and Functions' as a guaranteed +4 mark anchor! Master Reflexive/Symmetric/Transitive relation counts and 3-set Venn inclusion-exclusion.",
  "sections": [
    {
      "heading": "2027 Syllabus Check & Relation Counting Formulas",
      "paragraphs": [
        "Sets and Relations takes under 90 minutes to master and yields 1 guaranteed easy question in almost every JEE Main shift."
      ],
      "table": {
        "caption": "Counting Relations on a Set of Size 'n' (Guaranteed JEE Main Formula)",
        "headers": [
          "Type of Relation on Set A (|A| = n)",
          "Exact Count Formula",
          "For n = 3"
        ],
        "rows": [
          [
            "Total Relations (A × A)",
            "2^(n²)",
            "2⁹ = 512"
          ],
          [
            "Reflexive Relations",
            "2^(n² - n)",
            "2⁶ = 64"
          ],
          [
            "Symmetric Relations",
            "2^[n(n+1)/2]",
            "2⁶ = 64"
          ],
          [
            "Reflexive AND Symmetric",
            "2^[n(n-1)/2]",
            "2³ = 8"
          ],
          [
            "Equivalence Relations (Bell Numbers)",
            "B₁=1, B₂=2, B₃=5, B₄=15",
            "5 Equivalence Relations"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Maths Chapter-Wise Weightage (2025–2027)",
        "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027"
      }
    },
    {
      "heading": "3-Set Venn Diagram Inclusion-Exclusion Formula",
      "paragraphs": [
        "Always draw 3 overlapping circles and fill from the innermost intersection n(A ∩ B ∩ C) outward so you never double-count 'exactly two' vs 'at least two'."
      ],
      "formulaBox": {
        "label": "Exactly Two Sets Shortcut",
        "formula": "n(Exactly 2) = n(A∩B) + n(B∩C) + n(C∩A) - 3·n(A∩B∩C)",
        "example": "Subtract 3 times the triple intersection (not 1 time!) because each pair intersection includes the triple core."
      },
      "bullets": [
        {
          "lead": "Symmetric vs Transitive Trap",
          "text": "An empty relation on a non-empty set is vacuously Symmetric and Transitive, but NOT Reflexive!"
        },
        {
          "lead": "Math Reasoning Status",
          "text": "Truth tables & p⇒q statements are deleted in JEE Main 2027, though still asked in BITSAT/MHT-CET."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is Mathematical Reasoning in the JEE Main 2027 syllabus?",
      "answer": "No, NTA deleted Mathematical Reasoning from JEE Main, though Sets and Relations remains 100% active."
    },
    {
      "question": "How many Equivalence Relations exist on a set with 3 elements?",
      "answer": "5 (given by Bell Number B₃ = 5)."
    },
    {
      "question": "What is the number of Reflexive relations on a set of n elements?",
      "answer": "2^(n² - n)."
    },
    {
      "question": "How do you check if a relation is Transitive?",
      "answer": "If (a, b) ∈ R and (b, c) ∈ R, then (a, c) MUST be in R. If no such pair (a, b), (b, c) exists, it is vacuously transitive!"
    },
    {
      "question": "What is the symmetric difference A Δ B?",
      "answer": "(A - B) ∪ (B - A) = (A ∪ B) - (A ∩ B)."
    },
    {
      "question": "How can Mentskool help lock easy marks in JEE Maths?",
      "answer": "Mentskool IITian mentors sequence high-ROI chapters first and audit your mock accuracy weekly."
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
