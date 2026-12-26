import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "when-to-leave-coaching-and-switch-to-self-study",
  "breadcrumbLabel": "Leave Coaching vs Self-Study",
  "examFocus": "JEE",
  "metaTitle": "When to Leave Coaching and Switch to Self-Study for JEE",
  "metaDescription": "Clear signs your JEE coaching is hurting your score—and the exact 4-item checklist to verify before switching to structured self-study + test series.",
  "keywords": [
    "when to leave coaching for JEE",
    "coaching vs self study JEE",
    "switch to self study JEE"
  ],
  "h1": "When to Leave Coaching and Switch to Self-Study for JEE (Decision Checklist)",
  "readTime": "3 min read",
  "quickSummary": "Walking out of expensive coaching mid-year feels scary, yet staying in classes where you understand zero Physics for 6 hours a day guarantees failure. Use this objective 4-point check before switching to self-study.",
  "sections": [
    {
      "heading": "4 Clear Signs Coaching Is Harming Your Score",
      "paragraphs": [
        "Coaching works when lectures leave you 70%+ clear and you have 5+ hours left for self-solving. When both break, switching makes total sense."
      ],
      "table": {
        "caption": "Stay vs Switch to Self-Study Clinical",
        "headers": [
          "Check Item",
          "Stay in Coaching If...",
          "Switch to Self-Study If..."
        ],
        "rows": [
          [
            "Lecture Comprehension",
            "You understand 65%+ in class",
            "You zone out / understand < 30% & re-watch online anyway"
          ],
          [
            "Daily Self-Study Left",
            "You get 5+ hrs daily to solve problems",
            "Travel + classes leave < 2.5 hrs for practice"
          ],
          [
            "Syllabus Pace",
            "Matches your accuracy & board prep",
            "Rushing blindly ahead while your basics are broken"
          ],
          [
            "Self-Discipline",
            "You slack off without classroom bells",
            "You already follow a strict 8-hr desk routine"
          ]
        ]
      },
      "mustRead": {
        "label": "How to Use YouTube Lectures Effectively",
        "href": "/how-to-use-youtube-lectures-effectively-for-jee"
      }
    },
    {
      "heading": "How to Transition Smoothly Without Losing Momentum",
      "paragraphs": [
        "Never quit coaching into an unstructured void! Lock these 3 pieces BEFORE stopping classes: 1) one trusted online lecture playlist for weak topics, 2) an All-India offline test series, and 3) weekly mentor accountability."
      ],
      "formulaBox": {
        "label": "The Self-Study Readiness Test",
        "formula": "60-Min Commute Saved + 4 Hrs Wasted Lectures Reclaimed = +5 Hrs Active Solving Daily",
        "example": "Reclaiming 5 hours a day for PYQs and mocks often produces +50 mark jumps in 6 weeks."
      },
      "bullets": [
        {
          "lead": "Keep the Test Series",
          "text": "Even if you stop attending daily lectures, keep taking their weekend offline mocks."
        },
        {
          "lead": "Inform Parents With a Plan",
          "text": "Show parents your exact daily timetable and test schedule so they feel confident in your switch."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I crack JEE Main & Advanced by leaving coaching in Class 12?",
      "answer": "Yes—if coaching classes leave no time for self-solving and you replace them with targeted online lectures, PYQs, and a strict offline test series."
    },
    {
      "question": "What is the biggest risk of switching to self-study?",
      "answer": "Losing daily structure and procrastinating—solve this with a fixed timetable, library desk, or 1:1 mentor check-ins."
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
