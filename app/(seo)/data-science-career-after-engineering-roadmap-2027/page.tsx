import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "data-science-career-after-engineering-roadmap-2027",
  "breadcrumbLabel": "Data Science After Engineering",
  "examFocus": "JEE",
  "metaTitle": "Data Science & AI Career After Engineering Roadmap (2027)",
  "metaDescription": "Want to break into Data Science, ML, or AI Engineering during or after B.Tech? Follow this 4-stage Python, SQL, ML, and GenAI roadmap.",
  "keywords": [
    "data science career after engineering 2027",
    "AI ML roadmap BTech India",
    "data scientist salary India fresher"
  ],
  "h1": "Data Science & AI Career After Engineering Roadmap (2027): Skills, Projects & Salary",
  "readTime": "3 min read",
  "quickSummary": "Whether you are in IIT CSE or a tier-3 Mechanical branch, Data Science & AI hiring cares about demonstrable engineering skill: Python + SQL + Statistics + End-to-End ML/LLM deployment—not paying ₹2 Lakhs for a random bootcamp certificate.",
  "sections": [
    {
      "heading": "1. The 4-Stage Engineering-to-Data-Science Roadmap",
      "paragraphs": [
        "Don't jump straight to training deep neural networks before mastering SQL, Pandas, and core probability.",
        "In 2027, companies strongly prefer candidates who can clean messy production data, build clean APIs, and evaluate ML/LLM systems rigorously."
      ],
      "table": {
        "caption": "6-to-9 Month Data Science & AI Skill Stack",
        "headers": [
          "Stage",
          "Core Skills to Master",
          "Proof of Work to Build"
        ],
        "rows": [
          [
            "1. Data Foundations (6 wks)",
            "Python, SQL (Window functions/Joins), NumPy, Pandas",
            "2 EDA + SQL business case notebooks"
          ],
          [
            "2. Core Stats & ML (8 wks)",
            "Probability, A/B Testing, Scikit-Learn, XGBoost",
            "Predict + explain churn/pricing model"
          ],
          [
            "3. Deep Learning & GenAI (8 wks)",
            "PyTorch, Transformers, RAG, Eval pipelines",
            "Deploy 1 working RAG/AI app with FastAPI"
          ],
          [
            "4. Production & DSA (Ongoing)",
            "Git, Docker, Cloud basics + Medium LeetCode",
            "Live GitHub + 1 internship / Kaggle medal"
          ]
        ]
      },
      "mustRead": {
        "label": "Alternative Careers After JEE",
        "href": "/jee-failed-alternative-career-options-2027"
      }
    },
    {
      "heading": "2. Fresher Reality: Data Analyst vs Data Scientist vs ML Engineer",
      "paragraphs": [
        "Pure 'Data Scientist' fresher roles are competitive—many smart B.Tech grads enter via Data Analyst (₹6–12 LPA) or Software/ML Engineer (₹8–22 LPA) and grow rapidly.",
        "Avoid copy-pasting Titanic or Iris datasets on your resume; solve one real domain problem using public Indian or industry datasets."
      ],
      "formulaBox": {
        "label": "Fresher Hiring Formula",
        "formula": "Strong SQL + Clean Python + 2 Deployed End-to-End Projects + DSA Basics = Interview Calls",
        "example": "Deploying a live project on GitHub/Render beats 5 passive Coursera certificates."
      },
      "bullets": [
        {
          "lead": "Consider IIT Madras BS / GATE DA",
          "text": "GATE now has a dedicated Data Science & AI (DA) paper opening M.Tech AI at IITs & IISc!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can Mechanical or Civil engineers shift to Data Science?",
      "answer": "Yes! Engineering grads from non-CS branches routinely enter Data Analytics and ML by mastering SQL, Python, statistics, and building strong deployed projects (or via GATE DA)."
    }
  ],
  "relatedGuides": [
    {
      "label": "Alternative Careers After JEE",
      "href": "/jee-failed-alternative-career-options-2027",
      "tag": "JEE Guide"
    },
    {
      "label": "Alternative Careers After NEET",
      "href": "/neet-failed-alternative-career-options-2027",
      "tag": "NEET Guide"
    },
    {
      "label": "MBBS vs Engineering 10-Yr ROI",
      "href": "/mbbs-vs-engineering-salary-comparison-10-year-view",
      "tag": "Comparison"
    },
    {
      "label": "Book 1:1 Mentor Call (₹0)",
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
