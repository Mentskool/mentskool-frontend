import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-aspiration-vs-reality-when-to-accept-other-options",
  "breadcrumbLabel": "When to Pivot Beyond NEET",
  "examFocus": "NEET",
  "metaTitle": "NEET Aspiration vs Reality",
  "metaDescription": "Honest, compassionate framework to decide after 2–3 NEET attempts whether another drop makes sense or whether BDS, BAMS, Allied Health, or Biotech fits better.",
  "keywords": [
    "when to quit NEET",
    "NEET aspiration vs reality",
    "career options after 2nd or 3rd NEET drop"
  ],
  "h1": "NEET Aspiration vs Reality: When to Take Another Drop vs Choose Other Careers",
  "readTime": "3 min read",
  "quickSummary": "Indian coaching culture treats quitting NEET after 2 or 3 attempts like a moral failure—which is deeply unfair. True maturity is recognizing when your effort-to-score curve has plateaued and channeling your biology passion into thriving healthcare or science careers.",
  "sections": [
    {
      "heading": "1. Honest Decision Matrix: Another Drop vs Moving Forward",
      "paragraphs": [
        "Look objectively at your last 2 official NEET scorecards—not coaching hype. If your score jumped from 360 to 565, one clean attempt may make sense; if 3 attempts hovered around 380–440 despite full effort, pivoting protects your twenties.",
        "Remember: MBBS is one healthcare degree, NOT the only meaningful career in life."
      ],
      "table": {
        "headers": [
          "Your Pattern Across Attempts",
          "Honest Signal",
          "Smartest Next Move"
        ],
        "rows": [
          [
            "1st/2nd attempt + clear diagnosis (520–595)",
            "Very close to GMC cutoff",
            "1 focused drop with strict mock/NCERT audit (or BDS/semi-govt)"
          ],
          [
            "2–3+ attempts stuck < 450 despite 9h/day",
            "MCQ exam format fatigue/ceiling",
            "Move forward cleanly—protect mental health & career momentum"
          ],
          [
            "Zero joy in Biology anymore",
            "Parent/peer dream, not yours",
            "Pivot to Biotech, Pharma, Data/Tech, Psychology, or CUET"
          ]
        ]
      },
      "mustRead": {
        "label": "Recover From Failed NEET First Attempt",
        "href": "/how-to-recover-from-failed-neet-first-attempt"
      }
    },
    {
      "heading": "2. High-Respect Healthcare & Science Alternatives After PCB",
      "paragraphs": [
        "Strong options without wasting 4+ drop years include: BDS, BAMS, BVSc & AH (Veterinary—great govt pay!), BSc Nursing (AIIMS/armed forces), BPT (Physiotherapy), Pharm.D / B.Pharm, and CUET BSc (Hons) leading to MSc/research or MBA Healthcare.",
        "Every single one of these paths lets you build financial independence and respect years earlier than endless repeating."
      ],
      "formulaBox": {
        "label": "The 20s Protection Rule",
        "formula": "2–3 Years Maximum on NEET Repeat -> Beyond That, Build Real Degree & Income Momentum",
        "example": "Your worth as a human being is never measured by one OMR exam."
      },
      "bullets": [
        {
          "lead": "Separate Your Dream From Fear",
          "text": "Ask: 'Am I repeating out of genuine love for medicine, or fear of what relatives will say?'"
        },
        {
          "lead": "Explore Counseling Early",
          "text": "Talk honestly with a supportive mentor (/book-call) before locking a 3rd or 4th drop."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "When should I stop taking drops for NEET?",
      "answer": "If you have already taken 2 to 3 full drops and your score remains below 450–480 despite sincere effort—or if your mental health is breaking—moving forward into BDS, BVSc, Nursing, Biotech, or CUET is the wisest choice."
    },
    {
      "question": "Can I have a successful medical/healthcare career without MBBS?",
      "answer": "Yes—Veterinary (BVSc), Dental, AIIMS Nursing, Physiotherapy, Pharmacy, and Biotech/Clinical Research all offer respected, stable careers."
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
