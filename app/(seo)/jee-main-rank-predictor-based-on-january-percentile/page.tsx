import React from "react";
import type { Metadata } from "next";
import {
  BookCallPageTemplate,
  BookCallPageConfig,
} from "@/components/seo/BookCallPageTemplate";

export const metadata: Metadata = {
  "title": "JEE Main Common Rank (CRL) Predictor",
  "description": "Convert your JEE Main January percentile into a probable All India Rank (CRL) using unique-candidate scaling, sensitivity bands, and tie-break caveats.",
  "keywords": [
    "jee main rank predictor based on january percentile",
    "jee main rank predictor based on january percentile 2027",
    "1 on 1 jee mentorship call",
    "best jee guidance platform",
    "jee topper study strategy"
  ],
  "alternates": {
    "canonical": "https://mentskool.com/jee-main-rank-predictor-based-on-january-percentile"
  },
  "openGraph": {
    "title": "JEE Main Common Rank (CRL) Predictor",
    "description": "Convert your JEE Main January percentile into a probable All India Rank (CRL) using unique-candidate scaling, sensitivity bands, and tie-break caveats.",
    "url": "https://mentskool.com/jee-main-rank-predictor-based-on-january-percentile",
    "siteName": "Mentskool",
    "images": [
      {
        "url": "https://mentskool.com/logo.png",
        "width": 1200,
        "height": 630,
        "alt": "JEE Main Common Rank (CRL) Predictor: Calculate Your Probable All India Rank from January NTA Percentile"
      }
    ]
  }
};

