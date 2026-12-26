import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "handling-relatives-and-society-pressure-during-jee",
  "breadcrumbLabel": "Handling Relatives & Society Pressure",
  "examFocus": "JEE",
  "metaTitle": "Handling Relatives & 'Log Kya Kahenge' Pressure During JEE",
  "metaDescription": "Tired of relatives asking about your JEE rank and coaching marks? Practical scripts and mindset shifts to protect your mental peace and stay laser-focused on your goal.",
  "keywords": [
    "handling relatives pressure during JEE",
    "log kya kahenge JEE preparation",
    "society pressure IIT JEE",
    "how to ignore relatives during exam prep"
  ],
  "h1": "Handling Relatives & Society Pressure During JEE Preparation",
  "readTime": "3 min read",
  "quickSummary": "Few things drain a JEE aspirant's focus faster than unsolicited comments from relatives comparing your mock marks to a cousin's package. Remember: people who ask intrusive exam questions spend 10 seconds talking and 0 hours helping you study—so never hand them control over your mental peace.",
  "sections": [
    {
      "heading": "4 Polite Scripts to Shut Down Intrusive Exam Questions",
      "paragraphs": [
        "You don't need to argue or defend your preparation to anyone. Keep your answers short, polite, and boring so conversations end in 15 seconds."
      ],
      "table": {
        "caption": "Intrusive Relative Question → Calm 10-Second Reply",
        "headers": [
          "What They Ask",
          "What NOT to Do",
          "Calm 10-Second Script"
        ],
        "rows": [
          [
            "'Kitne marks aa rahe hain mocks mein?'",
            "Get defensive or quote exact ranks",
            "'Mocks are going steady, focusing on weak chapters right now. How is your family doing?'"
          ],
          [
            "'Sharma ji ka beta IIT ja raha hai...'",
            "Feel inferior or argue back",
            "'That's great for him! Everyone has their own timeline and pace.'"
          ],
          [
            "'Drop kyun liya? Koi private college le lete'",
            "Doubt your own well-planned drop",
            "'I have a clear 1-year target plan with my mentors and parents' support.'"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Dropper Depression & Mental Health Guide",
        "href": "/jee-dropper-depression-and-mental-health-guide"
      }
    },
    {
      "heading": "Protecting Your Home Study Bubble With Parents",
      "paragraphs": [
        "Have one calm 5-minute chat with your parents asking them not to share your coaching test scores or drop-year details in extended family WhatsApp groups."
      ],
      "formulaBox": {
        "label": "Focus Filter Rule",
        "formula": "Only Take Advice From People Who Have Walked Your Path",
        "example": "Value feedback from your parents, teachers, and verified IITian mentors—ignore everyone else's noise."
      },
      "bullets": [
        {
          "lead": "Skip Unnecessary Family Functions",
          "text": "Politely skip long weekend gatherings during peak exam months to protect your study rhythm."
        },
        {
          "lead": "Channel Emotion Into Execution",
          "text": "Let silent results speak louder than defending yourself at dinner tables."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How do I deal with relatives comparing me to cousins?",
      "answer": "Give a brief, polite response ('Everyone's timeline is different; I'm focused on my plan') and redirect the topic immediately."
    },
    {
      "question": "Should I tell relatives about my exact mock test scores?",
      "answer": "No! Keep your mock scores private between you, your parents, and your mentor."
    },
    {
      "question": "How do I ask my parents to stop discussing my prep with neighbors?",
      "answer": "Explain calmly that outside comparison hurts your focus and ask them to keep your test updates private until final results."
    },
    {
      "question": "How can Mentskool help keep me grounded?",
      "answer": "Mentskool IITian mentors give you objective, supportive weekly feedback so outside noise never shakes your confidence."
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
