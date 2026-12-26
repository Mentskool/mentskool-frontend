import React from "react";
import type { Metadata } from "next";
import {
  BookCallPageTemplate,
  BookCallPageConfig,
} from "@/components/seo/BookCallPageTemplate";

export const metadata: Metadata = {
  "title": "JEE Main Physics Experiment-Based Questions",
  "description": "Master Vernier Callipers, Screw Gauge zero error, error propagation, meter bridge, resonance tube, and pendulum formulas for JEE Main Experimental Skills.",
  "keywords": [
    "jee main physics experimental questions",
    "vernier caliper least count questions",
    "screw gauge zero error formula",
    "meter bridge resonance tube jee pyqs",
    "jee physics practical skills"
  ],
  "alternates": {
    "canonical": "https://mentskool.com/jee-main-physics-experiment-based-questions-vernier-screw-gauge"
  },
  "openGraph": {
    "title": "JEE Main Physics Experiment-Based Questions",
    "description": "Master Vernier Callipers, Screw Gauge zero error, error propagation, meter bridge, resonance tube, and pendulum formulas for JEE Main Experimental Skills.",
    "url": "https://mentskool.com/jee-main-physics-experiment-based-questions-vernier-screw-gauge",
    "siteName": "Mentskool",
    "images": [
      {
        "url": "https://mentskool.com/logo.png",
        "width": 1200,
        "height": 630,
        "alt": "JEE Main Physics Experiment-Based Questions: Vernier Callipers, Screw Gauge & Error Analysis Solved"
      }
    ]
  }
};

