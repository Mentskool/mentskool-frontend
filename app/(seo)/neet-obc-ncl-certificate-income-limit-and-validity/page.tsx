import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-obc-ncl-certificate-income-limit-and-validity",
  "breadcrumbLabel": "NEET OBC-NCL Certificate Rules",
  "examFocus": "NEET",
  "metaTitle": "NEET OBC-NCL Certificate 2027",
  "metaDescription": "Avoid OBC-NCL rejection in MCC NEET counseling: Rs 8 lakh family income rule (salary/agri exclusions), Central NCBC list, and post-April 1 issue date.",
  "keywords": [
    "NEET OBC NCL certificate validity",
    "OBC NCL income limit 8 lakh NEET",
    "Central OBC NCL format MCC"
  ],
  "h1": "NEET OBC-NCL Certificate 2027: Rs 8 Lakh Income Limit, April 1 Validity & Format",
  "readTime": "3 min read",
  "quickSummary": "Every counseling season, hundreds of OBC-NCL NEET qualifiers get shifted to General in MCC Round 1 because their certificate was older than April 1, used a state-only format, or misunderstood how parents' salaries count toward the Rs 8 lakh limit.",
  "sections": [
    {
      "heading": "1. OBC-NCL Income Limit & Central Format Checklist",
      "paragraphs": [
        "For Central 27% OBC-NCL reservation in MCC (AIQ, AIIMS, Central Univ), your certificate MUST follow the Central Government format referencing the NCBC Central List AND be issued on/after April 1 of the admission year.",
        "Understanding DoPT's Rs 8 lakh rule prevents false rejections: for parents in private jobs/business, gross non-salary/business income < Rs 8 lakh/year over the last 3 consecutive years qualifies; for government employees, Group-class service rules apply alongside agricultural/salary exclusions."
      ],
      "table": {
        "headers": [
          "Check Item",
          "Mandatory MCC Rule",
          "Common Rejection Reason"
        ],
        "rows": [
          [
            "Issue Date Validity",
            "Issued on or AFTER April 1, 2027",
            "Submitting 2025 or Feb 2027 old certificate"
          ],
          [
            "Format Type",
            "Central Govt Format (not State-only BC format)",
            "Missing 'Government of India' / DoPT resolution wording"
          ],
          [
            "Central List Check",
            "Caste MUST appear in Central NCBC List",
            "State OBC caste absent from Central NCBC list"
          ],
          [
            "Income Limit",
            "Rs 8 Lakh/year gross annual threshold (3-yr check)",
            "Wait: verify salary vs Class I/II govt officer rules accurately"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET EWS Certificate Criteria 2027",
        "href": "/neet-ews-certificate-income-and-asset-criteria-2027"
      }
    },
    {
      "heading": "2. What If Your Fresh April-1 OBC-NCL Certificate Is Delayed?",
      "paragraphs": [
        "Apply for your renewed OBC-NCL certificate at your Tehsildar / e-District center in the VERY FIRST WEEK of April! Do not wait for June NEET results.",
        "If you didn't have the renewed certificate during initial NTA form filling, check NTA's self-declaration option—but you MUST hold the genuine post-April 1 original before MCC Round 1 document upload."
      ],
      "formulaBox": {
        "label": "April-1 Renewal Rule",
        "formula": "Apply First Week of April -> Central NCBC Format + Post-April 1 Date = Safe 27% AIQ Seat",
        "example": "Never upload a State-only OBC certificate to MCC's Central portal."
      },
      "bullets": [
        {
          "lead": "Verify Spelling & Father's Name",
          "text": "Ensure your name and parent names match Class 10 & NEET admit card cleanly."
        },
        {
          "lead": "Keep Old + New Copies",
          "text": "Bring both previous and newly renewed post-April 1 certificates to reporting."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the validity date required for NEET OBC-NCL certificate?",
      "answer": "For Central MCC NEET counseling, the OBC-NCL certificate must generally be issued on or after April 1 of the admission year (2027) in Central Government format."
    },
    {
      "question": "Does parents' agricultural income count toward the Rs 8 lakh OBC-NCL limit?",
      "answer": "Under Central DoPT clarifications, income from salary and agricultural land is treated specifically with exclusions depending on parents' government service class—confirm with your Tehsildar/income rules carefully."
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
