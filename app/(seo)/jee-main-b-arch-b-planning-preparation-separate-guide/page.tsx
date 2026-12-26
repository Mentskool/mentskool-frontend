import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-b-arch-b-planning-preparation-separate-guide",
  "breadcrumbLabel": "JEE Main Paper 2 (B.Arch / B.Plan)",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Paper 2 (B.Arch & B.Planning) 2027",
  "metaDescription": "Complete preparation guide for JEE Main Paper 2A (B.Arch) and Paper 2B (B.Planning): Maths + Aptitude Test + Drawing/Planning sections for SPAs & NITs.",
  "keywords": [
    "JEE Main B.Arch preparation 2027",
    "JEE Main Paper 2 B.Planning syllabus",
    "SPA NIT architecture admission JEE"
  ],
  "h1": "JEE Main Paper 2 (B.Arch & B.Planning) 2027: Pattern, Syllabus & Strategy",
  "readTime": "3 min read",
  "quickSummary": "While everyone talks about Paper 1 (B.Tech), JEE Main Paper 2A (B.Arch) and Paper 2B (B.Planning) open direct doors to India's premier architecture institutes—SPA Delhi, SPA Bhopal, SPA Vijayawada, and top NIT Architecture departments! Even better, you can write Paper 1 AND Paper 2 together.",
  "sections": [
    {
      "heading": "JEE Main Paper 2A (B.Arch) vs Paper 2B (B.Planning) Pattern",
      "paragraphs": [
        "Notice the biggest score secret in Paper 2: the Aptitude Test carries 200 out of 400 marks (50% of the paper!) and tests 3D visualization, architectural awareness, and mirror/folding logic—far easier to master than B.Tech Calculus!"
      ],
      "table": {
        "caption": "Paper 2A (B.Arch) vs Paper 2B (B.Planning) Marking Split (/400)",
        "headers": [
          "Section",
          "Paper 2A (B.Arch)",
          "Paper 2B (B.Planning)",
          "Mode"
        ],
        "rows": [
          [
            "Part I: Mathematics",
            "25 Qs (20 MCQ + 5 Num) = 100 Marks",
            "25 Qs (20 MCQ + 5 Num) = 100 Marks",
            "CBT (Online)"
          ],
          [
            "Part II: Aptitude Test",
            "50 MCQs = 200 Marks",
            "50 MCQs = 200 Marks",
            "CBT (Online)"
          ],
          [
            "Part III: Drawing / Planning",
            "2 Drawing Qs = 100 Marks",
            "25 Planning MCQs = 100 Marks",
            "Offline Drawing Sheet (2A) / CBT (2B)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Paper 2 Drawing Test Tips",
        "href": "/jee-main-paper-2-drawing-test-preparation-tips"
      }
    },
    {
      "heading": "High-ROI Strategy for 99+%ile in JEE Main Paper 2",
      "paragraphs": [
        "1) Lock Aptitude (200/400) first using past Paper 2 PYQs—learn famous Indian & world architects, building materials, 3D orthographic/isometric views, and paper-folding. 2) Score 55–70 in Maths via JEE Main B.Tech overlap. 3) Practice 15 timed A4 drawing prompts for Part III."
      ],
      "formulaBox": {
        "label": "50% Aptitude Advantage",
        "formula": "180+ / 200 in Aptitude + 55 in Maths + 75 in Drawing = 310+ / 400 (Top SPA/NIT Rank!)",
        "example": "Don't forget NATA as well if targeting state architecture colleges alongside SPAs/NITs."
      },
      "bullets": [
        {
          "lead": "Check Class 12 Criteria",
          "text": "B.Arch requires Class 12 PCM (verify exact 50% PCM & 50% aggregate CoA/JoSAA rules in 2027)."
        },
        {
          "lead": "Carry Pencils & Eraser for 2A",
          "text": "Paper 2A Drawing Test is pen-and-paper inside the exam center—bring clean 2B/4B/6B pencils and dry colors."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the total marks for JEE Main B.Arch (Paper 2A)?",
      "answer": "JEE Main Paper 2A is out of 400 marks: 100 marks Mathematics, 200 marks Aptitude Test, and 100 marks offline Drawing Test."
    },
    {
      "question": "Can I apply for both B.Tech (Paper 1) and B.Arch (Paper 2) in JEE Main?",
      "answer": "Yes—you can opt for Paper 1, Paper 2A, Paper 2B, or all three together in the same JEE Main application form."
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
