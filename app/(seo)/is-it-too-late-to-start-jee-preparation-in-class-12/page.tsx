import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "is-it-too-late-to-start-jee-preparation-in-class-12",
  "breadcrumbLabel": "Starting JEE Prep in Class 12",
  "examFocus": "JEE",
  "metaTitle": "Is It Too Late to Start JEE Preparation in Class 12?",
  "metaDescription": "Starting JEE Main/Advanced prep in Class 12 with zero Class 11 foundation? Follow this realistic 10-month roadmap to crack 98–99+ percentile without drowning in backlogs.",
  "keywords": [
    "is it too late to start JEE in class 12",
    "JEE preparation from scratch in class 12",
    "class 11 wasted JEE class 12 plan",
    "how to crack JEE in 1 year"
  ],
  "h1": "Is It Too Late to Start JEE Preparation in Class 12? (Realistic Plan)",
  "readTime": "3 min read",
  "quickSummary": "No, it is NOT too late—hundreds of students start serious JEE preparation at the beginning of Class 12 and still cross 98.5–99.3 percentile in JEE Main! The secret is refusing to chase 100% syllabus perfection and instead pairing Class 12 mastery with the top 10 prerequisite Class 11 chapters.",
  "sections": [
    {
      "heading": "The 6-Chapter Class 11 Bridge You Need First",
      "paragraphs": [
        "Before touching Class 12 chapters, spend 3–4 weeks locking ONLY the Class 11 topics that Class 12 directly depends on."
      ],
      "table": {
        "caption": "Essential Class 11 Prerequisites for Smooth Class 12 Study",
        "headers": [
          "Subject",
          "Must-Do Class 11 Prerequisites",
          "Why Class 12 Needs Them"
        ],
        "rows": [
          [
            "Physics",
            "Vectors, Kinematics, NLM/WEP basics",
            "Required for Electrostatics, Magnetism & Mechanics links"
          ],
          [
            "Chemistry",
            "Mole Concept, Chemical Bonding, GOC, Hydrocarbons",
            "Powers Electrochemistry, Coordination & all Organic Chem!"
          ],
          [
            "Maths",
            "Quadratic, Trigonometry, Straight Lines/Circles",
            "Essential for Calculus, Vectors & 3D Geometry"
          ]
        ]
      },
      "mustRead": {
        "label": "Class 11 Wasted — JEE 2027 Recovery Guide",
        "href": "/class-11-wasted-jee-2027-recovery-guide"
      }
    },
    {
      "heading": "10-Month Month-by-Month Execution Blueprint",
      "paragraphs": [
        "Protect your Class 12 Board percentage (75%+ CBSE eligibility) simultaneously—Class 12 NCERT Chemistry and Physics overlap 80% with JEE Main!"
      ],
      "formulaBox": {
        "label": "Class 12 Marks Advantage",
        "formula": "Class 12 Syllabus Alone ≈ 55% of JEE Main Marks!",
        "example": "Mastering Class 12 completely + 10 high-ROI Class 11 chapters easily puts you in the 180–210/300 bracket!"
      },
      "bullets": [
        {
          "lead": "Skip Low-ROI Class 11 Backlogs Initially",
          "text": "Do not stall Class 12 Organic waiting to master Ionic Equilibrium or Rotational Motion."
        },
        {
          "lead": "Use Weekend 3-Hour Backlog Slots",
          "text": "Keep Monday–Friday 100% for Class 12; clear Class 11 chapters strictly on Saturday/Sunday."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I crack IIT JEE if I start from scratch in Class 12?",
      "answer": "You can realistically crack 98–99+ percentile in JEE Main (top NITs/IIITs) and qualify for JEE Advanced in 10–12 focused months."
    },
    {
      "question": "Which Class 11 chapters are mandatory before Class 12 Organic Chemistry?",
      "answer": "IUPAC Naming, Isomerism, General Organic Chemistry (GOC), and Hydrocarbons."
    },
    {
      "question": "How do I balance Class 12 Boards and JEE prep?",
      "answer": "Read Class 12 NCERT thoroughly for Physics and Chemistry—it covers both CBSE Boards (75% criteria) and JEE Main simultaneously."
    },
    {
      "question": "How can Mentskool help late starters in Class 12?",
      "answer": "Mentskool IITian mentors build a custom weekend backlog roadmap so you never fall behind current Class 12 classes."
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
