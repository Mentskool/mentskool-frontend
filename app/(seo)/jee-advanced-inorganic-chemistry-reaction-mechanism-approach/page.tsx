import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-inorganic-chemistry-reaction-mechanism-approach",
  "breadcrumbLabel": "Advanced Inorganic Reaction Logic",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Inorganic Chemistry: Reasoning Reactions Without Blind Rote Memorization",
  "metaDescription": "Master JEE Advanced Inorganic Chemistry by understanding Redox potentials, Acid-Base Hydrolysis, Disproportionation, and Thermal Decomposition mechanisms.",
  "keywords": [
    "JEE Advanced inorganic chemistry reaction mechanism",
    "hydrolysis covalent halides mechanism",
    "disproportionation Frost diagram JEE",
    "thermal decomposition nitrates carbonates"
  ],
  "h1": "JEE Advanced Inorganic Chemistry: The Logical Reaction Approach",
  "readTime": "12 min read",
  "quickSummary": "Unlike JEE Main which tests isolated NCERT facts, JEE Advanced Inorganic Chemistry tests multi-step reaction deductions in Comprehension Paragraphs and Matrix Matches. Once you anchor reactions on 4 core mechanisms—Hydrolysis, Redox/Frost Stability, Thermal Decomposition, and Complexation—you can predict unfamiliar reactions logically.",
  "sections": [
    {
      "heading": "The 4 Governing Mechanisms of Inorganic Reactions",
      "paragraphs": [
        "Instead of memorizing 300 equations separately, classify every inorganic reaction into one of these four logical buckets."
      ],
      "table": {
        "caption": "Logical Inorganic Reaction Framework for JEE Advanced",
        "headers": [
          "Mechanism Type",
          "Governing Rule",
          "Classic JEE Advanced Example"
        ],
        "rows": [
          [
            "Covalent Halide Hydrolysis",
            "Water attacks empty d/p orbital of central atom",
            "NCl₃ + H₂O → NH₃ + HOCl; PCl₃ + H₂O → H₃PO₃ + HCl (NO oxidation state change!)"
          ],
          [
            "Frost / Latimer Redox",
            "Species with higher E°_right than E°_left disproportionates",
            "Cu⁺ → Cu²⁺ + Cu; MnO₄²⁻ → MnO₄⁻ + MnO₂ in acidic medium"
          ],
          [
            "Thermal Decomposition",
            "High-charge cations polarize anions; ammonium salts redox",
            "(NH₄)₂Cr₂O₇ → N₂ + Cr₂O₃ + H₂O; NH₄NO₃ → N₂O; NH₄NO₂ → N₂"
          ],
          [
            "Ligand / Solubility Shift",
            "Le Chatelier + K_sp < Q shifts precipitates into complexes",
            "AgCl dissolves in NH₃ forming [Ag(NH₃)₂]⁺; AgI does NOT (too low K_sp)"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Topic-Wise Analysis (2020–2026)",
        "href": "/jee-advanced-topic-wise-analysis-2020-to-2026"
      }
    },
    {
      "heading": "Hydrolysis Without Oxidation-State Change (Golden Rule)",
      "paragraphs": [
        "In normal covalent halide hydrolysis, the central atom's oxidation state NEVER changes! Just count its oxidation number and write the corresponding oxyacid."
      ],
      "formulaBox": {
        "label": "Oxyacid Prediction Rule",
        "formula": "PCl₃ (+3) → H₃PO₃ (+3)   |   PCl₅ (+5) → H₃PO₄ (+5)   |   SiCl₄ (+4) → Si(OH)₄ (+4)",
        "example": "Because NCl₃ has N(-3) and Cl(+1) (more electronegative N pulls electrons), hydrolysis gives NH₃ + 3HOCl instead of HNO₂!"
      },
      "bullets": [
        {
          "lead": "Nitrate Heating Rule",
          "text": "Group 1 (NaNO₃ → NaNO₂ + O₂); LiNO₃ & All Group 2/d-block nitrates → Metal Oxide + NO₂ + O₂."
        },
        {
          "lead": "Amphoteric Oxides/Hydroxides",
          "text": "Remember 'Zn, Al, Pb, Sn, Cr, Be, Sb, Ga' dissolve in BOTH acids and strong NaOH!"
        }
      ]
    },
    {
      "heading": "How NTA Frames Traps in Advanced Inorganic Reaction Logic (And How to Spot Them Fast)",
      "paragraphs": [
        "Knowing the formulas for Advanced Inorganic Reaction Logic is only step one. In JEE Main and JEE Advanced, most lost marks happen because of small wording twists or hidden domain limits.",
        "Top rankers protect their score by running a 10-second sanity check before marking an option. Look closely at every sign, unit, and boundary condition."
      ],
      "table": {
        "caption": "Common Exam Traps vs Safe Checks for Advanced Inorganic Reaction Logic",
        "headers": [
          "Trap Type",
          "What Goes Wrong",
          "10-Second Safe Check"
        ],
        "rows": [
          [
            "Domain & Division by Zero",
            "Canceling a variable factor erases a valid root or solution",
            "Check if the canceled factor equals zero separately"
          ],
          [
            "Sign & Frame Convention",
            "Mixing up clockwise vs anti-clockwise or axis signs",
            "Draw a quick labeled sketch on your rough pad first"
          ],
          [
            "Unit & Constant Mismatch",
            "Using SI units in half the problem and CGS/eV in the rest",
            "Write units next to every given number before multiplying"
          ],
          [
            "Numerical Rounding",
            "Rounding intermediate steps shifts integer answers by ±1",
            "Keep fractions exact until the final calculation line"
          ]
        ]
      }
    },
    {
      "heading": "Step-by-Step 7-Day Revision Plan for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "You do not need to solve 400 random problems to master Advanced Inorganic Reaction Logic. Solving 60 to 80 high-quality official PYQs with proper review builds far stronger accuracy.",
        "Split your revision across short, focused daily blocks so your speed stays sharp alongside school or coaching homework."
      ],
      "table": {
        "caption": "7-Day Mastery Schedule for Advanced Inorganic Reaction Logic",
        "headers": [
          "Day",
          "Focus Task",
          "Target Output"
        ],
        "rows": [
          [
            "Day 1–2",
            "Review core formulas & solve 20 foundational problems untimed",
            "Zero concept gaps; clean derivation flow"
          ],
          [
            "Day 3–4",
            "Solve 25 JEE Main / Advanced PYQs (2020–2026) under a stopwatch",
            "Under 2 minutes per question"
          ],
          [
            "Day 5",
            "Audit every wrong or slow question in a Mistake Notebook",
            "Spot recurring sign or setup patterns"
          ],
          [
            "Day 6–7",
            "Take a 20-question mixed timed sprint & re-solve marked errors",
            "85%+ accuracy with zero silly slips"
          ]
        ]
      }
    },
    {
      "heading": "Rough-Sheet & Exam-Hall Time Strategy for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "During the 180-minute CBT exam, messy rough work is the silent killer of Advanced Inorganic Reaction Logic accuracy. Divide each scribble sheet into neat numbered boxes so you can re-check a step in 5 seconds.",
        "Respect the 2.5-minute cutoff rule: if a question stalls after 150 seconds, mark it for Review & Next and secure easier +4 marks elsewhere first."
      ],
      "bullets": [
        {
          "lead": "Number Your Rough Boxes",
          "text": "Write Q-numbers clearly in each box so Pass-2 verification never starts from scratch."
        },
        {
          "lead": "Test Extreme Cases",
          "text": "When choosing between symbolic options, plug in simple values like 0, 1, or 90° to eliminate wrong choices instantly."
        },
        {
          "lead": "Never Guess Blindly",
          "text": "Only mark an MCQ if you have narrowed it down cleanly; avoid -1 negative marks on wild guesses."
        }
      ],
      "mustRead": {
        "label": "JEE Main Integration Problems: Shortcut Methods & King's Rule",
        "href": "/jee-main-integration-problems-shortcut-methods"
      }
    },
    {
      "heading": "How 1:1 IITian Mentorship Fixes Advanced Inorganic Reaction Logic Mistakes Faster",
      "paragraphs": [
        "Most JEE aspirants already have good lecture notes for Advanced Inorganic Reaction Logic. What makes the difference between 95 percentile and 99.5+ percentile is having an IITian senior inspect your actual rough sheets.",
        "On Mentskool, your 1:1 mentor from IIT Bombay, IIT Delhi, or top IITs audits your weekly mock tests question by question, builds custom target sheets, and tracks your daily problem count on a live dashboard.",
        "If you want a personalized study roadmap without rigid annual lock-ins, book a Free 1:1 Strategy Call (₹0) on Mentskool today."
      ],
      "bullets": [
        {
          "lead": "94% Daily Accountability",
          "text": "Log solved problems every evening so backlogs never pile up."
        },
        {
          "lead": "Strict 30-Student Cap",
          "text": "Every mentor works with at most 30 students for real 1-on-1 attention."
        },
        {
          "lead": "Month-to-Month Freedom",
          "text": "Zero long-term contracts and instant mentor switching anytime."
        }
      ]
    },
    {
      "heading": "Worked Example Walkthroughs for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Seeing a rule in action makes Advanced Inorganic Reaction Logic far easier to remember than reading abstract theory. Study how a top ranker breaks down a typical exam question step by step.",
        "Notice how each step isolates the exact formula first before plugging in any numbers."
      ],
      "formulaBox": {
        "label": "3-Step Exam Solving Framework",
        "formula": "1. Identify Pattern  →  2. Apply Shortcut / Symmetry  →  3. Run Boundary Check",
        "example": "When tackling Advanced Inorganic Reaction Logic, spend the first 15 seconds classifying the question type before writing algebra—this alone prevents 80% of wasted rough work."
      },
      "table": {
        "caption": "Class 11 vs Class 12 vs Dropper Strategy for Advanced Inorganic Reaction Logic",
        "headers": [
          "Student Stage",
          "Primary Priority",
          "Weekly Time Allocation"
        ],
        "rows": [
          [
            "Class 11 Student",
            "Build strong first-principles intuition without rushing shortcuts",
            "3–4 Hours/week alongside coaching"
          ],
          [
            "Class 12 Student",
            "Balance school boards with timed JEE Main & Advanced PYQ sprints",
            "2–3 Hours/week focused drills"
          ],
          [
            "JEE Dropper / Repeater",
            "Eliminate recurring mock errors & hit sub-90-second solve speed",
            "Daily 45-min error-log practice"
          ]
        ]
      }
    },
    {
      "heading": "Booklist & Resource Priority for Advanced Inorganic Reaction Logic (Don't Over-Collect)",
      "paragraphs": [
        "Many students buy five different books for Advanced Inorganic Reaction Logic and finish none of them. Stick strictly to one primary coaching sheet or standard textbook plus official 2019–2026 PYQs.",
        "Solving one trusted resource three times beats skimming five books once."
      ],
      "bullets": [
        {
          "lead": "Step 1 — NCERT / Coaching Notes",
          "text": "Lock every core definition, sign rule, and standard derivation cleanly."
        },
        {
          "lead": "Step 2 — Official JEE Main PYQs",
          "text": "Solve the last 6 years of shift papers to build rapid pattern recognition."
        },
        {
          "lead": "Step 3 — JEE Advanced Archive",
          "text": "Practice multi-concept problems to stress-test your conceptual depth."
        }
      ]
    },
    {
      "heading": "Mock Test Score Impact: What Mastering Advanced Inorganic Reaction Logic Adds to Your Rank",
      "paragraphs": [
        "In a competitive exam where 10 marks can shift your All India Rank by thousands, turning Advanced Inorganic Reaction Logic into a 100% accuracy zone creates an immediate percentile cushion.",
        "Track your accuracy percentage across 3 consecutive Sunday mocks before moving on."
      ],
      "table": {
        "caption": "Accuracy Target Progression",
        "headers": [
          "Mock Stage",
          "Target Accuracy",
          "Target Time Per Question"
        ],
        "rows": [
          [
            "Mock 1 (Baseline)",
            "60% – 70%",
            "2.5 – 3.0 Minutes"
          ],
          [
            "Mock 2 (Post-Error Audit)",
            "80% – 85%",
            "1.5 – 2.0 Minutes"
          ],
          [
            "Mock 3 (Exam Ready)",
            "90% – 100%",
            "60 – 90 Seconds"
          ]
        ]
      }
    },
    {
      "heading": "Common Mistakes Students Make Regarding Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Even well-prepared students often lose valuable marks or time on Advanced Inorganic Reaction Logic due to small avoidable habits during preparation or exam day.",
        "Review these four common pitfalls carefully before locking your weekly study plan."
      ],
      "table": {
        "caption": "Pitfalls vs Smart Fixes for Advanced Inorganic Reaction Logic",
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
      "heading": "Step-by-Step Verification & Planning Checklist for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Before moving on to the next chapter or monthly milestone around Advanced Inorganic Reaction Logic, walk through this short 4-step verification checklist.",
        "Having every target, formula, and error pattern written down removes last-minute guesswork and keeps stress low."
      ],
      "bullets": [
        {
          "lead": "1. Benchmark Your Current Score",
          "text": "Check where your latest full-syllabus mock places you relative to Advanced Inorganic Reaction Logic targets."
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
          "text": "Book a 1:1 call or explore a mentor cohort with an IITian on Mentskool."
        }
      ]
    },
    {
      "heading": "Weekly Study Rhythm & Time Allocation Around Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Even the best notes on Advanced Inorganic Reaction Logic fail if you do not schedule regular active revision alongside your coaching classes or self-study.",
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
      "heading": "Self-Study vs Mass Coaching vs 1:1 Mentorship for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Knowing how to approach Advanced Inorganic Reaction Logic is important, but your daily study environment determines whether you stay consistent for 6 to 12 months.",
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
      "heading": "Final Takeaways & Quick Action Plan for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Mastering Advanced Inorganic Reaction Logic comes down to consistent daily execution, clean error tracking, and verifying every concept against official NTA data and standard textbooks.",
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
      "heading": "Syllabus Alignment & Smart Time Allocation Around Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Always cross-check how Advanced Inorganic Reaction Logic fits into the latest 2027 NTA & NMC syllabus weightage before allocating deep study hours.",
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
      "heading": "Parent & Student Decision Guide: Next Steps After Reading Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Whether you are planning your next 30 days of preparation or shortlisting colleges around Advanced Inorganic Reaction Logic, clarity comes from speaking to someone who has already walked this exact path.",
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
      "heading": "Quick Pre-Exam Revision & Confidence Loop for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "In the final 48 hours before your exam, avoid opening brand-new reference books on Advanced Inorganic Reaction Logic. Calmly review your highlighted formulas, exception tables, and Mistake Notebook.",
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
      "heading": "Booklist & Practice Priority for Advanced Inorganic Reaction Logic (Avoid Over-Collecting)",
      "paragraphs": [
        "Many aspirants collect five different books or PDFs for Advanced Inorganic Reaction Logic and finish none of them. Stick strictly to one primary coaching sheet or standard textbook plus official 2019–2026 PYQs.",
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
      "heading": "1:1 Mentorship vs Cohort Guidance for Advanced Inorganic Reaction Logic",
      "paragraphs": [
        "Students who want personalized accountability for Advanced Inorganic Reaction Logic can choose between a 1:1 strategy call with a verified ranker or a structured peer cohort depending on their current mock score and daily routine.",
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
      "question": "Why does NCl₃ hydrolyze to NH₃ + HOCl while PCl₃ gives H₃PO₃ + HCl?",
      "answer": "In NCl₃, Nitrogen is more electronegative than Chlorine, so water attacks Cl (+1) via its empty 3d orbitals, yielding HOCl and NH₃."
    },
    {
      "question": "Which metal nitrates give Metal Nitrite + O₂ on heating?",
      "answer": "Group 1 nitrates (Na, K, Rb, Cs) except Lithium (LiNO₃ gives Li₂O + NO₂ + O₂)."
    },
    {
      "question": "Why does AgI not dissolve in aqueous NH₃ while AgCl does?",
      "answer": "AgI has an extremely low K_sp (8 × 10⁻¹⁷), so [Ag(NH₃)₂]⁺ formation cannot pull enough Ag⁺ into solution."
    },
    {
      "question": "What gas is evolved on heating Ammonium Dichromate?",
      "answer": "Nitrogen gas (N₂) along with green Cr₂O₃ and H₂O."
    },
    {
      "question": "Which transition metal oxides are amphoteric?",
      "answer": "Cr₂O₃, V₂O₅, ZnO, MnO₂ (and Al₂O₃, PbO, SnO, BeO among main group)."
    },
    {
      "question": "How can Mentskool help with JEE Advanced Chemistry?",
      "answer": "Mentskool IITian mentors walk you through multi-step synthesis cascades and salt-analysis deduction paragraphs 1-on-1."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Main Maths Weightage 2027",
      "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027",
      "tag": "Maths"
    },
    {
      "label": "JEE Main Physics Weightage",
      "href": "/jee-main-physics-chapter-wise-weightage-last-3-years",
      "tag": "Physics"
    },
    {
      "label": "JEE Main Chemistry Weightage",
      "href": "/jee-main-chemistry-chapter-wise-weightage-analysis",
      "tag": "Chemistry"
    },
    {
      "label": "Book 1:1 IITian Call (₹0)",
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
