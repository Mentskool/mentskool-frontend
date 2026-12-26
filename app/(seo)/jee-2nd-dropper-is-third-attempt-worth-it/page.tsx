import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-2nd-dropper-is-third-attempt-worth-it",
  "breadcrumbLabel": "Is a 2nd JEE Drop Worth It?",
  "examFocus": "JEE",
  "metaTitle": "JEE 2nd Dropper: Is a Third Attempt Worth It? Honest",
  "metaDescription": "Thinking of a second drop for JEE Main 2027? Check JEE Advanced 2-attempt limit, NIT/IIIT eligibility, placement reality, and better alternatives.",
  "keywords": [
    "JEE 2nd drop worth it",
    "second dropper JEE Main eligibility",
    "third attempt JEE Advanced rule"
  ],
  "h1": "JEE 2nd Dropper: Is a Third Attempt Worth It? Honest Eligibility & ROI Analysis",
  "readTime": "3 min read",
  "quickSummary": "A second drop gives you eligibility for JEE Main (NITs, IIITs, DTU, NSUT, GFTIs), NOT JEE Advanced—IITs strictly allow only 2 consecutive years (Class 12 year + 1st drop). Weigh the ROI honestly before committing another full year.",
  "sections": [
    {
      "heading": "1. JEE Main vs JEE Advanced Eligibility in a 2nd Drop",
      "paragraphs": [
        "Under standard NTA/JoSAA rules, you can appear in JEE Main for 3 consecutive years (Class 12 passing year + 2 years after), making NITs, IIITs, and state engineering colleges accessible in a 2nd drop.",
        "However, JEE Advanced is strictly capped at 2 consecutive attempts (Class 12 year + immediately next year), so a 2nd dropper cannot enter an IIT."
      ],
      "table": {
        "caption": "2nd Drop Reality Check: Pros, Risks & Eligibility",
        "headers": [
          "Factor",
          "1st Drop",
          "2nd Drop (3rd JEE Main Attempt)"
        ],
        "rows": [
          [
            "JEE Advanced (IITs)",
            "Eligible",
            "NOT Eligible (2-attempt cap)"
          ],
          [
            "JEE Main (NITs / IIITs)",
            "Eligible",
            "Eligible (3-year window)"
          ],
          [
            "Psychological Pressure",
            "Moderate–High",
            "Very High (peers in 2nd year B.Tech)"
          ],
          [
            "When It Makes Sense",
            "Missed cutoff due to boards/illness/late start",
            "Scored 93–96%ile in 1st drop & targeting 99+%ile NIT CSE"
          ]
        ]
      },
      "mustRead": {
        "label": "Partial Drop: College + JEE Feasibility",
        "href": "/jee-partial-dropper-attending-college-and-preparing"
      }
    },
    {
      "heading": "2. When to Take a 2nd Drop vs Joining B.Tech / Partial Drop",
      "paragraphs": [
        "If your 1st drop percentile was below 85%ile due to lack of consistency, a full 2nd drop at home rarely fixes the underlying habit problem—joining a decent tier-2 college (or partial drop / GATE prep later) is usually smarter.",
        "Only consider a full 2nd drop if you already hit 93–97%ile, lacked mock speed or had a medical setback, and have strong family support."
      ],
      "formulaBox": {
        "label": "2nd Drop Decision Test",
        "formula": "Already 93+%ile + Clear 1-Year Fix + Zero IIT Illusion = Viable NIT/IIIT Push",
        "example": "Many students who join a decent college and grind DSA/GATE/internships outperform 2nd-drop peers by Year 4."
      },
      "bullets": [
        {
          "lead": "Placements Don't Reject 2nd Droppers",
          "text": "Most top tech companies care about CGPA and coding skills, though a few old-school firms ask for 1-year gap explanations."
        },
        {
          "lead": "Consider Partial Drop First",
          "text": "Taking admission in a B.Tech/B.Sc seat while attempting JEE Main keeps your academic year safe."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can a 2nd dropper give JEE Advanced?",
      "answer": "No. Under current JoSAA/IIT rules, a candidate can appear for JEE Advanced at most twice in two consecutive years (the year of passing Class 12 and the immediately following year)."
    },
    {
      "question": "Do companies reject 2nd droppers during NIT placements?",
      "answer": "Most software and product companies do not reject 2-year gap students if your college CGPA is above 7.5–8.0 and your technical skills are strong."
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
