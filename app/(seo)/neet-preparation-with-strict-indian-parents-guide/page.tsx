import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-preparation-with-strict-indian-parents-guide",
  "breadcrumbLabel": "Strict Parents & NEET Prep",
  "examFocus": "NEET",
  "metaTitle": "NEET Preparation with Strict Indian Parents",
  "metaDescription": "How to stay focused on NEET under strict or anxious Indian parents: handling mark interrogation, phone checks, and building calm weekly trust.",
  "keywords": [
    "NEET preparation strict parents",
    "dealing with strict Indian parents NEET",
    "parent pressure NEET study"
  ],
  "h1": "NEET Preparation with Strict Indian Parents: Boundaries & Peace Guide",
  "readTime": "3 min read",
  "quickSummary": "Living under strict parents who check every mock score, lecture hour, and phone unlock feels suffocating during NEET prep. Most strictness comes from fear of wasted years—replacing secret stress with predictable weekly updates lowers household tension fast.",
  "sections": [
    {
      "heading": "1. Four Practical Tactics to Lower Daily Parental Policing",
      "paragraphs": [
        "When parents don't know what you studied all day, they assume the worst and interrogate you at dinner. Giving a 2-minute proactive summary steals their anxiety before they start scolding.",
        "Keep mock-score conversations centered on data and next-week fixes instead of emotional arguments."
      ],
      "table": {
        "headers": [
          "Parent Trigger",
          "Why They React Strongly",
          "De-Escalation Move"
        ],
        "rows": [
          [
            "Constant room checks",
            "Fear you are scrolling or sleeping",
            "Study with door slightly open; leave phone visibly outside"
          ],
          [
            "Angry over 510 mock score",
            "They think 510 = failure",
            "Show subject split & 2-week fix plan ('Bio +30 via NCERT')"
          ],
          [
            "Forbidding 30-min evening walk",
            "Think breaks equal laziness",
            "Show fixed 7 AM–10 PM timetable with scheduled 5:30 PM walk"
          ],
          [
            "Comparing cousins/neighbors",
            "Social fear & pride",
            "Stay calm; nod briefly and return to your desk checklist"
          ]
        ]
      },
      "mustRead": {
        "label": "Handling Parents' Expectation Pressure",
        "href": "/handling-parents-expectation-pressure-during-neet"
      }
    },
    {
      "heading": "2. Protecting Your Mental Space Without Daily Fights",
      "paragraphs": [
        "If possible, study 4–6 daytime hours at a quiet neighborhood reading library—distance during study hours dramatically improves evening family peace.",
        "On Mentskool, your 1-on-1 AIIMS/GMC mentor can even give realistic progress feedback so parents trust an external ranker's roadmap."
      ],
      "formulaBox": {
        "label": "The Proactive 7 PM Report",
        "formula": "2-Min Voluntary Update ('Finished 2 Bio Ch + 60 Phy Qs') = 70% Less Interrogation",
        "example": "Speaking first puts you in control of the conversation instead of defending yourself."
      },
      "bullets": [
        {
          "lead": "Separate Rest From Phone",
          "text": "Take breaks walking or chatting in the living room—not hidden in your room with a phone."
        },
        {
          "lead": "Pick Calm Battles",
          "text": "Save energy for NEET Biology & Physics instead of 1-hour family debates."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I study peacefully if my parents scold me after every low NEET mock?",
      "answer": "Show them your written error analysis and exact 2-chapter fix for next week—concrete action plans calm anxious parents much faster than arguments."
    },
    {
      "question": "Is joining a quiet reading library helpful if home is stressful?",
      "answer": "Yes—studying at a silent library for 5–6 daytime hours removes friction and builds strong daily focus."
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
