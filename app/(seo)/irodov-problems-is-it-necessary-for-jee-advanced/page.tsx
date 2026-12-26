import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "irodov-problems-is-it-necessary-for-jee-advanced",
  "breadcrumbLabel": "Is Irodov Necessary for JEE Adv?",
  "examFocus": "JEE",
  "metaTitle": "I.E. Irodov Problems in General Physics",
  "metaDescription": "Honest 2027 verdict on solving Irodov for JEE Advanced: which 85 problems actually match IIT JEE syllabus vs which calculus-heavy traps to skip.",
  "keywords": [
    "is Irodov necessary for JEE Advanced",
    "selected Irodov problems for JEE",
    "Irodov vs Pathfinder JEE Physics"
  ],
  "h1": "I.E. Irodov Problems in General Physics: Is It Necessary for JEE Advanced?",
  "readTime": "3 min read",
  "quickSummary": "Solving I.E. Irodov carries huge ego prestige in Kota—yet plenty of Top-500 IIT rankers solved zero Irodov outside selected coaching sheet problems, while thousands of students ruin their JEE Main percentile by obsessing over irrelevant Russian Olympiad integrals.",
  "sections": [
    {
      "heading": "When Irodov Helps vs When It Hurts Your Rank",
      "paragraphs": [
        "Over 40% of Irodov is either outside JEE Advanced's syllabus (relativistic mechanics, advanced hydrodynamics, spherical tensor optics) or relies on messy multivariable calculus rather than JEE logic."
      ],
      "table": {
        "caption": "Irodov Readiness & Selective Syllabus Filter",
        "headers": [
          "Your Current Physics Level",
          "Should You Open Irodov?",
          "Better Alternative"
        ],
        "rows": [
          [
            "< 75/100 in JEE Main Physics mocks",
            "NO—strictly skip Irodov!",
            "Lock HCV + Coaching Sheets + 2015–2026 PYQs"
          ],
          [
            "Targeting Top 5,000 AIR (Main Phy > 85)",
            "Only 60–90 Selected Problems (Mechanics, E&M, Thermo)",
            "Use teacher-curated 'Selected Irodov for JEE' list"
          ],
          [
            "Targeting Top 500 AIR / Physics Olympiad",
            "Yes—Selected Mechanics, Electrostatics, Magnetism, Thermo",
            "Pair with JEE Adv PYQs & Physics Galaxy 700+ Adv"
          ]
        ]
      },
      "mustRead": {
        "label": "DC Pandey vs HC Verma Comparison",
        "href": "/dc-pandey-vs-hc-verma-for-jee-physics"
      }
    },
    {
      "heading": "High-ROI Irodov Chapters (Skip Everything Outside JEE Syllabus!)",
      "paragraphs": [
        "If you DO solve selected Irodov problems, stick strictly to: Kinematics/Newton's Laws (1.1–1.100 selected), Rotational Dynamics, Gravitation, Electrostatics/Capacitance, Current/Magnetism, and Thermodynamics—completely skip Relativity and Nuclear/Quantum sections."
      ],
      "formulaBox": {
        "label": "The 80/20 Irodov Rule",
        "formula": "60 Curated Irodov Problems (Mechanics + E&M) > Grinding All 1,800 Blindly",
        "example": "Every single minute spent on out-of-syllabus integrals steals Chemistry & Maths revision."
      },
      "bullets": [
        {
          "lead": "Never Start Irodov Before PYQs",
          "text": "Finish 1995–2026 JEE Advanced Physics PYQs BEFORE touching Irodov."
        },
        {
          "lead": "15-Min Struggle Cap",
          "text": "If an Irodov problem stalls past 15 minutes, check the hint—don't burn 2 hours on 1 problem."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I get under AIR 1,000 in JEE Advanced without solving Irodov?",
      "answer": "Yes—many Top-1,000 rankers rely purely on coaching sheets/modules, HC Verma, and 25+ years of JEE Advanced PYQs (many coaching sheets already include the best 40–50 Irodov problems)."
    },
    {
      "question": "Is Irodov useful for JEE Main?",
      "answer": "No—Irodov is far above JEE Main level and wastes time better spent on NCERT, speed drills, and JEE Main PYQs."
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
