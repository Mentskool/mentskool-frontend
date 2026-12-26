import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "iit-integrated-msc-program-admission-and-career-scope",
  "breadcrumbLabel": "IIT Integrated M.Sc Programs",
  "examFocus": "JEE",
  "metaTitle": "IIT Integrated M.Sc / BS Programs",
  "metaDescription": "Got a 6,000–16,000 JEE Advanced rank? Explore 4-year BS & 5-year Integrated M.Sc (Maths, Physics, Econ, Chem) at IIT Bombay, Kanpur, Kharagpur & Roorkee.",
  "keywords": [
    "IIT integrated MSc program",
    "BS Economics IIT Kanpur Bombay",
    "JEE Advanced BS MSc placement scope"
  ],
  "h1": "IIT Integrated M.Sc / BS Programs: Admission via JEE Advanced, Cutoff & Placement Scope",
  "readTime": "3 min read",
  "quickSummary": "Many students overlook 4-year BS and 5-year Integrated M.Sc degrees at Old IITs (Bombay, Kanpur, Kharagpur, Roorkee, Madras) in favor of lower NIT branches—missing out on IIT alumni status, quant/tech/data placements, and global research.",
  "sections": [
    {
      "heading": "1. Top IIT BS & Integrated M.Sc Programs Compared",
      "paragraphs": [
        "Programs like BS Economics (IIT Kanpur/Bombay/Kharagpur), BS Maths & Computing / Statistics (IITK/IITKGP/IITR), and BS Physics/Chemistry give you full access to IIT tech, consulting, and quant placement drives.",
        "Because many students prefer 'B.Tech' tags, these branches often close at much friendlier JEE Advanced ranks."
      ],
      "table": {
        "caption": "Popular IIT BS / Integrated M.Sc Programs & Career Outcomes",
        "headers": [
          "Program & IIT",
          "Duration",
          "Primary Career & Placement Tracks"
        ],
        "rows": [
          [
            "BS Economics (IIT Kanpur / Kharagpur / Roorkee)",
            "4 / 5 Yrs",
            "Quant, Consulting (McKinsey/BCG), Finance, Data Science"
          ],
          [
            "BS / Int. M.Sc Mathematics & Computing / Stats",
            "4 / 5 Yrs",
            "SDE, Quant Trading, ML/AI (B.Tech-equivalent packages)"
          ],
          [
            "BS Physics / Chemistry (IITK / IITB / IITM / IITR)",
            "4 / 5 Yrs",
            "Data Science, Tech Placements, Global PhDs, R&D"
          ],
          [
            "BS Earth Sciences / Geology (IITK / IITKGP / IITR)",
            "4 / 5 Yrs",
            "PSU/Core, Consulting, Software via minor/coding"
          ]
        ]
      },
      "mustRead": {
        "label": "B.Sc -> M.Sc -> PhD After JEE",
        "href": "/bsc-to-msc-to-phd-career-path-after-jee-failure"
      }
    },
    {
      "heading": "2. Should You Choose Old IIT BS/M.Sc Over Tier-2 NIT B.Tech?",
      "paragraphs": [
        "If you want pure Computer Science coding and hate science theory, an NIT/IIIT CSE seat is great. But if you love Economics, Maths, or Physics—and want the Old IIT ecosystem, startups, and consulting—an IIT BS/Int. M.Sc is extraordinary.",
        "Remember: in IITs, 80% of software, product, and consulting companies open placements to BS/M.Sc students too."
      ],
      "formulaBox": {
        "label": "Old IIT BS/M.Sc Advantage",
        "formula": "Old IIT Peer Network + Coding/Data Minor + Lower Cutoff = Elite Placement & Research Access",
        "example": "BS Economics and BS Maths/Stats at IIT Kanpur & Kharagpur routinely rival core B.Tech placement medians."
      },
      "bullets": [
        {
          "lead": "Check 4-Year BS vs 5-Year Int. M.Sc Exit",
          "text": "Several IITs now offer flexible 4-year BS options so you graduate at the same time as B.Tech peers."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can IIT BS or Integrated M.Sc students sit for software engineering placements?",
      "answer": "Yes—especially in Maths, Computing, Statistics, Economics, and Physics, where coding-proficient students sit for most SDE, Analyst, and Quant roles."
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
