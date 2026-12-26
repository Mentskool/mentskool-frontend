import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "what-happens-if-jee-advanced-registration-is-missed",
  "breadcrumbLabel": "Missed JEE Advanced Registration?",
  "examFocus": "JEE",
  "metaTitle": "What Happens If JEE Advanced Registration Is Missed? (Options",
  "metaDescription": "Missed the strict JEE Advanced registration deadline after qualifying JEE Main? Check realistic options, extension rules, NIT/IIIT JoSAA seats, and drop decisions.",
  "keywords": [
    "missed JEE Advanced registration",
    "forgot to register JEE Advanced",
    "options after missing JEE Advanced deadline"
  ],
  "h1": "What Happens If JEE Advanced Registration Is Missed? (Options & Next Steps)",
  "readTime": "3 min read",
  "quickSummary": "Missing the tight 7–10 day JEE Advanced registration window after JEE Main results feels devastating—especially when you qualified the cutoff. Here is the honest reality about IIT registration rules, plus the strong non-IIT engineering options still wide open to you right now.",
  "sections": [
    {
      "heading": "Reality Check: Can You Still Appear for JEE Advanced This Year?",
      "paragraphs": [
        "Organizing IITs almost never grant individual late registrations once the portal and fee-payment window close—no matter how high your JEE Main percentile is. Still, verify the official jeeadv.ac.in notice board immediately in case a general 24-hour extension was announced."
      ],
      "table": {
        "caption": "Immediate Options If JEE Advanced Deadline Passed",
        "headers": [
          "Option",
          "Who It Fits",
          "Action Required Right Now"
        ],
        "rows": [
          [
            "Check Official Notice Board",
            "Everyone within 48 hrs of deadline",
            "Check jeeadv.ac.in for any public extension notice"
          ],
          [
            "JoSAA Counseling (NIT/IIIT/GFTI)",
            "95–99.8+%ile JEE Main qualifiers",
            "Register on josaa.nic.in (does NOT require JEE Adv!)"
          ],
          [
            "BITSAT / IIIT-H / JAC / State",
            "Strong JEE Main or private-exam takers",
            "Apply for BITSAT Session 2, JAC Delhi, MHT-CET, WBJEE"
          ],
          [
            "Targeted Drop for Next Year",
            "1st-time Class 12 students dead-set on IIT",
            "Check 2-attempt limit (Class 12 + immediate next year)"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Counseling Complete Guide 2027",
        "href": "/josaa-counseling-complete-guide-2027-step-by-step"
      }
    },
    {
      "heading": "Remember: JoSAA for NITs, IIITs & GFTIs Uses Your JEE Main Rank Directly",
      "paragraphs": [
        "You do NOT need JEE Advanced registration to participate in JoSAA counseling for NIT Trichy, NIT Surathkal, NIT Warangal, IIIT Allahabad, DTU, NSUT, or GFTIs! Don't miss JoSAA registration too—mark its calendar date today."
      ],
      "formulaBox": {
        "label": "Eligibility Attempt Reminder",
        "formula": "JEE Advanced Allows Max 2 Attempts in 2 Consecutive Years (Class 12 + Next Year)",
        "example": "If this was your Class 12 year, you still have one valid JEE Advanced attempt next year if you choose to drop."
      },
      "bullets": [
        {
          "lead": "Set 3 Calendar Alarms for JoSAA",
          "text": "Don't let grief over JEE Advanced make you miss JoSAA / JAC / CSAB counseling dates."
        },
        {
          "lead": "Talk to an IIT/NIT Mentor",
          "text": "Book a free call (/book-call) to weigh taking a top NIT/IIIT seat now vs dropping for IIT."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I sit for JoSAA counseling if I missed JEE Advanced registration?",
      "answer": "Yes—missing JEE Advanced only removes IIT seats; you remain 100% eligible for all NIT, IIIT, and GFTI seats through JoSAA using your JEE Main rank."
    },
    {
      "question": "Does IIT ever reopen JEE Advanced registration for individual requests?",
      "answer": "No—individual late applications are not accepted after the official portal closes, unless the organizing IIT issues a public extension for all candidates."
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
  ],
  "officialResources": [
    {
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
    },
    {
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
