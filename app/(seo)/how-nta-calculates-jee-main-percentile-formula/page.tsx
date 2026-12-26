import React from "react";
import type { Metadata } from "next";
import {
  BookCallPageTemplate,
  BookCallPageConfig,
} from "@/components/seo/BookCallPageTemplate";

export const metadata: Metadata = {
  "title": "How NTA Calculates JEE Main Percentile",
  "description": "Understand NTA's 7-decimal JEE Main percentile formula, shift normalization math, worked score examples, tie-breaker sequence, and best-of-two session rule.",
  "keywords": [
    "how nta calculates jee main percentile formula",
    "nta percentile calculation formula",
    "jee exam strategy guide",
    "jee 2027 preparation plan",
    "jee 1 on 1 mentor call",
    "jee topper study routine"
  ],
  "alternates": {
    "canonical": "https://mentskool.com/how-nta-calculates-jee-main-percentile-formula"
  },
  "openGraph": {
    "title": "How NTA Calculates JEE Main Percentile",
    "description": "Understand NTA's 7-decimal JEE Main percentile formula, shift normalization math, worked score examples, tie-breaker sequence, and best-of-two session rule.",
    "url": "https://mentskool.com/how-nta-calculates-jee-main-percentile-formula",
    "siteName": "Mentskool",
    "images": [
      {
        "url": "https://mentskool.com/logo.png",
        "width": 1200,
        "height": 630,
        "alt": "How NTA Calculates JEE Main Percentile: The Exact Formula: Normalization Math & Tie-Breaker Logic Explained"
      }
    ]
  }
};

