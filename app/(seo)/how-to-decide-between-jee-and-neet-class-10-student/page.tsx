import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-decide-between-jee-and-neet-class-10-student",
  "breadcrumbLabel": "JEE vs NEET Decision Guide (Class 10)",
  "examFocus": "NEET",
  "metaTitle": "How to Decide Between JEE and NEET in Class 10",
  "metaDescription": "Finishing Class 10 and torn between PCM (JEE) and PCB (NEET)? Use this 5-factor aptitude test, PCMB truth check, and 10-year lifestyle filter.",
  "keywords": [
    "how to decide between JEE and NEET class 10",
    "PCM vs PCB class 10",
    "should I take PCMB for JEE and NEET"
  ],
  "h1": "How to Decide Between JEE and NEET in Class 10: 5-Factor Aptitude & Lifestyle Guide",
  "readTime": "3 min read",
  "quickSummary": "Do not pick JEE or NEET in Class 10 based on marks in an easy board paper or what your cousin took. Decide using your natural comfort with Class 11–level Maths vs Biology memory, plus whether you genuinely want a 4-year tech/engineering life or a 9-year medical training path.",
  "sections": [
    {
      "heading": "1. The 5-Factor Class 10 Decision Matrix (PCM vs PCB vs PCMB)",
      "paragraphs": [
        "Class 10 Maths and Biology are tiny previews of Class 11–12. Before committing 2 years, read 1 chapter of Class 11 Trigonometry/Vectors and 1 chapter of Class 11 Cell/Biological Classification to feel the difference.",
        "Be cautious with PCMB: keeping Maths as a backup is smart for boards, but trying to seriously crack BOTH JEE Advanced and NEET simultaneously burns out 95% of students."
      ],
      "table": {
        "caption": "5-Factor Test: Should You Choose PCM (JEE) or PCB (NEET)?",
        "headers": [
          "Factor",
          "Pick PCM / JEE If...",
          "Pick PCB / NEET If..."
        ],
        "rows": [
          [
            "1. Core Enjoyment",
            "You enjoy solving puzzles, algebra, code, or machines",
            "You love human anatomy, living systems, and medicine"
          ],
          [
            "2. Study Style",
            "Prefer logic & problem solving over memorization",
            "Comfortable retaining huge biological details accurately"
          ],
          [
            "3. Career Timeline",
            "Want to start earning in 4 years (age 21–22)",
            "Ready for 5.5 yr MBBS + 3 yr PG (age 28–30)"
          ],
          [
            "4. Backup Breadth",
            "Huge: B.Tech, Architecture, Data, Defense, Pilot, Finance",
            "Focused: MBBS, BDS, Vet, Nursing, BPT, Biotech, Pharma"
          ],
          [
            "5. Should I Take PCMB?",
            "Take PCMB ONLY to keep boards flexible—pick 1 primary exam!",
            "If 100% sure of Medicine, pure PCB saves 8 hrs/week"
          ]
        ]
      },
      "mustRead": {
        "label": "MBBS vs Engineering 10-Year ROI",
        "href": "/mbbs-vs-engineering-salary-comparison-10-year-view"
      }
    },
    {
      "heading": "2. The 14-Day Class 10 Summer Test Drive",
      "paragraphs": [
        "In April right after Class 10 boards, spend 1 week attending/watching Class 11 Quadratic/Kinematics and 1 week on Cell Cycle/Mole Concept.",
        "Your gut clarity after 14 days of real Class 11 content is 10x more reliable than guessing in March."
      ],
      "formulaBox": {
        "label": "Class 10 Stream Rule",
        "formula": "Real Class 11 Sample Week + 10-Year Lifestyle Fit + Backup Comfort = Confident PCM/PCB Choice",
        "example": "Never choose PCB if you hate memorization, and never choose PCMB thinking you'll top both exams effortlessly."
      },
      "bullets": [
        {
          "lead": "Speak With Both an IITian & a Medical Senior",
          "text": "A 15-minute honest call on Mentskool before choosing Class 11 coaching saves two years of regret."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Should a confused Class 10 student take PCMB?",
      "answer": "Taking PCMB is okay ONLY if you want Maths as a board-level safety net for Data/Tech/Management later—still commit primarily to EITHER JEE or NEET prep, not both."
    }
  ],
  "relatedGuides": [
    {
      "label": "Alternative Careers After JEE",
      "href": "/jee-failed-alternative-career-options-2027",
      "tag": "JEE Guide"
    },
    {
      "label": "Alternative Careers After NEET",
      "href": "/neet-failed-alternative-career-options-2027",
      "tag": "NEET Guide"
    },
    {
      "label": "MBBS vs Engineering 10-Yr ROI",
      "href": "/mbbs-vs-engineering-salary-comparison-10-year-view",
      "tag": "Comparison"
    },
    {
      "label": "Book 1:1 Mentor Call (₹0)",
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
