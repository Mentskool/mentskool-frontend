import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-counseling-round-1-vs-round-2-cutoff-movement",
  "breadcrumbLabel": "Round 1 vs Round 2 Cutoff Shift",
  "examFocus": "NEET",
  "metaTitle": "NEET Counseling Round 1 vs Round 2 Cutoff Movement",
  "metaDescription": "Understand why MCC AIQ and State MBBS cutoffs drop (or stay sticky) between Round 1, Round 2, and Round 3—and how to plan upgradation smartly.",
  "keywords": [
    "NEET counseling round 1 vs round 2 cutoff",
    "AIQ cutoff drop round 2",
    "NEET cutoff movement rounds"
  ],
  "h1": "NEET Counseling Round 1 vs Round 2 Cutoff Movement: How Ranks Shift",
  "readTime": "3 min read",
  "quickSummary": "Seeing a Round 1 closing rank 1,500 places above your AIR doesn't mean your chance is over. Because hundreds of Round 1 AIQ holders take Free Exit to join their 85% Home State colleges, Round 2 and Round 3 routinely open up seats significantly.",
  "sections": [
    {
      "heading": "1. Why Cutoffs Move Across Round 1, Round 2 & Round 3",
      "paragraphs": [
        "In Round 1, top rankers hold BOTH an AIQ seat and a State Quota seat temporarily—meaning half of Round 1 AIQ seats are vacated via Free Exit before Round 2 begins.",
        "However, in Round 2 -> Round 3, movement slows down slightly for top-10 AIIMS/Delhi seats while accelerating in mid-tier and new peripheral GMCs."
      ],
      "table": {
        "headers": [
          "Transition",
          "Why Seats Open Up",
          "Typical Rank Shift (AIQ General)"
        ],
        "rows": [
          [
            "Round 1 -> Round 2",
            "Round 1 Free Exit + State R1 joins vacate AIQ seats",
            "Drops ~1,500 – 3,500 ranks in mid GMCs"
          ],
          [
            "Round 2 -> Round 3 (Mop-Up)",
            "Upgradations + newly added NMC seats",
            "Drops ~1,000 – 2,500+ more ranks"
          ],
          [
            "Round 3 -> Stray Vacancy",
            "Unreported/resigned leftover seats across India",
            "Can drop sharply by 500–2,000+ ranks on luck"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Mop-Up Round Surprise Seats",
        "href": "/neet-mop-up-round-surprise-seats-every-year"
      }
    },
    {
      "heading": "2. Smart Strategy: Join & Opt Upgrade vs Wait Without a Seat",
      "paragraphs": [
        "Never turn down a safe Round 1/2 seat hoping blindly for a miracle in Round 3 unless you are comfortable with zero-seat risk! Join your Round 1/2 allotment safely and opt for Upgradation.",
        "Remember: once MCC Round 3 allots and locks a seat, exiting becomes restricted—verify the exact 2027 MCC upgrade rules."
      ],
      "formulaBox": {
        "label": "Safe Upgradation Rule",
        "formula": "Accept Safe R1/R2 Seat + Submit Willingness for Upgradation -> Zero Downside Risk",
        "example": "If no higher choice opens up, your existing medical college seat stays 100% protected."
      },
      "bullets": [
        {
          "lead": "Keep State & AIQ Synchronized",
          "text": "Watch your home state's Round 1 & Round 2 calendar alongside MCC so you don't get locked out."
        },
        {
          "lead": "Look at Newly Approved GMCs",
          "text": "New medical colleges added between Round 1 and Round 2 often create sudden Round 2/3 rank drops."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Does NEET AIQ cutoff always drop in Round 2?",
      "answer": "In almost every cycle, Round 2 cutoffs drop by 1,500 to 3,500 ranks in mid-tier and newer GMCs because many Round 1 allottees take Free Exit in favor of their 85% State Quota colleges."
    },
    {
      "question": "Should I leave my Round 1 seat to wait for Round 2?",
      "answer": "Only skip Round 1 if you genuinely do not want that college (Free Exit); if it is an acceptable safety backup, join it and opt for Round 2 upgradation."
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
  ],
  "officialResources": [
    {
      "label": "MCC NEET-UG Official Counseling Portal",
      "url": "https://mcc.nic.in/",
      "note": "Official AIQ 15%, AIIMS, JIPMER, BHU, AMU, and Deemed counseling notices."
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
