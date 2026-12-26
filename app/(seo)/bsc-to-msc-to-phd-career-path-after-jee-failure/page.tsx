import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "bsc-to-msc-to-phd-career-path-after-jee-failure",
  "breadcrumbLabel": "B.Sc to M.Sc & PhD Research Path",
  "examFocus": "JEE",
  "metaTitle": "B.Sc to M.Sc to PhD Career Path After JEE",
  "metaDescription": "Missed IIT via JEE? Enter IITs, IISc, TIFR, and global PhDs through the B.Sc -> IIT JAM / GATE -> M.Sc / PhD research and industry pathway.",
  "keywords": [
    "BSc to MSc to PhD after JEE",
    "IIT JAM after BSc",
    "enter IIT after BSc without JEE"
  ],
  "h1": "B.Sc to M.Sc to PhD Career Path After JEE: Enter IITs, IISc & Global Labs Without B.Tech",
  "readTime": "3 min read",
  "quickSummary": "Missing JEE Advanced is NOT the end of your IIT or IISc dream. Thousands of students enter IITs and IISc every year via IIT JAM after a 3-year B.Sc, opening doors to global fully funded PhDs, Data Science, Quant, and R&D.",
  "sections": [
    {
      "heading": "1. The B.Sc -> IIT JAM -> IIT M.Sc / PhD Roadmap",
      "paragraphs": [
        "A B.Sc (Hons) in Physics, Mathematics, Chemistry, or Statistics from DU, BHU, IISER/State University—followed by IIT JAM—puts you directly on an IIT or IISc campus.",
        "Moreover, IIT M.Sc graduates in Maths/Stats/CS/Physics routinely sit for analytics, quant, and tech placements alongside B.Tech students."
      ],
      "table": {
        "caption": "Timeline: Entering Top Institutes via the B.Sc Route",
        "headers": [
          "Stage",
          "Duration",
          "Key Exam / Target"
        ],
        "rows": [
          [
            "B.Sc (Physics/Maths/Chem/Stats)",
            "3–4 Years (NEP)",
            "CUET-UG / State Merit; build GPA >= 8.0 + summer internships"
          ],
          [
            "Master's Entry",
            "Year 3",
            "IIT JAM (IITs/NITs), IISc Int-PhD, TIFR, CMI/ISI"
          ],
          [
            "M.Sc / Integrated PhD",
            "2 Years (M.Sc)",
            "Summer research (SRFP/IASc), Python/data skills"
          ],
          [
            "Career Exit Options",
            "Post-M.Sc",
            "Fully funded US/EU PhD (₹30L+ stipend), R&D, Quant/Data Science, GATE/PSU"
          ]
        ]
      },
      "mustRead": {
        "label": "IIT Integrated M.Sc Program",
        "href": "/iit-integrated-msc-program-admission-and-career-scope"
      }
    },
    {
      "heading": "2. Industry Jobs vs Academic PhD After IIT M.Sc",
      "paragraphs": [
        "You don't have to become a professor after M.Sc—IIT M.Sc Mathematics, Statistics, and Physics grads are heavily recruited for Data Science, Quantitative Finance, Semiconductor R&D, and EdTech.",
        "If you love pure science, fully funded PhDs in the US/Europe pay living stipends with zero tuition fees."
      ],
      "formulaBox": {
        "label": "Second-Chance IIT Formula",
        "formula": "Strong B.Sc GPA + IIT JAM Top 300 Rank = IIT/IISc Campus + Global Research or Analytics Career",
        "example": "IIT JAM has far lower competition volume than JEE Advanced while granting full IIT alumni status."
      },
      "bullets": [
        {
          "lead": "Learn Python & LaTeX in B.Sc Year 1",
          "text": "Coding turns pure science graduates into highly employable researchers and analysts."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I enter an IIT after B.Sc without clearing JEE?",
      "answer": "Yes! Through IIT JAM (Joint Admission Test for Masters), B.Sc graduates enter M.Sc and Joint M.Sc-PhD programs at IITs and IISc."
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
