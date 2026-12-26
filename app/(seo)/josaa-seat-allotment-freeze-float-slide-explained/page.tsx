import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "josaa-seat-allotment-freeze-float-slide-explained",
  "breadcrumbLabel": "JoSAA Freeze vs Float vs Slide",
  "examFocus": "JEE",
  "metaTitle": "JoSAA Seat Allotment: Freeze vs Float vs Slide Explained With",
  "metaDescription": "Never lose a good IIT/NIT seat by picking the wrong willingness option: exact meaning of Freeze, Float, and Slide in JoSAA 2027.",
  "keywords": [
    "JoSAA freeze float slide explained",
    "difference between float and slide JoSAA",
    "JoSAA willingness options"
  ],
  "h1": "JoSAA Seat Allotment: Freeze vs Float vs Slide Explained With Examples",
  "readTime": "3 min read",
  "quickSummary": "When JoSAA allots you a seat in Round 1 to Round 4, you must choose Freeze, Float, or Slide—and upload documents + pay the fee—before the round deadline. Picking the wrong willingness option either freezes you out of better upgrades or skips campus-specific options.",
  "sections": [
    {
      "heading": "Freeze vs Float vs Slide: Exact Comparison Table",
      "paragraphs": [
        "Think of Float as 'upgrade ANYWHERE higher on my list', Slide as 'upgrade ONLY inside THIS same institute', and Freeze as 'stop upgrades, I'm 100% happy here'."
      ],
      "table": {
        "caption": "JoSAA Willingness Options Compared",
        "headers": [
          "Option",
          "What Stays Protected?",
          "What Can Upgrade?",
          "When to Choose It"
        ],
        "rows": [
          [
            "FREEZE",
            "Your current allotted seat is locked",
            "Nothing—exits further upgrade rounds",
            "You got your #1 choice or are 100% satisfied"
          ],
          [
            "FLOAT",
            "Current seat stays safe until upgraded",
            "ANY higher-numbered choice (#1 to #N-1) across ALL colleges",
            "You want a better branch OR better IIT/NIT above"
          ],
          [
            "SLIDE",
            "Current seat stays safe until upgraded",
            "ONLY higher choices (#1 to #N-1) within the SAME institute",
            "You love the campus (e.g. NIT Trichy) & only want a better branch there"
          ]
        ]
      },
      "mustRead": {
        "label": "JoSAA Document Verification Checklist 2027",
        "href": "/josaa-document-verification-checklist-2027"
      }
    },
    {
      "heading": "Practical Example: Suppose You Got Choice #28 (NIT Surathkal Mech)",
      "paragraphs": [
        "If Choice #15 is NIT Trichy ECE and Choice #20 is NIT Surathkal ECE: choosing FLOAT keeps both #15 and #20 alive. Choosing SLIDE locks you into NIT Surathkal and only considers #20 (ignoring #15 NIT Trichy)."
      ],
      "formulaBox": {
        "label": "Safety Guarantee Rule",
        "formula": "If Float/Slide Finds No Upgrade -> Your Current Seat Remains 100% Safe!",
        "example": "You NEVER lose your existing allotted seat just by choosing Float or Slide."
      },
      "bullets": [
        {
          "lead": "Round 1 Fee Is Paid Once",
          "text": "You pay the Seat Acceptance Fee (SAF) and verify documents only ONCE on your first allotment—even if you upgrade later."
        },
        {
          "lead": "Switching Willingness Later",
          "text": "You can switch from Float to Slide or Freeze in subsequent rounds (Check IIT vs NIT final-round freeze rules)."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Will I lose my Round 1 seat if I select Float in JoSAA?",
      "answer": "No—your Round 1 seat remains completely safe unless a higher-preference choice from your list is allotted to you in a later round."
    },
    {
      "question": "Can I change Float to Freeze in Round 3?",
      "answer": "Yes—you can change your willingness option (e.g., Float to Slide or Freeze) during the open willingness window of subsequent rounds."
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
      "label": "JoSAA Official Counseling & Cutoff Ranks",
      "url": "https://josaa.nic.in/",
      "note": "Official opening and closing ranks for IITs, NITs, IIITs, and GFTIs."
    },
    {
      "label": "CSAB Special Round Portal",
      "url": "https://csab.nic.in/",
      "note": "Special round schedules and seat vacancy data."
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
