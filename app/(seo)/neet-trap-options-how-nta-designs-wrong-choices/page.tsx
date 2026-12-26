import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-trap-options-how-nta-designs-wrong-choices",
  "breadcrumbLabel": "How NTA Designs Trap Options",
  "examFocus": "NEET",
  "metaTitle": "NEET Trap Options: How NTA Engineers Wrong Choices (And How",
  "metaDescription": "Think like an NTA question setter: spot the 5 classic distractor traps (word-swaps, unit flips, sign errors, and partial truths) to cut -1 marks.",
  "keywords": [
    "how NTA designs trap options NEET",
    "avoid silly mistakes NEET trap options",
    "NEET MCQ distractor analysis"
  ],
  "h1": "NEET Trap Options: How NTA Engineers Wrong Choices (And How to Spot Them)",
  "readTime": "3 min read",
  "quickSummary": "Wrong options in NEET are never random nonsense—NTA subject experts engineer distractors specifically around the exact mistakes rushed students make! Once you recognize the 5 standard trap blueprints, you stop walking straight into -1 penalties.",
  "sections": [
    {
      "heading": "1. Five Classic NTA Distractor Blueprints & How to Beat Each",
      "paragraphs": [
        "In Physics, Option (1) or (2) is almost always the exact number you get if you forget cm-to-m conversion or flip a minus sign—giving you false confidence the moment your calculator-free rough work matches Option (1)!",
        "Learn these five traps cold before your next mock."
      ],
      "table": {
        "headers": [
          "NTA Trap Type",
          "How Examiners Build It",
          "3-Second Defense"
        ],
        "rows": [
          [
            "1. Negative-Stem Flip",
            "Asks 'Which is NOT / INCORRECT / EXCEPT' while Option (1) is true!",
            "Circle 'NOT / INCORRECT' on paper before reading Option (1)"
          ],
          [
            "2. Unit / Factor-of-2 Trap",
            "Right Physics formula, wrong cm/m, g/kg, or radius-vs-diameter",
            "Check SI units & 'diameter vs radius' in rough column"
          ],
          [
            "3. Half-True NCERT Statement",
            "First 8 words match NCERT verbatim; last 3 words swap 'always' or organ name",
            "Read EVERY word up to the full stop—never stop halfway!"
          ],
          [
            "4. Reverse-Sign Option",
            "Thermo W = +P dV vs -P dV, or Lens/Mirror +f vs -f",
            "Write sign convention explicitly before plugging numbers"
          ],
          [
            "5. Sequence / Order Swap",
            "Correct items in reverse or swapped order (e.g. 'respectively')",
            "Match 'respectively' order left-to-right with pen tip"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Negative Marking Impact Analysis",
        "href": "/neet-negative-marking-impact-analysis-how-many-wrong"
      }
    },
    {
      "heading": "2. Why Rushing Biology Below 30 Minutes Triggers Trap-Option Losses",
      "paragraphs": [
        "Students bragging 'I finished 90 Bio Qs in 25 minutes' routinely lose 20–30 marks on Half-True statements and 'INCORRECT' flips! Taking a calm 45–50 minutes lets you read to the final word of every sentence."
      ],
      "formulaBox": {
        "label": "The 'Read to Full Stop' Shield",
        "formula": "Circle Negative Stem -> Read Every Word to Full Stop -> Verify Units -> Mark Answer!",
        "example": "This 4-second discipline cuts avoidable -1 penalties by over 50%."
      },
      "bullets": [
        {
          "lead": "Audit Your Wrong Mock Qs",
          "text": "Label each error in your Mistake Notebook with Trap #1–#5 to see which trap catches you most."
        },
        {
          "lead": "Check Order of 'Respectively'",
          "text": "Draw tiny 1, 2 labels above terms when questions ask ratios or sequences."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why does my wrong Physics answer often appear right there in the NEET options?",
      "answer": "Because examiners deliberately compute common mistakes—such as forgetting unit conversions (cm to m), using diameter instead of radius, or flipping sign conventions—and place them as distractor options."
    },
    {
      "question": "How do I stop missing 'INCORRECT' or 'NOT' in NEET Biology questions?",
      "answer": "Make it an automatic physical habit to circle or underline words like NOT, INCORRECT, FALSE, and EXCEPT on your booklet before reading Option (1)."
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
