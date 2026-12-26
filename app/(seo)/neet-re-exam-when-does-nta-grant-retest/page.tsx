import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-re-exam-when-does-nta-grant-retest",
  "breadcrumbLabel": "When Does NTA Grant NEET Re-Exam?",
  "examFocus": "NEET",
  "metaTitle": "NEET Re-Exam Rules: When Does NTA Grant a Retest? (Past Cases",
  "metaDescription": "Understand the exact narrow circumstances when NTA grants a NEET UG re-exam (wrong booklet distribution, severe center delay, natural disruption).",
  "keywords": [
    "NEET re exam rules NTA",
    "when does NTA grant retest NEET",
    "wrong question paper booklet NEET center"
  ],
  "h1": "NEET Re-Exam Rules: When Does NTA Grant a Retest? (Past Cases & Rights)",
  "readTime": "3 min read",
  "quickSummary": "Every NEET season sparks speculation about re-tests or grace marks. Under NTA's standard conduct policy, individual re-exams are NEVER granted for personal illness or traffic delays—retests occur ONLY for verified center-wide administrative disruptions, wrong language booklets, or judicial directives.",
  "sections": [
    {
      "heading": "1. When NTA Grants Re-Exam vs When Requests Are Rejected",
      "paragraphs": [
        "If an invigilator hands you the wrong language medium booklet (e.g., Hindi instead of English) or a torn OMR, raise your hand within the FIRST 2 minutes—never wait 45 minutes silently!",
        "Center-wide disruptions require official reporting by the Center Superintendent & NTA Observer."
      ],
      "table": {
        "headers": [
          "Scenario",
          "Re-Exam Granted?",
          "Immediate Action Required at Center"
        ],
        "rows": [
          [
            "Wrong Medium / Torn Booklet at Start",
            "Swapped immediately; retest ONLY if massive center time lost",
            "Check booklet code & language in Minute 1 before bubbling!"
          ],
          [
            "Verified Center Delay / Wrong Paper Distributed",
            "YES (for specific affected center/candidates if proven)",
            "Ensure Center Superintendent logs official incident report"
          ],
          [
            "Severe Flood / Disaster at Center City",
            "YES (rescheduled for affected center/region)",
            "Follow official NTA public notice on neet.nta.nic.in"
          ],
          [
            "Personal Fever / Missed Bus / Late After 1:30 PM",
            "NO (Strict zero-retest policy)",
            "Reach center 75 mins early (by 12:15 PM)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Center Tech Glitch & Student Rights",
        "href": "/neet-centre-technical-glitch-rights-and-complaint"
      }
    },
    {
      "heading": "2. Check Your Booklet Code & Language Before Breaking the Seal!",
      "paragraphs": [
        "The moment invigilators distribute booklets around 1:50 PM, verify: 1) Language matches your Admit Card, 2) Booklet Code matches your OMR sheet code, and 3) All 180 questions + pages are printed cleanly—catching a print defect early gets a clean instant swap."
      ],
      "formulaBox": {
        "label": "Minute-1 Booklet Check",
        "formula": "Verify Language + Booklet Code Match With OMR + All Pages Intact BEFORE 2:00 PM!",
        "example": "Spotting a mismatch at 1:52 PM solves it in 60 seconds; spotting it at 2:40 PM wastes half the exam."
      },
      "bullets": [
        {
          "lead": "Stay Put Until 5:00 PM If Disrupted",
          "text": "Never walk out angrily during a center issue—follow Center Superintendent instructions and document time lost."
        },
        {
          "lead": "Keep Admit Card Proof",
          "text": "Keep invigilator-signed Admit Card safe after leaving the hall."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does NTA grant a re-exam if I miss NEET due to illness or traffic?",
      "answer": "No—NTA does not conduct individual re-exams for missed attendance, illness, or arriving after the strict 1:30 PM gate closing deadline."
    },
    {
      "question": "When has NTA conducted a NEET re-exam for specific centers?",
      "answer": "Historically NTA has conducted targeted retests for specific centers affected by verified administrative errors (such as distribution of wrong medium papers), natural disasters, or court-ordered center-specific remedies."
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
