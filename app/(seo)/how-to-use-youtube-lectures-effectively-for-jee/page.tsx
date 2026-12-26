import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-use-youtube-lectures-effectively-for-jee",
  "breadcrumbLabel": "Using YouTube Effectively for JEE",
  "examFocus": "JEE",
  "metaTitle": "How to Use YouTube Lectures Effectively for JEE (Without",
  "metaDescription": "Stop binge-watching 8-hour YouTube marathons with zero retention: apply the 1:2 watch-to-solve ratio, pause-and-solve method, and playlist discipline.",
  "keywords": [
    "how to use YouTube for JEE",
    "YouTube lectures JEE strategy",
    "avoid lecture addiction JEE"
  ],
  "h1": "How to Use YouTube Lectures Effectively for JEE (Without Lecture Addiction)",
  "readTime": "3 min read",
  "quickSummary": "YouTube has world-class free JEE lectures—yet thousands of students watch 6 hours of playlists daily and still score 55 percentile. Watching a teacher solve Integration feels productive, but only YOUR pen solving unsolved PYQs builds exam marks.",
  "sections": [
    {
      "heading": "The 1:2 Watch-to-Solve Rule & Active Watching Protocol",
      "paragraphs": [
        "For every 1 hour of YouTube lecture you watch, spend at least 2 hours solving problems from that exact topic on your own."
      ],
      "table": {
        "caption": "Passive Bingeing vs Active YouTube Learning",
        "headers": [
          "Habit",
          "Passive Bingeing (0 Rank Gain)",
          "Active Topper Method"
        ],
        "rows": [
          [
            "Playlist Choice",
            "Jumping between 4 teachers per chapter",
            "Pick 1 trusted teacher per subject & lock it"
          ],
          [
            "During Examples",
            "Watching teacher solve at 2x speed",
            "Pause video on every example; try 2 mins yourself"
          ],
          [
            "Playback Speed",
            "2x everything -> zero retention",
            "1.25x–1.5x max with handwritten crisp notes"
          ],
          [
            "After Video Ends",
            "Click next recommended video",
            "Close YouTube immediately; solve 35 PYQs"
          ]
        ]
      },
      "mustRead": {
        "label": "Best Free Resources for JEE 2027",
        "href": "/best-free-resources-for-jee-preparation-2027"
      }
    },
    {
      "heading": "Full-Length Playlists vs One-Shots: When to Use Each",
      "paragraphs": [
        "Use full structured playlists for first-time core chapters (Electrostatics, Calculus, GOC). Use 2–4 hour one-shots ONLY for quick revision or small standalone chapters when short on time."
      ],
      "formulaBox": {
        "label": "Golden YouTube Ratio",
        "formula": "Max 3 Hrs Video / Day  ->  Minimum 5–6 Hrs Self-Solving / Day",
        "example": "If video time exceeds problem-solving time, your mock score will stay flat."
      },
      "bullets": [
        {
          "lead": "Use Browser Extensions",
          "text": "Hide YouTube home feed and sidebar recommendations so Shorts and clickbait never hijack you."
        },
        {
          "lead": "Download Notes / PDFs Sparingly",
          "text": "Write your own condensed formulas while watching—handwriting forces attention."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can you crack JEE using only free YouTube lectures?",
      "answer": "Yes—many students clear JEE Main & Advanced with free YouTube playlists paired with NCERT, 2019–2026 PYQs, and a good mock test series."
    },
    {
      "question": "Are YouTube one-shots enough for JEE Main?",
      "answer": "One-shots are great for revision or smaller chapters, but tough conceptual chapters like Rotational Motion or Electrostatics need full lectures plus heavy PYQ practice."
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
