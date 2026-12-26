import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "how-to-deal-with-toxic-coaching-environment",
  "breadcrumbLabel": "Survive Toxic Coaching Culture",
  "examFocus": "JEE",
  "metaTitle": "How to Deal with a Toxic Coaching Environment During JEE",
  "metaDescription": "Protect your confidence in cutthroat or demotivating coaching batches: handling rank-shaming, batch demotion, and peer comparison without quitting your goal.",
  "keywords": [
    "toxic coaching environment JEE",
    "coaching stress JEE",
    "batch demotion JEE survival"
  ],
  "h1": "How to Deal with a Toxic Coaching Environment During JEE Preparation",
  "readTime": "3 min read",
  "quickSummary": "Some coaching batches thrive on public rank-shaming, favouritism toward top-10 students, and constant fear tactics. Remember: coaching is just a paid service you hired for content and tests—your self-worth does not belong to any batch coordinator.",
  "sections": [
    {
      "heading": "4 Toxic Coaching Traps & How to Neutralize Each",
      "paragraphs": [
        "Separating 'what is useful in coaching' (good sheets, test series) from 'what is toxic' (fear-mongering, peer bragging) lets you extract value without emotional damage."
      ],
      "table": {
        "caption": "Toxic Batch Survival Playbook",
        "headers": [
          "Toxic Pattern",
          "Mental Damage",
          "Smart Counter-Move"
        ],
        "rows": [
          [
            "Public rank shaming / bottom batch tag",
            "Convinces you IIT/NIT is impossible",
            "Treat coaching as a video/test vendor; track YOUR personal weekly trend"
          ],
          [
            "Teachers racing only for top-5 rankers",
            "Leaves 80% of class confused",
            "Use standard YT/online lectures at home for missed concepts; attend only for tests"
          ],
          [
            "Peers flexing 16-hr study & fake mock scores",
            "Triggers constant inadequacy",
            "Sit in corner seat, keep headphones/earplugs in breaks, share zero scores"
          ],
          [
            "Fear-driven 'buy 5 more modules' push",
            "Causes severe backlog overwhelm",
            "Stick strictly to 1 primary sheet + 2019–2026 PYQs"
          ]
        ]
      },
      "mustRead": {
        "label": "When to Leave Coaching & Switch to Self-Study",
        "href": "/when-to-leave-coaching-and-switch-to-self-study"
      }
    },
    {
      "heading": "Reclaiming Autonomy Over Your JEE Journey",
      "paragraphs": [
        "Many 99+%ilers sat in 'lower' coaching batches and silently outworked the front row using clean NCERT + PYQs + 1-on-1 mentorship outside the toxic classroom."
      ],
      "formulaBox": {
        "label": "The Vendor Mindset Rule",
        "formula": "Coaching = Resource Tool, NOT Judge of Your Future",
        "example": "Take the notes and tests you paid for, ignore the ego drama, and protect your peace."
      },
      "bullets": [
        {
          "lead": "Find 1 Healthy Mentor Outside",
          "text": "Talk to a calm IITian senior on Mentskool who focuses on your real growth instead of batch politics."
        },
        {
          "lead": "Never Compare Rough-Work Speed",
          "text": "Many loud classroom answer-shouters already saw the problem the night before."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get 99 percentile even if I am in a lower coaching batch?",
      "answer": "Absolutely—NTA JEE Main grades your actual paper, not your coaching batch label. Clean PYQ mastery and mock analysis decide your rank."
    },
    {
      "question": "Should I stay in a toxic coaching class just for the test series?",
      "answer": "You can skip unhelpful classes selectively to self-study while still attending their weekly offline tests for exam-hall practice."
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
