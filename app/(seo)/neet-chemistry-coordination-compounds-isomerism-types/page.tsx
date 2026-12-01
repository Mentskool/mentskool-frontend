import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-coordination-compounds-isomerism-types",
  "breadcrumbLabel": "Coordination Compounds Isomerism",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Coordination Compounds: Isomerism & CFT Guide",
  "metaDescription": "Master structural and stereoisomerism in coordination compounds, IUPAC naming, VBT hybridization, and CFT splitting for NEET.",
  "keywords": [
    "NEET coordination compounds",
    "coordination isomerism NEET",
    "CFT splitting NEET"
  ],
  "h1": "NEET Chemistry Coordination Compounds: Isomerism & CFT Guide",
  "readTime": "12 min read",
  "quickSummary": "Coordination Compounds is the highest-weightage Inorganic Chemistry chapter in NEET (2 to 3 questions). Master structural isomerism, cis-trans/optical counts, and Crystal Field Theory cleanly.",
  "sections": [
    {
      "heading": "1. Structural & Stereoisomerism Quick Reference",
      "paragraphs": [
        "In NEET Chemistry, isomerism questions test whether you can spot linkage (ambidentate ligands like NO2-, SCN-, CN-), ionization, hydrate/solvate, and coordination isomerism.",
        "For stereoisomerism, square planar [Ma2b2] shows 2 geometrical isomers (cis and trans) and NO optical isomerism because of the molecular plane of symmetry."
      ],
      "table": {
        "headers": [
          "Complex Type",
          "Geometrical Isomers",
          "Optical Isomers",
          "Total Stereoisomers"
        ],
        "rows": [
          [
            "[Ma4b2] or [Ma2b4]",
            "2 (cis, trans)",
            "0",
            "2"
          ],
          [
            "[Ma3b3] (Octahedral)",
            "2 (fac, mer)",
            "0",
            "2"
          ],
          [
            "[M(AA)2 a2]",
            "2 (cis, trans)",
            "cis is optically active (2)",
            "3"
          ],
          [
            "[M(AA)3]",
            "0",
            "2 (d and l)",
            "2"
          ],
          [
            "[Mabcd] (Square planar)",
            "3",
            "0 (plane of symmetry)",
            "3"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. VBT Hybridization & CFT Spectrochemical Series",
      "paragraphs": [
        "Strong field ligands (CO, CN-, en, NH3) pair electrons in 3d orbitals, forming inner-orbital d2sp3 (octahedral) or dsp2 (square planar) low-spin complexes.",
        "Remember the spectrochemical series order: I- < Br- < SCN- < Cl- < F- < OH- < C2O4^2- < H2O < NCS- < edta^4- < NH3 < en < CN- < CO."
      ],
      "formulaBox": {
        "label": "Spin-Only Magnetic Moment Formula",
        "formula": "mu = sqrt(n * (n + 2)) BM  (n = number of unpaired electrons)",
        "example": "If n = 4 unpaired electrons (high-spin d6 like [Fe(H2O)6]2+), mu = sqrt(4*6) = sqrt(24) = 4.90 BM."
      },
      "bullets": [
        {
          "lead": "Ambidentate Ligands",
          "text": "NO2- (N or O), SCN- (S or N), CN- (C or N) produce linkage isomerism."
        },
        {
          "lead": "Tetrahedral Splitting",
          "text": "Delta_t = (4/9) * Delta_o; tetrahedral complexes are almost always high spin."
        },
        {
          "lead": "EDTA4- Denticity",
          "text": "Hexadentate ligand (2 N + 4 O donors), forms stable 5-membered chelate rings."
        }
      ]
    },
    {
      "heading": "How NTA Frames Statement & Match Traps in Coordination Compounds Isomerism",
      "paragraphs": [
        "In recent NEET UG exams, direct 1-line recall questions on Coordination Compounds Isomerism have been replaced by Statement I / Statement II, Assertion-Reason, and 4-row Match-the-Following grids.",
        "Even if you know 95% of NCERT, missing one qualifier word like 'only', 'always', 'generally', or 'except' turns an easy +4 into -1."
      ],
      "table": {
        "caption": "NTA Question Formats & Fast Solving Rules for Coordination Compounds Isomerism",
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
      "heading": "NCERT Diagram & Active-Recall Checklist for Coordination Compounds Isomerism",
      "paragraphs": [
        "Passive re-reading gives a false sense of confidence. Instead, use the 1-3-7-21 active-recall rhythm for Coordination Compounds Isomerism so every diagram label, number, and exception stays sharp until exam day.",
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
      "heading": "Exam-Hall Speed & OMR Protocol for Coordination Compounds Isomerism",
      "paragraphs": [
        "With 180 compulsory questions in 180 minutes, finishing Biology in 40 to 45 minutes gives you a huge cushion for Physics and Chemistry.",
        "Spend no more than 25–30 seconds per question on Coordination Compounds Isomerism, and bubble your OMR sheet in clean 15-question blocks so you never shift a row by mistake."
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
      "heading": "How 1:1 AIIMS/GMC Mentorship Boosts Your Coordination Compounds Isomerism Score",
      "paragraphs": [
        "Most NEET aspirants hovering around 520–580 already work hard—they simply lack a structured weekly error-audit system and consistent daily NCERT targets for Coordination Compounds Isomerism.",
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
      "heading": "Class 11 vs Class 12 vs Dropper Study Plan for Coordination Compounds Isomerism",
      "paragraphs": [
        "Your exact weekly approach to Coordination Compounds Isomerism depends on how many months remain before NEET UG. Fresh Class 11/12 students need slow, visual understanding first, while droppers need high-speed Statement I/II accuracy.",
        "Use the table below to set a realistic weekly target without burning out."
      ],
      "table": {
        "caption": "Stage-Wise Study Schedule for Coordination Compounds Isomerism",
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
      "heading": "Top 5 Myths About Coordination Compounds Isomerism That Cost NEET Aspirants Marks",
      "paragraphs": [
        "Misleading coaching advice often pushes students to memorize out-of-syllabus facts for Coordination Compounds Isomerism while ignoring simple NCERT sentences.",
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
      "heading": "Quick Pre-Exam Checklist for Coordination Compounds Isomerism (Final 48 Hours)",
      "paragraphs": [
        "In the final two days before NEET UG, never open unfamiliar study material on Coordination Compounds Isomerism. Stick to calm, high-confidence consolidation.",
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
      "heading": "How Parents & Students Can Track Weekly Progress on Coordination Compounds Isomerism",
      "paragraphs": [
        "Consistent small wins in Coordination Compounds Isomerism add up quickly across 180+ NEET chapters. Tracking weekly accuracy percentage rather than just hours studied keeps stress low and confidence high.",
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
      "heading": "Common Mistakes Students Make Regarding Coordination Compounds Isomerism",
      "paragraphs": [
        "Even well-prepared students often lose valuable marks or time on Coordination Compounds Isomerism due to small avoidable habits during preparation or exam day.",
        "Review these four common pitfalls carefully before locking your weekly study plan."
      ],
      "table": {
        "caption": "Pitfalls vs Smart Fixes for Coordination Compounds Isomerism",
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
      "heading": "Step-by-Step Verification & Planning Checklist for Coordination Compounds Isomerism",
      "paragraphs": [
        "Before moving on to the next chapter or monthly milestone around Coordination Compounds Isomerism, walk through this short 4-step verification checklist.",
        "Having every target, formula, and error pattern written down removes last-minute guesswork and keeps stress low."
      ],
      "bullets": [
        {
          "lead": "1. Benchmark Your Current Score",
          "text": "Check where your latest full-syllabus mock places you relative to Coordination Compounds Isomerism targets."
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
      "heading": "Weekly Study Rhythm & Time Allocation Around Coordination Compounds Isomerism",
      "paragraphs": [
        "Even the best notes on Coordination Compounds Isomerism fail if you do not schedule regular active revision alongside your coaching classes or self-study.",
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
      "heading": "Self-Study vs Mass Coaching vs 1:1 Mentorship for Coordination Compounds Isomerism",
      "paragraphs": [
        "Knowing how to approach Coordination Compounds Isomerism is important, but your daily study environment determines whether you stay consistent for 6 to 12 months.",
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
      "heading": "Final Takeaways & Quick Action Plan for Coordination Compounds Isomerism",
      "paragraphs": [
        "Mastering Coordination Compounds Isomerism comes down to consistent daily execution, clean error tracking, and verifying every concept against official NTA data and standard textbooks.",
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
      "heading": "Syllabus Alignment & Smart Time Allocation Around Coordination Compounds Isomerism",
      "paragraphs": [
        "Always cross-check how Coordination Compounds Isomerism fits into the latest 2027 NTA & NMC syllabus weightage before allocating deep study hours.",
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
      "heading": "Parent & Student Decision Guide: Next Steps After Reading Coordination Compounds Isomerism",
      "paragraphs": [
        "Whether you are planning your next 30 days of preparation or shortlisting colleges around Coordination Compounds Isomerism, clarity comes from speaking to someone who has already walked this exact path.",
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
      "heading": "Quick Pre-Exam Revision & Confidence Loop for Coordination Compounds Isomerism",
      "paragraphs": [
        "In the final 48 hours before your exam, avoid opening brand-new reference books on Coordination Compounds Isomerism. Calmly review your highlighted formulas, exception tables, and Mistake Notebook.",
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
      "heading": "Booklist & Practice Priority for Coordination Compounds Isomerism (Avoid Over-Collecting)",
      "paragraphs": [
        "Many aspirants collect five different books or PDFs for Coordination Compounds Isomerism and finish none of them. Stick strictly to one primary coaching sheet or standard textbook plus official 2019–2026 PYQs.",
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
      "heading": "1:1 Mentorship vs Cohort Guidance for Coordination Compounds Isomerism",
      "paragraphs": [
        "Students who want personalized accountability for Coordination Compounds Isomerism can choose between a 1:1 strategy call with a verified ranker or a structured peer cohort depending on their current mock score and daily routine.",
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
      "question": "Why do square planar complexes not show optical isomerism?",
      "answer": "All four ligands and the central metal lie in a single plane, giving a plane of symmetry that makes the molecule achiral."
    },
    {
      "question": "Which isomer of [Co(en)2Cl2]+ is optically active?",
      "answer": "Only the cis isomer is optically active (exists as d and l forms); the trans isomer has a plane of symmetry."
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
