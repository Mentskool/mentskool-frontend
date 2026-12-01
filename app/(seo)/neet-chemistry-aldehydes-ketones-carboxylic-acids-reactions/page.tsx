import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-aldehydes-ketones-carboxylic-acids-reactions",
  "breadcrumbLabel": "Aldehydes Ketones Reactions",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Aldehydes, Ketones & Carboxylic Acids: Master Chart",
  "metaDescription": "Crack NEET Organic Chemistry with Aldol, Cannizzaro, Clemmensen, Wolff-Kishner, Tollens/Fehling tests, and HVZ reaction.",
  "keywords": [
    "NEET aldehydes ketones",
    "Aldol Cannizzaro NEET",
    "Tollens Fehling test"
  ],
  "h1": "NEET Chemistry Aldehydes, Ketones & Carboxylic Acids: Master Chart",
  "readTime": "12 min read",
  "quickSummary": "Aldehydes, Ketones, and Carboxylic Acids is the #1 most important Organic Chemistry chapter for NEET (3 to 4 questions). Lock reactivity order, Aldol vs Cannizzaro, and distinction tests.",
  "sections": [
    {
      "heading": "1. Essential Name Reactions & Distinction Tests",
      "paragraphs": [
        "Nucleophilic addition reactivity decreases as steric hindrance and +I effect increase: HCHO > CH3CHO > RCHO > CH3COCH3 > RCOR.",
        "Remember the golden rule: Aldehydes/ketones WITH alpha-H give Aldol condensation; aldehydes WITHOUT alpha-H (HCHO, C6H5CHO, (CH3)3C-CHO) give Cannizzaro disproportionation in conc. alkali."
      ],
      "table": {
        "headers": [
          "Reaction / Test",
          "Reagents",
          "Key Product / Clinical Result"
        ],
        "rows": [
          [
            "Rosenmund Reduction",
            "R-COCl + H2 / Pd-BaSO4",
            "Aldehyde (R-CHO)"
          ],
          [
            "Etard Reaction",
            "Toluene + CrO2Cl2 / CS2, H3O+",
            "Benzaldehyde"
          ],
          [
            "Clemmensen vs Wolff-Kishner",
            "Zn-Hg/HCl vs NH2NH2/KOH",
            "Both reduce C=O to -CH2- (watch acid/base-sensitive groups)"
          ],
          [
            "Tollens vs Fehling",
            "Ag(NH3)2+ vs Cu2+ tartrate",
            "Benzaldehyde gives Tollens silver mirror, NOT Fehling!"
          ],
          [
            "Iodoform Test (I2 + NaOH)",
            "Needs CH3-CO- or CH3-CH(OH)-",
            "Yellow CHI3 precipitate"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Amines Name Reactions",
        "href": "/neet-chemistry-amines-important-name-reactions-list"
      }
    },
    {
      "heading": "2. Carboxylic Acid Strength & HVZ Reaction",
      "paragraphs": [
        "Hell-Volhard-Zelinsky (HVZ) reaction replaces an alpha-hydrogen of carboxylic acid with Cl/Br using X2 / red phosphorus.",
        "Acidic strength order: CF3COOH > CCl3COOH > HCOOH > C6H5COOH > CH3COOH (remember Formic acid is stronger than Benzoic acid, which is stronger than Acetic acid!)."
      ],
      "formulaBox": {
        "label": "Crossed Aldol & Cannizzaro Rule",
        "formula": "Crossed Cannizzaro with HCHO: HCHO is ALWAYS oxidized to HCOO-, other aldehyde reduced to alcohol",
        "example": "Benzaldehyde + Formaldehyde + conc. NaOH gives Benzyl alcohol + Sodium formate."
      },
      "bullets": [
        {
          "lead": "Fehling Trap",
          "text": "Aromatic aldehydes (benzaldehyde) do NOT give Fehling's test—only aliphatic aldehydes do."
        },
        {
          "lead": "2,4-DNP Test",
          "text": "Given by ALL aldehydes and ketones (orange-red precipitate)."
        },
        {
          "lead": "Decarboxylation",
          "text": "R-COONa + NaOH + CaO (soda lime) removes CO2 to give alkane with 1 fewer carbon."
        }
      ]
    },
    {
      "heading": "How NTA Frames Statement & Match Traps in Aldehydes Ketones Reactions",
      "paragraphs": [
        "In recent NEET UG exams, direct 1-line recall questions on Aldehydes Ketones Reactions have been replaced by Statement I / Statement II, Assertion-Reason, and 4-row Match-the-Following grids.",
        "Even if you know 95% of NCERT, missing one qualifier word like 'only', 'always', 'generally', or 'except' turns an easy +4 into -1."
      ],
      "table": {
        "caption": "NTA Question Formats & Fast Solving Rules for Aldehydes Ketones Reactions",
        "headers": [
          "Question Format",
          "Common Student Mistake",
          "Topper Solving Habit"
        ],
        "rows": [
          [
            "Statement I & Statement II",
            "Assumes Statement II is true because it sounds familiar",
            "Verify each statement independently against exact NCERT lines"
          ],
          [
            "How Many Are Correct?",
            "Skims fast and misses one subtle exception",
            "Mark ✔ or ✘ next to each numbered statement before counting"
          ],
          [
            "Match-the-Following",
            "Matches all 4 rows blindly under time pressure",
            "Lock 2 certain pairs first and eliminate wrong option rows"
          ],
          [
            "INCORRECT / NOT TRUE",
            "Picks the first true statement by habit",
            "Underline 'INCORRECT' / 'EXCEPT' before reading Option A"
          ]
        ]
      }
    },
    {
      "heading": "NCERT Diagram & Active-Recall Checklist for Aldehydes Ketones Reactions",
      "paragraphs": [
        "Passive re-reading gives a false sense of confidence. Instead, use the 1-3-7-21 active-recall rhythm for Aldehydes Ketones Reactions so every diagram label, number, and exception stays sharp until exam day.",
        "Cover textbook labels with a sheet of paper and practice writing every term from memory."
      ],
      "bullets": [
        {
          "lead": "Day 1 — Blank-Page Recall",
          "text": "Close NCERT and write down all key tables, numbers, and examples from memory, then check what you missed."
        },
        {
          "lead": "Day 3 — Diagram Labeling",
          "text": "Test yourself on every NCERT figure arrow and caption without peeking."
        },
        {
          "lead": "Day 7 — 30-PYQ Timed Sprint",
          "text": "Solve 30 past NEET questions (2016–2026) in 15 minutes to build speed."
        },
        {
          "lead": "Day 21 — Sunday Mock Audit",
          "text": "Record any missed line in a compact Mistake Notebook for Saturday revision."
        }
      ]
    },
    {
      "heading": "Exam-Hall Speed & OMR Protocol for Aldehydes Ketones Reactions",
      "paragraphs": [
        "With 180 compulsory questions in 180 minutes, finishing Biology in 40 to 45 minutes gives you a huge cushion for Physics and Chemistry.",
        "Spend no more than 25–30 seconds per question on Aldehydes Ketones Reactions, and bubble your OMR sheet in clean 15-question blocks so you never shift a row by mistake."
      ],
      "table": {
        "caption": "NEET Exam-Hall Pacing Targets",
        "headers": [
          "Subject",
          "Questions",
          "Ideal Time Budget",
          "Target Accuracy"
        ],
        "rows": [
          [
            "Biology (Botany + Zoology)",
            "90 Questions",
            "40 – 45 Minutes",
            "95%+ (345–360 / 360)"
          ],
          [
            "Chemistry",
            "45 Questions",
            "45 – 50 Minutes",
            "90%+ (160–175 / 180)"
          ],
          [
            "Physics",
            "45 Questions",
            "65 – 75 Minutes",
            "85%+ (150–170 / 180)"
          ],
          [
            "Pass-2 & OMR Buffer",
            "Review Marked Qs",
            "10 – 15 Minutes",
            "Zero careless row-shifts"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Biology Chapter-Wise Weightage (2024–2026): 360/360 Blueprint",
        "href": "/neet-biology-chapter-wise-weightage-2024-2025-2026"
      }
    },
    {
      "heading": "How 1:1 AIIMS/GMC Mentorship Boosts Your Aldehydes Ketones Reactions Score",
      "paragraphs": [
        "Most NEET aspirants hovering around 520–580 already work hard—they simply lack a structured weekly error-audit system and consistent daily NCERT targets for Aldehydes Ketones Reactions.",
        "On Mentskool, a verified ranker from AIIMS or a top Government Medical College guides you 1-on-1 every week, checks your Sunday mock mistakes line by line, and helps you push calmly toward 650+.",
        "Claim your Free 1:1 Strategy Session (₹0) on Mentskool to get a customized 2027 NEET plan."
      ],
      "bullets": [
        {
          "lead": "Daily NCERT Tracking",
          "text": "Stay consistent with daily solved MCQ & revision logs."
        },
        {
          "lead": "AIIMS & GMC Rankers",
          "text": "Learn directly from seniors who scored 660–705 in NEET UG."
        },
        {
          "lead": "Zero Long Lock-Ins",
          "text": "Flexible month-to-month mentorship with strict 30-student mentor caps."
        }
      ]
    },
    {
      "heading": "Class 11 vs Class 12 vs Dropper Study Plan for Aldehydes Ketones Reactions",
      "paragraphs": [
        "Your exact weekly approach to Aldehydes Ketones Reactions depends on how many months remain before NEET UG. Fresh Class 11/12 students need slow, visual understanding first, while droppers need high-speed Statement I/II accuracy.",
        "Use the table below to set a realistic weekly target without burning out."
      ],
      "table": {
        "caption": "Stage-Wise Study Schedule for Aldehydes Ketones Reactions",
        "headers": [
          "Aspirant Stage",
          "Primary Goal",
          "Weekly Practice Target"
        ],
        "rows": [
          [
            "Class 11 Student",
            "Read NCERT line by line & label every diagram from memory",
            "40 NCERT-based MCQs + 1 blank-page recall"
          ],
          [
            "Class 12 Student",
            "Pair with board prep & revise Class 11 tables every weekend",
            "50 mixed PYQs + Saturday mistake-log scan"
          ],
          [
            "NEET Dropper",
            "Eliminate silly -1 slips on Statement & Match-the-Following Qs",
            "75 timed MCQs under 30 mins + full error audit"
          ]
        ]
      }
    },
    {
      "heading": "Top 5 Myths About Aldehydes Ketones Reactions That Cost NEET Aspirants Marks",
      "paragraphs": [
        "Misleading coaching advice often pushes students to memorize out-of-syllabus facts for Aldehydes Ketones Reactions while ignoring simple NCERT sentences.",
        "Keep these five ground realities in mind while revising."
      ],
      "bullets": [
        {
          "lead": "Myth 1 — Coaching Modules Are Better Than NCERT",
          "text": "Nearly 99% of NEET Biology questions come directly from NCERT lines, tables, and diagrams."
        },
        {
          "lead": "Myth 2 — Reading 10 Times Guarantees 360/360",
          "text": "Active recall and timed PYQ testing beat passive highlighting every single time."
        },
        {
          "lead": "Myth 3 — Deleted Chapters Still Need Full Study",
          "text": "Always check the latest NMC rationalized syllabus before investing hours into removed topics."
        },
        {
          "lead": "Myth 4 — Diagrams Are Only for Board Exams",
          "text": "NTA routinely lifts unlabeled figures and arrows straight from NCERT into 4-mark MCQs."
        },
        {
          "lead": "Myth 5 — Negative Marks Are Unavoidable",
          "text": "Underlining 'INCORRECT' and using a Mistake Notebook cuts silly -1 errors by over 75%."
        }
      ]
    },
    {
      "heading": "Quick Pre-Exam Checklist for Aldehydes Ketones Reactions (Final 48 Hours)",
      "paragraphs": [
        "In the final two days before NEET UG, never open unfamiliar study material on Aldehydes Ketones Reactions. Stick to calm, high-confidence consolidation.",
        "Scan your highlighted NCERT tables, verify commonly swapped pairs, and trust your preparation."
      ],
      "table": {
        "caption": "48-Hour Final Revision Checklist",
        "headers": [
          "Time Window",
          "Action Item",
          "Purpose"
        ],
        "rows": [
          [
            "T-48 Hours",
            "Scan NCERT tables, summary boxes & bold terms",
            "Refresh high-frequency numbers & names"
          ],
          [
            "T-24 Hours",
            "Review your 1-page Mistake Notebook for this topic",
            "Prevent repeating past -1 errors"
          ],
          [
            "Exam Morning",
            "Light 10-minute glance at tricky pairs only; stay calm",
            "Keep mind fresh for 180-minute focus"
          ]
        ]
      }
    },
    {
      "heading": "How Parents & Students Can Track Weekly Progress on Aldehydes Ketones Reactions",
      "paragraphs": [
        "Consistent small wins in Aldehydes Ketones Reactions add up quickly across 180+ NEET chapters. Tracking weekly accuracy percentage rather than just hours studied keeps stress low and confidence high.",
        "Aim for 90%+ accuracy on timed 30-question PYQ drills before marking the chapter complete."
      ],
      "bullets": [
        {
          "lead": "Track Accuracy, Not Just Hours",
          "text": "85%+ accuracy on 50 MCQs is far better than passively reading 4 hours."
        },
        {
          "lead": "Weekly Mock Review",
          "text": "Every Sunday evening, log every missed question from your mock test into your error sheet."
        },
        {
          "lead": "Stay Consistent",
          "text": "Daily 45-minute revision blocks prevent last-month panic."
        }
      ]
    },
    {
      "heading": "Common Mistakes Students Make Regarding Aldehydes Ketones Reactions",
      "paragraphs": [
        "Even well-prepared students often lose valuable marks or time on Aldehydes Ketones Reactions due to small avoidable habits during preparation or exam day.",
        "Review these four common pitfalls carefully before locking your weekly study plan."
      ],
      "table": {
        "caption": "Pitfalls vs Smart Fixes for Aldehydes Ketones Reactions",
        "headers": [
          "Common Mistake",
          "Impact on Score / Rank",
          "Smart Topper Fix"
        ],
        "rows": [
          [
            "Relying on passive reading alone",
            "Low retention under timed pressure",
            "Test yourself with 25–30 timed PYQs per session"
          ],
          [
            "Skipping weekly mock error audits",
            "Repeating the exact same -1 slips",
            "Maintain a compact Saturday Mistake Notebook"
          ],
          [
            "Ignoring latest 2027 NTA syllabus boundaries",
            "Wasting hours on low-yield/deleted areas",
            "Verify active high-weightage chapters first"
          ],
          [
            "Studying without daily accountability",
            "Backlogs pile up before exam month",
            "Log daily solved counts & talk 1:1 with a senior"
          ]
        ]
      }
    },
    {
      "heading": "Step-by-Step Verification & Planning Checklist for Aldehydes Ketones Reactions",
      "paragraphs": [
        "Before moving on to the next chapter or monthly milestone around Aldehydes Ketones Reactions, walk through this short 4-step verification checklist.",
        "Having every target, formula, and error pattern written down removes last-minute guesswork and keeps stress low."
      ],
      "bullets": [
        {
          "lead": "1. Benchmark Your Current Score",
          "text": "Check where your latest full-syllabus mock places you relative to Aldehydes Ketones Reactions targets."
        },
        {
          "lead": "2. Protect Core High-Yield Hours",
          "text": "Reserve 45 minutes daily strictly for active recall, PYQs, and error-log revision."
        },
        {
          "lead": "3. Cross-Check Official Notices",
          "text": "Always confirm dates, syllabus updates, and exam rules directly on official NTA portals."
        },
        {
          "lead": "4. Get a 15-Min Senior Reality Check",
          "text": "Book a 1:1 call or explore a mentor cohort with an AIIMS/GMC topper on Mentskool."
        }
      ]
    },
    {
      "heading": "Weekly Study Rhythm & Time Allocation Around Aldehydes Ketones Reactions",
      "paragraphs": [
        "Even the best notes on Aldehydes Ketones Reactions fail if you do not schedule regular active revision alongside your coaching classes or self-study.",
        "Top rankers protect small daily review slots instead of cramming everything in the last month before the exam."
      ],
      "table": {
        "caption": "Recommended Weekly Revision Cadence",
        "headers": [
          "Day",
          "Activity",
          "Time Needed"
        ],
        "rows": [
          [
            "Monday / Wednesday",
            "Core concept review + 25 untimed PYQs",
            "45–60 Mins"
          ],
          [
            "Friday",
            "Timed 20-question sprint + formula/table recall",
            "30 Mins"
          ],
          [
            "Sunday",
            "Full-syllabus mock + Mistake Notebook update",
            "45 Mins review"
          ]
        ]
      }
    },
    {
      "heading": "Self-Study vs Mass Coaching vs 1:1 Mentorship for Aldehydes Ketones Reactions",
      "paragraphs": [
        "Knowing how to approach Aldehydes Ketones Reactions is important, but your daily study environment determines whether you stay consistent for 6 to 12 months.",
        "Compare the three common preparation setups before committing your time."
      ],
      "table": {
        "caption": "Preparation Environment Comparison",
        "headers": [
          "Factor",
          "Pure Self-Study / Mass Batch",
          "1:1 Senior Mentorship (Mentskool)"
        ],
        "rows": [
          [
            "Weekly Target Clarity",
            "Generic batch schedule; easy to fall behind",
            "Tailored weekly task sheet built around your weak topics"
          ],
          [
            "Mock Error Analysis",
            "Automated percentile graph only",
            "1:1 question-by-question rough-sheet review with an IIT/AIIMS senior"
          ],
          [
            "Backlog Recovery",
            "Overwhelming piled-up lectures",
            "Structured weekend clearance blocks without missing current classes"
          ],
          [
            "Accountability",
            "Zero daily verification",
            "Daily dashboard tracking + 30-student cohort cap"
          ]
        ]
      }
    },
    {
      "heading": "Final Takeaways & Quick Action Plan for Aldehydes Ketones Reactions",
      "paragraphs": [
        "Mastering Aldehydes Ketones Reactions comes down to consistent daily execution, clean error tracking, and verifying every concept against official NTA data and standard textbooks.",
        "If you want a senior who has already cracked IIT JEE or AIIMS/NEET to review your mock test strategy or guide you inside a focused 30-student cohort, book a 1:1 call or explore Mentskool cohorts today."
      ],
      "bullets": [
        {
          "lead": "Focus on Active Recall",
          "text": "Testing beats passive re-reading every single time."
        },
        {
          "lead": "Protect Accuracy",
          "text": "Eliminating -1 negative marks is the fastest way to jump 20–40 marks."
        },
        {
          "lead": "Choose 1:1 or Cohort Support",
          "text": "Book a 1:1 session or join a mentor cohort whenever you feel stuck on backlogs or rank targets."
        }
      ]
    },
    {
      "heading": "Syllabus Alignment & Smart Time Allocation Around Aldehydes Ketones Reactions",
      "paragraphs": [
        "Always cross-check how Aldehydes Ketones Reactions fits into the latest 2027 NTA & NMC syllabus weightage before allocating deep study hours.",
        "If a sub-topic has been trimmed or deleted in the rationalized syllabus, focus only on the overlapping concepts that still appear inside active high-weightage chapters, and invest your saved hours into 30+ mark pillars."
      ],
      "table": {
        "caption": "High-ROI Time Reallocation Guide",
        "headers": [
          "Focus Area",
          "Recommended Action",
          "Expected Marks Impact"
        ],
        "rows": [
          [
            "Active Core Concepts & Overlap",
            "Master core definitions, tables & formulas",
            "+8 to +16 Marks"
          ],
          [
            "Deleted Sub-Topics (If Any)",
            "Skip low-yield details for NTA; keep brief notes for boards",
            "Saves 6–10 Study Hours"
          ],
          [
            "1:1 Mentor Syllabus Audit",
            "Confirm exact priority list with an IIT / AIIMS senior",
            "Zero wasted effort"
          ]
        ]
      }
    },
    {
      "heading": "Parent & Student Decision Guide: Next Steps After Reading Aldehydes Ketones Reactions",
      "paragraphs": [
        "Whether you are planning your next 30 days of preparation or shortlisting colleges around Aldehydes Ketones Reactions, clarity comes from speaking to someone who has already walked this exact path.",
        "Avoid relying on random social media rumors or unverified coaching claims when making high-stakes exam or counseling decisions.",
        "Use Mentskool's free 15-minute 1:1 chat or explore a 30-student mentor cohort to get direct, honest feedback from an IIT or AIIMS senior before locking your next study block."
      ],
      "bullets": [
        {
          "lead": "Zero Guesswork",
          "text": "Compare your current mock score directly against verified 2024–2026 benchmarks."
        },
        {
          "lead": "Friendly Senior Support",
          "text": "Ask anything freely — from backlog stress to exam-hall time pressure."
        },
        {
          "lead": "1:1 Call or Cohort Choice",
          "text": "Pick a personal 1:1 call or join a focused mentor cohort anytime."
        }
      ]
    },
    {
      "heading": "Quick Pre-Exam Revision & Confidence Loop for Aldehydes Ketones Reactions",
      "paragraphs": [
        "In the final 48 hours before your exam, avoid opening brand-new reference books on Aldehydes Ketones Reactions. Calmly review your highlighted formulas, exception tables, and Mistake Notebook.",
        "Arriving at the exam center well-rested and confident in your core rules protects +15 to +25 marks that stressed students lose to careless reading slips."
      ],
      "table": {
        "caption": "Final 48-Hour Confidence Checklist",
        "headers": [
          "Time Window",
          "Action Item",
          "Purpose"
        ],
        "rows": [
          [
            "T-48 Hours",
            "Scan short notes, tables & core formulas",
            "Refresh high-frequency facts cleanly"
          ],
          [
            "T-24 Hours",
            "Review Mistake Notebook entries for this topic",
            "Prevent repeating past -1 errors"
          ],
          [
            "Exam Morning",
            "Light 10-min glance + 7.5 hrs sleep prior",
            "Keep working memory sharp for 3 hours"
          ]
        ]
      }
    },
    {
      "heading": "Booklist & Practice Priority for Aldehydes Ketones Reactions (Avoid Over-Collecting)",
      "paragraphs": [
        "Many aspirants collect five different books or PDFs for Aldehydes Ketones Reactions and finish none of them. Stick strictly to one primary coaching sheet or standard textbook plus official 2019–2026 PYQs.",
        "Solving one trusted resource three times builds far stronger exam-hall confidence and speed than skimming five books once."
      ],
      "bullets": [
        {
          "lead": "Step 1 — Core Notes & NCERT",
          "text": "Lock every definition, sign rule, and standard derivation cleanly before jumping to hard problems."
        },
        {
          "lead": "Step 2 — Official 2019–2026 PYQs",
          "text": "Solve the last 7 years of official exam questions under a strict stopwatch to build pattern recognition."
        },
        {
          "lead": "Step 3 — 1:1 or Cohort Mock Review",
          "text": "Get weekly feedback from an IIT or AIIMS senior on Mentskool so blind spots are fixed immediately."
        }
      ]
    },
    {
      "heading": "1:1 Mentorship vs Cohort Guidance for Aldehydes Ketones Reactions",
      "paragraphs": [
        "Students who want personalized accountability for Aldehydes Ketones Reactions can choose between a 1:1 strategy call with a verified ranker or a structured peer cohort depending on their current mock score and daily routine.",
        "Both formats focus on weekly target tracking, Mistake Notebook audits, and timed paper-solving discipline without generic lectures."
      ],
      "bullets": [
        {
          "lead": "Choose 1:1 Mentorship (/book-call)",
          "text": "Best if you have uneven subject scores, heavy backlogs, or need custom weekly targets built around your school or coaching schedule."
        },
        {
          "lead": "Choose Mentor Cohort (/cohort)",
          "text": "Best if you want daily peer accountability, fixed revision milestones, and regular group strategy check-ins with an IIT or AIIMS mentor."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which compound gives Tollens test but fails Fehling's test?",
      "answer": "Benzaldehyde (aromatic aldehyde) gives a positive Tollens silver mirror test but fails Fehling's test."
    },
    {
      "question": "When do you choose Wolff-Kishner over Clemmensen reduction?",
      "answer": "Use Wolff-Kishner (basic) if the molecule has acid-sensitive groups like -OH or alkenes; use Clemmensen (acidic) if base-sensitive groups like esters or halides are present."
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
      "href": "/cohort"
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
