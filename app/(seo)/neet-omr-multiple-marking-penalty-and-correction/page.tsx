import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-omr-multiple-marking-penalty-and-correction",
  "breadcrumbLabel": "NEET OMR Double-Marking Penalty",
  "examFocus": "NEET",
  "metaTitle": "NEET OMR Multiple Marking Penalty & Rules",
  "metaDescription": "What happens if you accidentally mark two bubbles on one NEET OMR row, fill half a circle, or use whitener/blade? Exact optical scanner rules.",
  "keywords": [
    "NEET OMR multiple marking penalty",
    "marked two bubbles in NEET OMR",
    "can we use whitener on NEET OMR"
  ],
  "h1": "NEET OMR Multiple Marking Penalty & Rules: Can You Fix a Wrong Bubble?",
  "readTime": "3 min read",
  "quickSummary": "Every NEET aspirant dreads that sinking moment: you accidentally bubble 'B' on Q64 when you meant 'C'! Can you lightly scratch it, put whitener, or fill 'C' much darker? Know NTA's strict optical scanner rulebook so you don't damage your OMR sheet.",
  "sections": [
    {
      "heading": "1. How NTA's Optical OMR Scanner Reads Mistakes",
      "paragraphs": [
        "An Optical Mark Recognition (OMR) scanner detects ink darkness inside each of the 4 circles per row—it does NOT try to guess which bubble you filled 'darker'!",
        "If two circles in the same row are marked, NTA treats it as an incorrect/invalid multiple response—triggering -1 negative marking!"
      ],
      "table": {
        "headers": [
          "OMR Error",
          "What Scanner / NTA Policy Does",
          "Best Action If It Happens"
        ],
        "rows": [
          [
            "Two bubbles filled in same row",
            "Treated as Wrong Answer (-1 mark!)",
            "Do NOT compound it—stay calm & protect remaining 100 Qs"
          ],
          [
            "Using Whitener / Blade / Eraser",
            "Strictly prohibited! Risks tearing sheet & invalidation",
            "NEVER carry or use whitener/sharp objects on OMR"
          ],
          [
            "Tiny accidental pen dot on wrong circle",
            "Very faint dot may or may not register; dark second fill guarantees -1",
            "Pause, double-check before touching pen to OMR!"
          ],
          [
            "Row-shift across 5+ questions",
            "Catastrophic -20 to -50 loss",
            "Prevent completely via 10-question batch bubbling!"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET OMR Sheet Filling Tips",
        "href": "/neet-omr-sheet-filling-tips-and-common-mistakes"
      }
    },
    {
      "heading": "2. How to Make OMR Bubbling Nearly 100% Error-Free",
      "paragraphs": [
        "Never hover your ballpoint pen directly over the OMR while still thinking! Put a light tick inside the question booklet first, then bubble in calm batches of 10–15 questions while whispering '61-B, 62-D, 63-A' mentally.",
        "Every 5th row (Q5, Q10, Q15...), align your booklet Q# with your OMR row #."
      ],
      "formulaBox": {
        "label": "Hover-Zero Prevention Rule",
        "formula": "Mark Lightly on Booklet -> Bubble 10-Q Batch -> Say 'Q64-C' Silently -> Verify Every 5th Row!",
        "example": "If one wrong bubble happens despite care, let it go in 3 seconds—one -5 slip never decides your rank, but panicking for 10 minutes afterward does."
      },
      "bullets": [
        {
          "lead": "Fill Outer Rim First",
          "text": "Trace the inner edge of the circle and fill cleanly—takes < 2 seconds without spilling outside."
        },
        {
          "lead": "Avoid Tiny Pencil Dots",
          "text": "Some centers strictly ban pencils—stick purely to the NTA-provided ballpoint pen."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What happens if I mark two bubbles for one question in NEET OMR?",
      "answer": "If two circles are darkened on the same question row, the OMR optical scanner treats it as multiple marking (incorrect response), deducting -1 mark."
    },
    {
      "question": "Can I use a white correction pen or blade to erase a wrong NEET OMR bubble?",
      "answer": "No—whitener, erasers, and blades are strictly prohibited on NTA OMR sheets and can tear the optical form or invalidate evaluation."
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
  ],
  "officialResources": [
    {
      "label": "NTA NEET-UG Official Portal (Bulletin & Admit Card)",
      "url": "https://neet.nta.nic.in/",
      "note": "Official NEET-UG information bulletin, application portal, and scorecards."
    },
    {
      "label": "National Medical Commission (NMC) Official Website",
      "url": "https://www.nmc.org.in/",
      "note": "Official NEET-UG syllabus notifications and medical college rules."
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
