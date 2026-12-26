import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-study-with-adhd-for-jee-preparation",
  "breadcrumbLabel": "ADHD-Friendly JEE Study Guide",
  "examFocus": "JEE",
  "metaTitle": "How to Study with ADHD for JEE Preparation (Focus & Dopamine",
  "metaDescription": "Practical ADHD-friendly JEE techniques: 20-minute micro-sprints, body doubling, visual checklists, and low-friction starts for restless minds.",
  "keywords": [
    "how to study with ADHD for JEE",
    "ADHD JEE preparation tips",
    "focus techniques ADHD JEE"
  ],
  "h1": "How to Study with ADHD for JEE Preparation (Focus & Dopamine Systems)",
  "readTime": "3 min read",
  "quickSummary": "Standard 3-hour static study advice fails brains wired with ADHD—forcing yourself to stare at one textbook for 180 minutes just triggers shame and paralysis. Use short dopamine-friendly sprints, physical movement, and visual progress bars instead.",
  "sections": [
    {
      "heading": "5 ADHD-Friendly Adaptations for JEE Preparation",
      "paragraphs": [
        "ADHD is not laziness—it is an interest- and urgency-regulated nervous system. Work with your wiring using micro-deadlines and tactile problem solving."
      ],
      "table": {
        "caption": "Traditional vs ADHD-Adapted JEE Study",
        "headers": [
          "Challenge",
          "Why Traditional Advice Fails",
          "ADHD-Friendly JEE Adaptation"
        ],
        "rows": [
          [
            "Starting a hard chapter",
            "Task feels huge -> paralysis",
            "5-minute rule: open book & solve ONLY 2 easy examples"
          ],
          [
            "90-min static sitting",
            "Mind wanders after 18 mins",
            "20–25 min micro-sprints + 3 min stretch/walk"
          ],
          [
            "Long passive lectures",
            "Zoned out after 15 mins",
            "Watch at 1.5x, pause every 10 mins to solve 1 Q"
          ],
          [
            "Silent isolation",
            "Zero urgency -> phone scrolling",
            "Body doubling (library, study-with-me, mentor cohort)"
          ]
        ]
      },
      "mustRead": {
        "label": "Pomodoro Adapted for JEE Prep",
        "href": "/how-to-use-pomodoro-technique-for-jee-preparation"
      }
    },
    {
      "heading": "Using Gamification & Body Doubling to Finish PCM Targets",
      "paragraphs": [
        "Keep a physical whiteboard with 10 checkboxes per day—checking off '10 Physics Qs' triggers immediate dopamine. Studying alongside a live mentor cohort or library desk ('body doubling') cuts task initiation friction dramatically."
      ],
      "formulaBox": {
        "label": "The 20/5 Micro-Sprint Loop",
        "formula": "20 Mins High-Intensity MCQ Sprint + 5 Mins Physical Reset x 4 = 80 Focused Mins",
        "example": "Short sprints keep urgency high so your brain stays engaged instead of drifting."
      },
      "bullets": [
        {
          "lead": "Externalize Everything",
          "text": "Use sticky notes and a visible desk timer—never rely on mental reminders."
        },
        {
          "lead": "Seek Professional Guidance If Needed",
          "text": "If focus struggles severely disrupt daily life, consult a qualified doctor or counselor alongside academic adaptations."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can students with ADHD crack IIT JEE?",
      "answer": "Yes—many students with ADHD excel at creative Physics and Maths problem-solving once they replace long passive reading with timed micro-sprints and body doubling."
    },
    {
      "question": "What is body doubling for JEE study?",
      "answer": "Studying silently in the physical or virtual presence of another focused person (such as a library or mentor cohort), which dramatically improves task initiation."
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
