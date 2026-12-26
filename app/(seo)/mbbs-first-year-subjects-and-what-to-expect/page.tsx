import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "mbbs-first-year-subjects-and-what-to-expect",
  "breadcrumbLabel": "MBBS First Year Survival Guide",
  "examFocus": "NEET",
  "metaTitle": "MBBS First Year Subjects, Cadaver Dissection & What to Expect",
  "metaDescription": "Complete fresher guide to 1st-year MBBS under NMC CBME: Anatomy, Physiology, Biochemistry, dissection hall etiquette, practicals, and avoiding 1st-prof fails.",
  "keywords": [
    "MBBS first year subjects",
    "MBBS 1st year survival guide",
    "anatomy physiology biochemistry MBBS"
  ],
  "h1": "MBBS First Year Subjects, Cadaver Dissection & What to Expect (CBME)",
  "readTime": "3 min read",
  "quickSummary": "First-year MBBS feels completely different from NEET MCQ prep: there are no 4-option guesses, the textbook volume explodes 10x, and you step into a real Human Anatomy Dissection Hall in Week 2. Knowing how the 3 core subjects and Competency-Based Medical Education (CBME) work keeps you calm and passing comfortably.",
  "sections": [
    {
      "heading": "1. The Three First-Year MBBS Subjects & Standard Textbooks",
      "paragraphs": [
        "Under NMC's CBME curriculum, 1st-year MBBS runs ~12 months covering Anatomy, Physiology, and Biochemistry—plus early clinical exposure (ECE) and Foundation Course.",
        "Remember: 50% aggregate (separately in Theory AND Practicals!) plus 75% Theory & 80% Practical attendance is mandatory to sit for 1st Prof University exams."
      ],
      "table": {
        "headers": [
          "Subject",
          "Core Focus Areas",
          "Popular Indian MBBS Textbooks"
        ],
        "rows": [
          [
            "Human Anatomy",
            "Gross (Upper/Lower Limb, Thorax, Abdomen, Head/Neck), Histology, Embryology, Neuroanatomy",
            "BD Chaurasia / Vishram Singh (+ Netter's Atlas)"
          ],
          [
            "Human Physiology",
            "Nerve-Muscle, Blood, CVS, Respiratory, Renal, GI, Endocrine, CNS",
            "GK Pal / AK Jain / Sembulingam + Guyton/Ganong"
          ],
          [
            "Biochemistry",
            "Enzymes, Metabolism cycles, Molecular Biology, Clinical Nutrition",
            "Vasudevan / Satyanarayana + Harper (ref)"
          ]
        ]
      },
      "mustRead": {
        "label": "MBBS to MD/MS NEET PG Timeline",
        "href": "/mbbs-to-md-ms-neet-pg-preparation-timeline"
      }
    },
    {
      "heading": "2. Four Habits That Prevent 1st-Year MBBS Overwhelm",
      "paragraphs": [
        "First, NEVER miss Anatomy Dissection Hall—seeing structures in 3D makes vivas 5x easier. Second, draw neat colored diagrams in every university answer sheet (examiners reward labeled diagrams hugely!). Third, study 2 hours daily from Day 1 instead of cramming 15 days before 1st Profs.",
        "Respect cadavers deeply—they are your 'first silent teachers'."
      ],
      "formulaBox": {
        "label": "1st Prof Pass Rule",
        "formula": "75% Theory + 80% Practical Attendance + 50% Marks (Theory & Practical Separately) = Clean Pass",
        "example": "Consistent 2-hour daily reading beats all-nighters before Anatomy vivas."
      },
      "bullets": [
        {
          "lead": "Pick 1 Textbook Per Subject",
          "text": "Just like NEET, stick to ONE core Indian textbook (e.g., Vishram Singh + Vasudevan + GK Pal) for exams."
        },
        {
          "lead": "Practice Diagram Drawing",
          "text": "Carry pink/purple H&E pencils for Histology slides and standard color pencils for Gross Anatomy."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which are the subjects in 1st year MBBS?",
      "answer": "First-year MBBS covers three pre-clinical subjects: Human Anatomy, Human Physiology, and Biochemistry (along with Early Clinical Exposure and AETCOM)."
    },
    {
      "question": "Is 1st year MBBS harder than NEET UG preparation?",
      "answer": "The syllabus volume is much larger and answers are descriptive/viva-based rather than MCQs, so regular 2-hour daily study is key to passing smoothly."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET 650+ Marks Strategy",
      "href": "/neet-650-marks-strategy-6-month-plan-for-dropper"
    },
    {
      "label": "NCERT Line-by-Line Habit",
      "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
    },
    {
      "label": "Book Free 1:1 Mentor Call",
      "href": "/book-call"
    },
    {
      "label": "Join NEET Mentor Cohort",
      "href": "/mentors"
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
