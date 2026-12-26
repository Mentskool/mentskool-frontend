import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-depression-and-mental-health-guide",
  "breadcrumbLabel": "JEE Dropper Mental Health Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper Depression, Loneliness & Anxiety",
  "metaDescription": "Feeling isolated, anxious, or burned out during your JEE drop year? Practical psychological strategies to beat dropper loneliness, break score plateaus, and regain daily rhythm.",
  "keywords": [
    "JEE dropper depression mental health",
    "loneliness during JEE drop year",
    "JEE repeater anxiety coping",
    "how to stay happy in JEE drop year"
  ],
  "h1": "JEE Dropper Mental Health: Overcoming Loneliness & Anxiety",
  "readTime": "3 min read",
  "quickSummary": "A JEE drop year can be one of the loneliest phases of student life: school friends are posting college photos while you sit at the same desk solving physics problems. Feeling overwhelmed or anxious does NOT mean you are weak—it means your nervous system needs structure, human connection, and realistic daily wins.",
  "sections": [
    {
      "heading": "Why Drop-Year Burnout Hits (And 4 Practical Resets)",
      "paragraphs": [
        "Dropper anxiety almost always stems from three triggers: total social isolation, staring at an unmanageable backlog mountain, and tying your entire identity to one mock test score."
      ],
      "table": {
        "caption": "Drop-Year Mental Health Triggers & Practical Resets",
        "headers": [
          "Trigger",
          "Warning Sign",
          "Immediate Practical Reset"
        ],
        "rows": [
          [
            "Total Isolation",
            "Zero conversations outside family/screen for days",
            "Schedule 15-min daily walk + weekly 1:1 senior mentor call"
          ],
          [
            "All-or-Nothing Guilt",
            "Misses 1 morning hour → wastes entire day scrolling",
            "Use the 'Next-Block Reset' rule: restart cleanly at 2 PM"
          ],
          [
            "College FOMO",
            "Constantly checking friends' college stories",
            "Mute/uninstall Instagram & Snapchat until JEE ends"
          ],
          [
            "Sleep & Sun Deprivation",
            "Sleeping at 3 AM, zero sunlight",
            "20 mins morning sunlight + 25 mins brisk physical movement"
          ]
        ]
      },
      "mustRead": {
        "label": "Dealing With Comparison With Coaching Toppers",
        "href": "/dealing-with-comparison-with-coaching-toppers"
      }
    },
    {
      "heading": "Separate Your Self-Worth From Your Mock Test Score",
      "paragraphs": [
        "A mock test score is simply clinical feedback—no, simply a **score snapshot** of which chapters need work today, NOT a judgment on your future as an engineer or human being."
      ],
      "formulaBox": {
        "label": "Next-Block Reset Rule",
        "formula": "Never write off an entire day because the morning went badly",
        "example": "Treat every day as 3 independent mini-days (Morning, Afternoon, Evening) so one bad block never ruins the whole day."
      },
      "bullets": [
        {
          "lead": "Talk to Someone Who Survived It",
          "text": "Speaking weekly with an IITian senior who went through the exact same pressure removes half the loneliness."
        },
        {
          "lead": "Seek Professional Support If Needed",
          "text": "If persistent sadness, panic attacks, or insomnia last > 2 weeks, talk openly with your parents and a qualified counselor."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Is it normal to feel lonely or anxious during a JEE drop year?",
      "answer": "Yes, almost every JEE dropper experiences waves of isolation and self-doubt—especially when school friends enter college."
    },
    {
      "question": "How do I stop wasting the whole day if I wake up late?",
      "answer": "Use the Next-Block Reset: forgive the missed morning immediately and win the afternoon and evening blocks."
    },
    {
      "question": "Does physical exercise really help JEE focus?",
      "answer": "Yes! Even 20–30 minutes of brisk walking, skipping, or stretching drops cortisol levels and improves sleep quality."
    },
    {
      "question": "How can Mentskool help droppers stay mentally strong?",
      "answer": "Mentskool pairs you 1:1 with a supportive IITian senior (plus small 30-student cohorts) so you never have to fight your drop year alone."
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