const config: BookCallPageConfig = {
  "slug": "how-nta-calculates-jee-main-percentile-formula",
  "breadcrumbLabel": "NTA Percentile Calculation Formula",
  "examFocus": "JEE",
  "metaTitle": "How NTA Calculates JEE Main Percentile",
  "metaDescription": "Understand NTA's 7-decimal JEE Main percentile formula, shift normalization math, worked score examples, tie-breaker sequence, and best-of-two session rule.",
  "keywords": [
    "how nta calculates jee main percentile formula",
    "nta percentile calculation formula",
    "jee exam strategy guide",
    "jee 2027 preparation plan",
    "jee 1 on 1 mentor call",
    "jee topper study routine"
  ],
  "badgeText": "Scoring Math • Percentile vs Percentage",
  "h1Prefix": "How NTA Calculates JEE Main Percentile: The Exact Formula:",
  "h1Highlight": "Normalization Math & Tie-Breaker Logic Explained",
  "heroDescription": "Percentile is NOT percentage. Clear, mathematical breakdown of the 7-decimal NTA normalization formula, shift ranking, and why tough shifts require lower raw marks.",
  "serviceTitle": "1:1 NTA Percentile Calculation Formula Strategy & Guidance Call",
  "serviceDescription": "Percentile is NOT percentage. Clear, mathematical breakdown of the 7-decimal NTA normalization formula, shift ranking, and why tough shifts require lower raw marks.",
  "quickStats": [
    {
      "label": "Precision",
      "value": "7 Decimals",
      "hint": "Sharply limits exact rank ties"
    },
    {
      "label": "Raw Scale",
      "value": "300 Marks",
      "hint": "75 compulsory Qs (+4 / -1)"
    },
    {
      "label": "Sessions",
      "value": "Best of 2",
      "hint": "Jan 20–28 & Apr 2–7, 2027"
    },
    {
      "label": "Pool Scope",
      "value": "Shift-Only",
      "hint": "Ranked inside appeared slot"
    }
  ],
  "overviewHeading": "Decoding Relative Ranking Across Unequal Exam Shifts",
  "overviewIntro": "Your JEE Main percentile is never percentage marks out of 300—it tracks the share of appeared candidates inside your exact shift scoring equal to or below you. NTA computes percentiles independently per shift to seven decimal places before assembling one merit list.",
  "overviewPoints": [
    {
      "title": "Normalization Formula",
      "detail": "Percentile = (100 × appeared shift candidates scoring ≤ your raw score) ÷ total appeared in shift."
    },
    {
      "title": "No Subject Averaging",
      "detail": "Overall percentile ranks total raw score directly—it is NOT the mean of Maths, Physics, and Chemistry percentiles."
    },
    {
      "title": "Difficulty Equalization",
      "detail": "160 in a tough shift can beat 99 percentile while 160 in an easy slot lands near 96–97."
    },
    {
      "title": "Best-of-Two Rule",
      "detail": "Final CRL retains your higher overall session NTA score—never averaged or super-scored by subject."
    }
  ],
  "timelinePhases": [],
  "comparisonTitle": "",
  "comparisonSubtitle": "",
  "comparisonRows": [],
  "sections": [
    {
      "heading": "Worked Normalization Math to 7 Decimal Places",
      "subheading": "Why identical raw totals yield radically different ranks across slots",
      "paragraphs": [
        "Assume 1,25,000 candidates appear (absentees excluded) in a difficult morning shift. Scoring 162/300 while beating or tying 1,23,825 peers produces (100 × 1,23,825) ÷ 1,25,000 = 99.0600000. On an easier afternoon slot with equal turnout, 162 might tie or beat 1,20,125 peers—landing at 96.1000000, roughly 35,000+ ranks lower.",
        "Every shift's highest scorer receives exactly 100.0000000. Subject percentiles run separately through the identical formula purely for reporting and tie-breaks, explaining why balanced 99/99/99 subject scorers often exceed 99.4 overall."
      ],
      "keyTakeaways": [
        {
          "title": "Indicative 99%ile Bands",
          "detail": "Moderate shifts cluster around 170–195+ marks (tough ~160, easy ~210+)."
        },
        {
          "title": "Zero Cross-Shift Penalty",
          "detail": "Your raw score only competes inside your own shift's appeared cohort."
        }
      ]
    },
    {
      "heading": "Official Tie-Breaker Hierarchy on Final CRL",
      "subheading": "How identical 7-decimal percentiles separate cleanly",
      "paragraphs": [
        "With 14–15 lakh unique aspirants, dozens still tie exactly around 98.5–99.2 percentile. NTA breaks ties strictly in sequence: higher NTA score in Mathematics, then Physics, then Chemistry.",
        "If ties survive all three subjects, rank favors the lower ratio of incorrect to correct answers overall—followed sequentially by that lower ratio in Mathematics, Physics, and Chemistry."
      ],
      "keyTakeaways": [
        {
          "title": "Maths Leverage",
          "detail": "Equal overall scores split instantly for whoever edged ahead in normalized Mathematics."
        },
        {
          "title": "Guesswork Double Tax",
          "detail": "Blind clicks cost -1 immediately AND harm your incorrect-to-correct tie-break ratio."
        }
      ]
    },
    {
      "heading": "Dual-Session Mechanics & Common Myths",
      "subheading": "Planning smartly across January and April 2027 attempts",
      "paragraphs": [
        "Attempting both Session 1 (Jan 20–28, 2027) and Session 2 (Apr 2–7, 2027) keeps strictly your higher overall NTA score—no merging January Physics with April Maths. April-only registrants widen total unique headcount slightly once CRL merges.",
        "Avoid reacting to viral post-shift 'easy paper' chatter before provisional keys post at jeemain.nta.nic.in; peers consistently misjudge slot difficulty under stress."
      ],
      "keyTakeaways": [
        {
          "title": "Zero Downside Retry",
          "detail": "A weaker April slot never lowers your valid January percentile."
        },
        {
          "title": "Unique Pool Math",
          "detail": "Approximate CRL scales against combined unique appeared candidates across both sessions."
        }
      ]
    }
  ],
  "bookingSteps": [],
  "faqs": [
    {
      "question": "Does 100/300 equal a 33.33 percentile in JEE Main?",
      "answer": "No—33.33 is percentage marks. With negative marking lowering peer averages, 90–105 marks in a moderate shift often sits near the 90th percentile."
    },
    {
      "question": "Does NTA still break ties using candidate age or application number?",
      "answer": "No—current tie-breaking uses Maths, Physics, Chemistry percentiles, then lower incorrect/correct overall, Maths, Physics, Chemistry."
    },
    {
      "question": "What if I skip Session 2 after sitting Session 1?",
      "answer": "No penalty applies—your January NTA score carries directly into the final combined CRL list."
    },
    {
      "question": "Why can multiple candidates hold 100.0000000 percentile simultaneously?",
      "answer": "Because each individual shift awards 100.0000000 to its top scorer; final Rank 1, 2, 3 split via subject percentiles and error ratios."
    }
  ],
  "relatedLinks": [
    {
      "label": "Shift Normalization Across Shifts",
      "href": "/how-nta-normalizes-marks-across-different-shifts"
    },
    {
      "label": "JEE Shift 1 vs Shift 2 Trends",
      "href": "/jee-main-january-shift-1-vs-shift-2-difficulty-trends"
    },
    {
      "label": "Free 1:1 Strategy Session",
      "href": "/free-mentorship-session"
    }
  ]
};

export default function Page() {
  return <BookCallPageTemplate config={config} />;
}