const config: BookCallPageConfig = {
  "slug": "jee-main-rank-predictor-based-on-january-percentile",
  "breadcrumbLabel": "Rank Predictor from January Percentile",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Common Rank (CRL) Predictor",
  "metaDescription": "Convert your JEE Main January percentile into a probable All India Rank (CRL) using unique-candidate scaling, sensitivity bands, and tie-break caveats.",
  "keywords": [
    "jee main rank predictor based on january percentile",
    "jee main rank predictor based on january percentile 2027",
    "1 on 1 jee mentorship call",
    "best jee guidance platform",
    "jee topper study strategy"
  ],
  "badgeText": "14 Lakh Candidates • CRL Calculation",
  "h1Prefix": "JEE Main Common Rank (CRL) Predictor:",
  "h1Highlight": "Calculate Your Probable All India Rank from January NTA Percentile",
  "heroDescription": "How does your 94.5 percentile in Session 1 translate to All India Rank? Understand candidate headcount inflation, unique aspirant counts, and what college options open up.",
  "serviceTitle": "1:1 JEE Rank & College Target Diagnostic Call",
  "serviceDescription": "How does your 94.5 percentile in Session 1 translate to All India Rank? Understand candidate headcount inflation, unique aspirant counts, and what college options open up.",
  "quickStats": [
    {
      "label": "Core Formula",
      "value": "N×(1−p)",
      "hint": "p = percentile ÷ 100"
    },
    {
      "label": "Unique Scale",
      "value": "~14–15L",
      "hint": "Combined Sessions 1 + 2"
    },
    {
      "label": "Adv Cutoff",
      "value": "~2.5L",
      "hint": "All categories combined (approx)"
    },
    {
      "label": "Final Rule",
      "value": "Higher",
      "hint": "Best overall session score kept"
    }
  ],
  "overviewHeading": "Mapping January Percentiles to Combined All India Rank",
  "overviewIntro": "Session 1 publishes solely a 7-decimal percentile—not an All India Rank. Projecting probable CRL multiplies (100−percentile)/100 by total unique candidates appearing across BOTH Session 1 and Session 2, not January alone.",
  "overviewPoints": [
    {
      "title": "CRL Formula",
      "detail": "Estimated CRL ≈ ((100 − Percentile) ÷ 100) × N_unique across both sessions."
    },
    {
      "title": "April Pool Expansion",
      "detail": "April-only registrants widen N_unique by ~1.5–2.5 lakh beyond January turnout."
    },
    {
      "title": "0.1%ile Sensitivity",
      "detail": "At 14.5 lakh unique candidates, every 0.1 percentile swing spans ~1,450 ranks."
    },
    {
      "title": "Indicative Range",
      "detail": "Turnout shifts and tie-breakers create natural ±5–10% variance around estimates."
    }
  ],
  "timelinePhases": [],
  "comparisonTitle": "",
  "comparisonSubtitle": "",
  "comparisonRows": [],
  "sections": [
    {
      "heading": "CRL Sensitivity Band (13.5L vs 14.5L vs 15.5L Unique Pool)",
      "subheading": "Why quoting one exact rank in January misleads candidates",
      "paragraphs": [
        "At 99.5%ile, expected CRL runs ~6,750 (13.5L) to 7,750 (15.5L); at 99.0%ile, ~13,500–15,500; at 98.0%ile, ~27,000–31,000; at 95.0%ile, ~67,500–77,500; at 90.0%ile, ~1,35,000–1,55,000.",
        "Top-1% compression is massive: jumping from 99.0 to 99.8 slices CRL by 80% (~14,500 → ~2,900), dramatically upgrading NIT/IIIT branch access."
      ],
      "keyTakeaways": [
        {
          "title": "Mental Shortcut",
          "detail": "At ~14.5L unique candidates, multiply (100 − percentile) by 14,500 for instant ballpark CRL."
        },
        {
          "title": "Wait for Final Key",
          "detail": "Verify dropped items inside NTA's final answer key before treating provisional estimates as fixed."
        }
      ]
    },
    {
      "heading": "Why April Shifts January-Based Rank Slightly",
      "subheading": "Pool growth, peer jumps, and exact tie clusters",
      "paragraphs": [
        "Board-focused students skipping January enter fresh in April, nudging N_unique upward; improving repeaters also leap past unchanged scores. Still, your higher overall NTA percentile stays preserved.",
        "Dense tie clusters separate strictly by NTA score order starting with Mathematics, Physics, then Chemistry, followed by lower wrong-to-right answer ratio overall, then in Mathematics, Physics, and Chemistry separately."
      ],
      "keyTakeaways": [
        {
          "title": "Free Upward Shot",
          "detail": "A weaker April test never erases your stronger January NTA score."
        },
        {
          "title": "Advanced Gateway",
          "detail": "Top ~2.5L across categories qualify for IIT Delhi's exam (May 23, 2027); verify jeeadv.ac.in."
        }
      ]
    },
    {
      "heading": "Turning January Estimates Into Actionable April Goals",
      "subheading": "Replace predictor refreshing with targeted mark recovery",
      "paragraphs": [
        "Sitting at 94–96%ile? Fixing 8–10 Physics/Chem errors plus Maths anchors pushes toward 98.5–99+ (~14,500–22,000 CRL). Already past 99.2%? Pivot 65–75% of weekly hours into multi-concept Advanced mocks (2026 CRL cutoff 92/360 = 25.56% is just the qualifying floor).",
        "Keep state CET, BITSAT, and private deadlines organized concurrently through spring."
      ],
      "keyTakeaways": [
        {
          "title": "One-Time Check",
          "detail": "Estimate your band once, write it down, and return straight to error drills."
        },
        {
          "title": "Category Nuance",
          "detail": "Reserved seats rank inside separate category lists; check official JoSAA records after CRL publishes."
        }
      ]
    }
  ],
  "bookingSteps": [],
  "faqs": [
    {
      "question": "What CRL does 99 percentile usually correspond to?",
      "answer": "Across 13.5–15.5 lakh unique candidates, 99.0%ile maps roughly to 13,500–15,500 CRL (midpoint ~14,500)."
    },
    {
      "question": "Why isn't CRL printed on the January scorecard?",
      "answer": "NTA merges Session 1 (Jan 20–28, 2027) and Session 2 (Apr 2–7, 2027) unique candidates first, retaining each student's better overall score."
    },
    {
      "question": "Can my rank drift slightly lower in April at identical percentile?",
      "answer": "Slightly—fresh April entrants expand the denominator and improving peers slot above unchanged scores, though your percentile itself never drops."
    },
    {
      "question": "Is 90 percentile safe to qualify for JEE Advanced 2027?",
      "answer": "Right on the CRL borderline historically; push April toward 93–95+ to clear stress-free and monitor jeeadv.ac.in."
    }
  ],
  "relatedLinks": [
    {
      "label": "JEE Main Marks vs Percentile Calculator",
      "href": "/tools/jee-main-marks-vs-percentile-calculator"
    },
    {
      "label": "Best JEE Mentorship Guide",
      "href": "/best-jee-mentorship"
    },
    {
      "label": "Explore Verified IIT & AIIMS Mentors",
      "href": "/mentors"
    },
    {
      "label": "Book 1:1 Video Strategy Call",
      "href": "/book-call"
    },
    {
      "label": "Claim Free Diagnostic Session (₹0)",
      "href": "/free-mentorship-session"
    }
  ]
};

export default function Page() {
  return <BookCallPageTemplate config={config} />;
}
