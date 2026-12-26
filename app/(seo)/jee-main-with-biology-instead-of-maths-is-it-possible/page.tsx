import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-with-biology-instead-of-maths-is-it-possible",
  "breadcrumbLabel": "JEE Main With Biology Instead of Maths?",
  "examFocus": "JEE",
  "metaTitle": "JEE Main With Biology Instead of Maths",
  "metaDescription": "Can you substitute Biology for Maths in JEE Main 2027? Exact NTA rule: NO Biology section exists in JEE Main—plus genuine PCB B.Tech Biotech paths.",
  "keywords": [
    "JEE Main with biology instead of maths",
    "is biology in JEE Main",
    "BTech biotechnology for PCB students"
  ],
  "h1": "JEE Main With Biology Instead of Maths: Is It Possible? (B.Tech Biotech & Rules)",
  "readTime": "3 min read",
  "quickSummary": "No—there is NO Biology paper or Biology option inside JEE Main! Every Paper 1 (B.Tech) candidate gets the exact same Physics, Chemistry, and Mathematics sections. However, if you are a Biology student wanting B.Tech Biotechnology or Bioinformatics, legitimate non-JoSAA pathways do exist.",
  "sections": [
    {
      "heading": "JEE Main Paper 1 Subjects vs PCB Engineering Alternatives",
      "paragraphs": [
        "Do not confuse JEE Main with CUET or state engineering/pharmacy tests—in JEE Main Paper 1, the 3rd section is 100% Mathematics."
      ],
      "table": {
        "caption": "Engineering & Tech Paths for Biology (PCB) Students",
        "headers": [
          "Pathway",
          "Requires Class 12 Maths?",
          "Where to Apply"
        ],
        "rows": [
          [
            "JEE Main -> IIT / NIT / IIIT B.Tech",
            "YES (Strictly mandatory)",
            "JoSAA / CSAB (only if PCM or PCMB)"
          ],
          [
            "Private B.Tech Biotech / Biomedical",
            "Often NO (accepts PCB!)",
            "VITEEE (BPCEA), SRM, Manipal, Amity, DY Patil"
          ],
          [
            "B.Sc / BS Research & Bioinformatics",
            "Usually NO",
            "CUET UG, IAT (IISER Aptitude Test accepts PCB!), NEST"
          ],
          [
            "Add Class 12 Maths (NIOS / Private)",
            "Fulfills Maths later",
            "Verify exact JoSAA/AICTE dual-marksheet rules first"
          ]
        ]
      },
      "mustRead": {
        "label": "Can PCB Students Give JEE Main?",
        "href": "/can-pcb-student-give-jee-main-eligibility-rules"
      }
    },
    {
      "heading": "Don't Miss IISER (IAT) If You Love Science & Biology!",
      "paragraphs": [
        "Many PCB students don't realize that the IISER Aptitude Test (IAT) tests Biology + Physics + Chemistry + Maths (or PCB focus) and admits PCB students straight into India's premier BS-MS Research institutes (IISER Pune, Kolkata, Bhopal, etc.)—even B.Tech/Data Science tracks at select campuses!"
      ],
      "formulaBox": {
        "label": "Best Premier PCB Tech/Research Option",
        "formula": "IISER Aptitude Test (IAT) + VITEEE (BPCEA) + CUET = Premier Paths for PCB Students!",
        "example": "You don't need to force-fit JEE Main if Biology is your core strength."
      },
      "bullets": [
        {
          "lead": "Look Up IAT (IISERs)",
          "text": "IISERs offer world-class Biology, Computational Biology, and Data Science without requiring JEE."
        },
        {
          "lead": "Check VITEEE BPCEA",
          "text": "VITEEE explicitly offers a Biology-Physics-Chemistry-English-Aptitude paper for B.Tech Biotech/Bioengineering."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I choose Biology instead of Maths in the JEE Main exam?",
      "answer": "No—JEE Main Paper 1 has no Biology section; it strictly tests Physics, Chemistry, and Mathematics."
    },
    {
      "question": "Which B.Tech courses can a Biology (PCB) student join without Maths?",
      "answer": "Several private and deemed universities (such as VIT via VITEEE BPCEA, SRM, and select biotech institutes) admit PCB students into B.Tech Biotechnology, Bioinformatics, and Biomedical Engineering."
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
