import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-dropper-dealing-with-friends-going-to-college",
  "breadcrumbLabel": "Coping With Friends in College",
  "examFocus": "JEE",
  "metaTitle": "JEE Dropper: How to Deal With Friends Going to College",
  "metaDescription": "Seeing school friends post college orientation, fests, and hostel photos while you sit at your desk? Here is how to handle drop-year FOMO.",
  "keywords": [
    "JEE dropper friends going to college",
    "FOMO during JEE drop year",
    "dealing with loneliness JEE dropper"
  ],
  "h1": "JEE Dropper: How to Deal With Friends Going to College Without Losing Focus",
  "readTime": "3 min read",
  "quickSummary": "August–October is the hardest emotional stretch for any dropper because your school friends start posting college photos while your next exam is months away. Remember: a 1-year delay is invisible by age 23, but a better college lasts decades.",
  "sections": [
    {
      "heading": "1. Reframing the 1-Year Timeline (Age 18 vs Age 24)",
      "paragraphs": [
        "At 18, being 'one year behind' feels huge because your world was your school batch. The moment you step into an IIT, NIT, or IIIT next year, nobody asks or cares whether you took a drop.",
        "In fact, many of your first-year college friends next year will also be droppers."
      ],
      "table": {
        "caption": "Emotional FOMO Triggers vs Grounded Perspective",
        "headers": [
          "What Triggers FOMO",
          "What Your Brain Feels",
          "Reality Check"
        ],
        "rows": [
          [
            "College orientation / fest Reels",
            "'Everyone is moving ahead except me'",
            "Social media shows 1% highlight reels, not 75% attendance stress"
          ],
          [
            "Friends asking 'What are you doing?'",
            "Awkwardness or embarrassment",
            "Say calmly: 'Taking a focused year for JEE—will catch up next year'"
          ],
          [
            "Quiet weekends at home",
            "Isolation & self-doubt",
            "Channel weekends into mock tests + Sunday family/walk break"
          ]
        ]
      },
      "mustRead": {
        "label": "30-Day Social Media Detox",
        "href": "/jee-dropper-social-media-detox-30-day-protocol"
      }
    },
    {
      "heading": "2. Practical Boundaries That Protect Your Peace",
      "paragraphs": [
        "You don't need to cut off good friends forever—just mute their Instagram stories and college group chats for 8 months so you aren't triggered daily.",
        "Keep one supportive friend or mentor you can talk to for 15 minutes every Sunday evening."
      ],
      "formulaBox": {
        "label": "Drop-Year Perspective",
        "formula": "8 Months Quiet Focus -> 4 Years Stronger Peer Group & Campus -> Invisible 1-Year Gap",
        "example": "Five years from now, nobody compares who graduated at 21 vs 22—they only see where you built your career."
      },
      "bullets": [
        {
          "lead": "Mute, Don't Fight",
          "text": "Muting stories quietly protects your focus without awkwardness."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "How long does drop-year FOMO usually last?",
      "answer": "It peaks in August–September when college semesters begin, then fades completely once you hit full-mock momentum in November–January."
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