const config: BookCallPageConfig = {
  "slug": "jee-main-physics-experiment-based-questions-vernier-screw-gauge",
  "breadcrumbLabel": "Physics Practical Experiments Questions",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Physics Experiment-Based Questions",
  "metaDescription": "Master Vernier Callipers, Screw Gauge zero error, error propagation, meter bridge, resonance tube, and pendulum formulas for JEE Main Experimental Skills.",
  "keywords": [
    "jee main physics experimental questions",
    "vernier caliper least count questions",
    "screw gauge zero error formula",
    "meter bridge resonance tube jee pyqs",
    "jee physics practical skills"
  ],
  "badgeText": "Practical Physics • Guaranteed 8 Marks",
  "h1Prefix": "JEE Main Physics Experiment-Based Questions:",
  "h1Highlight": "Vernier Callipers, Screw Gauge & Error Analysis Solved",
  "heroDescription": "Step-by-step guide to pitch, least count, zero error sign rules, fractional error propagation, meter bridge, and resonance tube questions tested in JEE Main Physics (noting potentiometer removal from the rationalised syllabus).",
  "serviceTitle": "1:1 JEE Experimental Physics & Error Calculation Session",
  "serviceDescription": "Step-by-step guide to Vernier Callipers, Screw Gauge, error analysis, meter bridge, and resonance tube calculations for JEE Main Experimental Physics.",
  "quickStats": [
    {
      "label": "Shift Yield",
      "value": "1–2 Qs",
      "hint": "High-accuracy Practical Physics"
    },
    {
      "label": "Prep Effort",
      "value": "~6 Hours",
      "hint": "Full instrument mastery"
    },
    {
      "label": "Top Trap",
      "value": "Zero Error",
      "hint": "Signed subtraction law"
    },
    {
      "label": "Syllabus Note",
      "value": "No Potent.",
      "hint": "Potentiometer cut; Bridge stays"
    }
  ],
  "overviewHeading": "Locking 4–8 High-Certainty Marks From Practical Physics",
  "overviewIntro": "Experimental Skills items skip heavy calculus completely—demanding only least-count math and clean sign rules. Mastering Vernier, Screw Gauge, errors, Meter Bridge, Resonance Tube, and Pendulum yields elite marks-per-hour.",
  "overviewPoints": [
    {
      "title": "Zero-Error Law",
      "detail": "True = Observed − (Zero Error with sign); positive subtracts, negative adds."
    },
    {
      "title": "Instrument LCs",
      "detail": "Vernier LC = 1 MSD − 1 VSD; Screw Gauge LC = Pitch ÷ circular divisions."
    },
    {
      "title": "Max Relative Error",
      "detail": "For Z=AᵃBᵇ/Cᶜ, always ADD magnitudes: |a|ΔA/A + |b|ΔB/B + |c|ΔC/C."
    },
    {
      "title": "Active Scope",
      "detail": "Meter Bridge stays tested; Potentiometer was dropped—confirm via jeemain.nta.nic.in."
    }
  ],
  "timelinePhases": [],
  "comparisonTitle": "",
  "comparisonSubtitle": "",
  "comparisonRows": [],
  "sections": [
    {
      "heading": "Vernier Callipers & Screw Gauge: LC and Zero-Error Signs",
      "subheading": "Never flip negative zero-error magnitudes under exam stress",
      "paragraphs": [
        "When n VSD = m MSD, LC = (1−m/n) MSD and Observed = MSR + VSR×LC (MSR immediately left of Vernier zero). Always compute LC fresh for non-standard 20 VSD=19 MSD or 0.5 mm scales.",
        "Closed jaws: zero right of main zero gives positive error (+k×LC); left gives negative (−(n−k)×LC—subtract from n first!). Apply True = Observed − Zero Error. Screw Gauge mirrors this: Pitch = travel÷rotations, LC = Pitch÷CSR divisions, Observed = PSR + CSR×LC."
      ],
      "keyTakeaways": [
        {
          "title": "mm vs cm Mix",
          "detail": "Convert LC into requested output unit before multiplying by VSR."
        },
        {
          "title": "Backlash Rule",
          "detail": "Rotate worn screw gauges forward solely in one direction when measuring."
        }
      ]
    },
    {
      "heading": "Error Propagation & Significant Figures",
      "subheading": "30-second wins on percentage-uncertainty MCQs",
      "paragraphs": [
        "Errors compound worst-case even under division: ΔZ/Z = |a|ΔA/A + |b|ΔB/B + |c|ΔC/C; sums/differences add ΔA+ΔB. For tiny errors (≤5%), volume error ≈ 3Δr/r; for large shifts (10–20%), use exact ratio ((1.2³−1)×100 = 72.8%).",
        "Sig figs: leading zeros never count (0.0045 → 2), trailing decimal zeros count (2.500 → 4); multiply/divide matches fewest sig figs, add/subtract matches fewest decimals."
      ],
      "keyTakeaways": [
        {
          "title": "Missing Uncertainty",
          "detail": "No ± printed? Take the instrument least count as absolute error."
        },
        {
          "title": "Large-Shift Trap",
          "detail": "Never apply linear differentials blindly to 15% or 20% changes."
        }
      ]
    },
    {
      "heading": "Meter Bridge, Resonance Tube & Pendulum Checks",
      "subheading": "Core practical setups remaining inside JEE Main",
      "paragraphs": [
        "Meter Bridge: R = S·l/(100−l), minimum error near l=50 cm; include end corrections via (l+α) and (100−l+β). Potentiometer experiments are removed—focus instead on bridge plus galvanometer-shunt conversions.",
        "Resonance Tube: λ=2(l₂−l₁), v=2f(l₂−l₁), end correction e=(l₂−3l₁)/2. Pendulum g=4π²L/T² gives Δg/g = ΔL/L + 2ΔT/T; timing n oscillations cuts timing fractional error t₀/T_total sharply."
      ],
      "keyTakeaways": [
        {
          "title": "Oscillation Shortcut",
          "detail": "Doubling oscillation count halves timing percentage error ΔT/T."
        },
        {
          "title": "Lab Manual Scope",
          "detail": "Skim Searle Young's modulus, u-v focal length, and capillary rise inside NCERT Lab Manuals."
        }
      ]
    }
  ],
  "bookingSteps": [],
  "faqs": [
    {
      "question": "Is Potentiometer still in JEE Main 2027 Physics?",
      "answer": "No—it was dropped in the rationalised syllabus while Meter Bridge and galvanometer conversions stayed active. Confirm via jeemain.nta.nic.in."
    },
    {
      "question": "How do I remember adding vs subtracting zero error?",
      "answer": "If closed jaws read +0.04 mm, it over-reads every wire by 0.04 mm—subtract it. If −0.03 mm, subtracting (−0.03) adds +0.03 mm back."
    },
    {
      "question": "Why is resonance tube end correction (l₂−3l₁)/2?",
      "answer": "From l₁+e=λ/4 and l₂+e=3λ/4, multiply the first by 3 and equate: 3l₁+3e=l₂+e → e=(l₂−3l₁)/2."
    },
    {
      "question": "Do negative powers subtract error in R=V/I?",
      "answer": "Never—maximum error sums constructively with positive signs: ΔR/R = ΔV/V + ΔI/I."
    }
  ],
  "relatedLinks": [
    {
      "label": "NCERT Points to Ponder for JEE Physics",
      "href": "/jee-main-physics-ncert-points-to-ponder-summary"
    },
    {
      "label": "Repeated Physics PYQ Models",
      "href": "/most-repeated-pyq-models-in-jee-main-physics"
    },
    {
      "label": "Free 1:1 Strategy Session",
      "href": "/free-mentorship-session"
    }
  ],
  "officialResources": [
    {
      "label": "NCERT Official Textbooks (Free Chapter-Wise PDFs)",
      "url": "https://ncert.nic.in/textbook.php",
      "note": "Download authentic Class 11 & 12 Physics, Chemistry, Maths & Biology PDFs directly from NCERT."
    }
  ]
};

export default function Page() {
  return <BookCallPageTemplate config={config} />;
}
