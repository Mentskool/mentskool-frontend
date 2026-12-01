import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-binomial-theorem-coefficient-extraction-tricks",
  "breadcrumbLabel": "Binomial Theorem Extraction Tricks",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Binomial Theorem: Coefficient Extraction, Remainder & Multinomial Tricks",
  "metaDescription": "Solve JEE Main Binomial Theorem questions in under 60 seconds. Master general term T_{r+1}, multinomial coefficient extraction, and remainder modulo tricks.",
  "keywords": [
    "JEE Main binomial theorem tricks",
    "remainder problems binomial theorem JEE",
    "multinomial theorem coefficient extraction",
    "sum of binomial coefficients JEE"
  ],
  "h1": "JEE Main Binomial Theorem: Coefficient Extraction & Remainder Tricks",
  "readTime": "12 min read",
  "quickSummary": "Binomial Theorem consistently contributes 1 to 2 questions (4–8 marks) in every JEE Main shift. Over 75% of recent NTA questions test just three rapid techniques: General Term exponent matching, Remainder via (k·m ± 1)ⁿ splitting, and Multinomial coefficient extraction.",
  "sections": [
    {
      "heading": "General Term & Multinomial Coefficient Extraction",
      "paragraphs": [
        "For any two-term expansion (axᵖ + bx^q)ⁿ, write T_{r+1} = ⁿC_r aⁿ⁻ʳ bʳ x^(np - pr + qr) and equate the exponent directly to the target power."
      ],
      "table": {
        "caption": "Binomial Theorem High-Frequency Question Models",
        "headers": [
          "Question Type",
          "Fast Shortcut",
          "Typical Solve Time"
        ],
        "rows": [
          [
            "Term Independent of x",
            "Set r = np / (p - q) directly for (axᵖ + b/x^q)ⁿ",
            "25 Seconds"
          ],
          [
            "Remainder of aⁿ ÷ m",
            "Rewrite a = k·m ± 1 so all terms except (±1)ⁿ vanish!",
            "35 Seconds"
          ],
          [
            "Last 2 Digits of aⁿ",
            "Compute Remainder modulo 100 via Binomial split",
            "40 Seconds"
          ],
          [
            "Multinomial (x + y + z)ⁿ",
            "∑ [n! / (r₁! r₂! r₃!)] x^r₁ y^r₂ z^r₃ with r₁+r₂+r₃ = n",
            "45 Seconds"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main Sequence & Series Telescoping Trick",
        "href": "/jee-main-sequence-series-telescoping-trick"
      }
    },
    {
      "heading": "Remainder Trick: Always Aim for ±1 Inside the Bracket",
      "paragraphs": [
        "Never expand large powers! Group powers of the base until you land 1 above or 1 below a multiple of the divisor."
      ],
      "formulaBox": {
        "label": "Remainder Modulo Shortcut",
        "formula": "To find 3²⁰²⁷ mod 5: write 3² = 9 = 10 - 1 ≡ -1 (mod 5)",
        "example": "3²⁰²⁷ = 3 · (3²)¹⁰¹³ = 3 · (10 - 1)¹⁰¹³ ≡ 3(-1)¹⁰¹³ = -3 ≡ +2 (Remainder = 2) in 20 seconds!"
      },
      "bullets": [
        {
          "lead": "Sum of Even/Odd Coefficients",
          "text": "C₀ + C₂ + C₄ + ... = C₁ + C₃ + C₅ + ... = 2ⁿ⁻¹."
        },
        {
          "lead": "Vandermonde Product Identity",
          "text": "∑ (ⁿC_r)² = ²ⁿC_n (pick r from first n and n-r from second n!)."
        }
      ]
    },
    {
      "heading": "How NTA Frames Traps in Binomial Theorem Extraction Tricks (And How to Spot Them Fast)",
      "paragraphs": [
        "Knowing the formulas for Binomial Theorem Extraction Tricks is only step one. In JEE Main and JEE Advanced, most lost marks happen because of small wording twists or hidden domain limits.",
        "Top rankers protect their score by running a 10-second sanity check before marking an option. Look closely at every sign, unit, and boundary condition."
      ],
      "table": {
        "caption": "Common Exam Traps vs Safe Checks for Binomial Theorem Extraction Tricks",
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
      "heading": "Step-by-Step 7-Day Revision Plan for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "You do not need to solve 400 random problems to master Binomial Theorem Extraction Tricks. Solving 60 to 80 high-quality official PYQs with proper review builds far stronger accuracy.",
        "Split your revision across short, focused daily blocks so your speed stays sharp alongside school or coaching homework."
      ],
      "table": {
        "caption": "7-Day Mastery Schedule for Binomial Theorem Extraction Tricks",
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
      "heading": "Rough-Sheet & Exam-Hall Time Strategy for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "During the 180-minute CBT exam, messy rough work is the silent killer of Binomial Theorem Extraction Tricks accuracy. Divide each scribble sheet into neat numbered boxes so you can re-check a step in 5 seconds.",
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
      "heading": "How 1:1 IITian Mentorship Fixes Binomial Theorem Extraction Tricks Mistakes Faster",
      "paragraphs": [
        "Most JEE aspirants already have good lecture notes for Binomial Theorem Extraction Tricks. What makes the difference between 95 percentile and 99.5+ percentile is having an IITian senior inspect your actual rough sheets.",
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
      "heading": "Worked Example Walkthroughs for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Seeing a rule in action makes Binomial Theorem Extraction Tricks far easier to remember than reading abstract theory. Study how a top ranker breaks down a typical exam question step by step.",
        "Notice how each step isolates the exact formula first before plugging in any numbers."
      ],
      "formulaBox": {
        "label": "3-Step Exam Solving Framework",
        "formula": "1. Identify Pattern  →  2. Apply Shortcut / Symmetry  →  3. Run Boundary Check",
        "example": "When tackling Binomial Theorem Extraction Tricks, spend the first 15 seconds classifying the question type before writing algebra—this alone prevents 80% of wasted rough work."
      },
      "table": {
        "caption": "Class 11 vs Class 12 vs Dropper Strategy for Binomial Theorem Extraction Tricks",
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
      "heading": "Booklist & Resource Priority for Binomial Theorem Extraction Tricks (Don't Over-Collect)",
      "paragraphs": [
        "Many students buy five different books for Binomial Theorem Extraction Tricks and finish none of them. Stick strictly to one primary coaching sheet or standard textbook plus official 2019–2026 PYQs.",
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
      "heading": "Mock Test Score Impact: What Mastering Binomial Theorem Extraction Tricks Adds to Your Rank",
      "paragraphs": [
        "In a competitive exam where 10 marks can shift your All India Rank by thousands, turning Binomial Theorem Extraction Tricks into a 100% accuracy zone creates an immediate percentile cushion.",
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
      "heading": "Common Mistakes Students Make Regarding Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Even well-prepared students often lose valuable marks or time on Binomial Theorem Extraction Tricks due to small avoidable habits during preparation or exam day.",
        "Review these four common pitfalls carefully before locking your weekly study plan."
      ],
      "table": {
        "caption": "Pitfalls vs Smart Fixes for Binomial Theorem Extraction Tricks",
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
      "heading": "Step-by-Step Verification & Planning Checklist for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Before moving on to the next chapter or monthly milestone around Binomial Theorem Extraction Tricks, walk through this short 4-step verification checklist.",
        "Having every target, formula, and error pattern written down removes last-minute guesswork and keeps stress low."
      ],
      "bullets": [
        {
          "lead": "1. Benchmark Your Current Score",
          "text": "Check where your latest full-syllabus mock places you relative to Binomial Theorem Extraction Tricks targets."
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
      "heading": "Weekly Study Rhythm & Time Allocation Around Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Even the best notes on Binomial Theorem Extraction Tricks fail if you do not schedule regular active revision alongside your coaching classes or self-study.",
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
      "heading": "Self-Study vs Mass Coaching vs 1:1 Mentorship for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Knowing how to approach Binomial Theorem Extraction Tricks is important, but your daily study environment determines whether you stay consistent for 6 to 12 months.",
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
      "heading": "Final Takeaways & Quick Action Plan for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Mastering Binomial Theorem Extraction Tricks comes down to consistent daily execution, clean error tracking, and verifying every concept against official NTA data and standard textbooks.",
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
      "heading": "Syllabus Alignment & Smart Time Allocation Around Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Always cross-check how Binomial Theorem Extraction Tricks fits into the latest 2027 NTA & NMC syllabus weightage before allocating deep study hours.",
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
      "heading": "Parent & Student Decision Guide: Next Steps After Reading Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Whether you are planning your next 30 days of preparation or shortlisting colleges around Binomial Theorem Extraction Tricks, clarity comes from speaking to someone who has already walked this exact path.",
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
      "heading": "Quick Pre-Exam Revision & Confidence Loop for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "In the final 48 hours before your exam, avoid opening brand-new reference books on Binomial Theorem Extraction Tricks. Calmly review your highlighted formulas, exception tables, and Mistake Notebook.",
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
      "heading": "Booklist & Practice Priority for Binomial Theorem Extraction Tricks (Avoid Over-Collecting)",
      "paragraphs": [
        "Many aspirants collect five different books or PDFs for Binomial Theorem Extraction Tricks and finish none of them. Stick strictly to one primary coaching sheet or standard textbook plus official 2019–2026 PYQs.",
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
      "heading": "1:1 Mentorship vs Cohort Guidance for Binomial Theorem Extraction Tricks",
      "paragraphs": [
        "Students who want personalized accountability for Binomial Theorem Extraction Tricks can choose between a 1:1 strategy call with a verified ranker or a structured peer cohort depending on their current mock score and daily routine.",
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
      "question": "How many questions come from Binomial Theorem in JEE Main?",
      "answer": "1 to 2 questions (4–8 marks) appear in virtually every JEE Main shift."
    },
    {
      "question": "What is the fastest way to find the term independent of x in (axᵖ + b/x^q)ⁿ?",
      "answer": "Use r = np / (p + q) directly (if b/x^q is in denominator with +q). If r is not a non-negative integer ≤ n, no independent term exists."
    },
    {
      "question": "What is the negative-remainder trick?",
      "answer": "If binomial remainder gives a negative number like -3 modulo 5, add the divisor 5 to get the true positive remainder +2."
    },
    {
      "question": "How do you find the sum of all coefficients in any polynomial/binomial?",
      "answer": "Put every variable equal to 1 (x = y = z = 1)."
    },
    {
      "question": "What is the value of ∑ r · ⁿC_r from r = 0 to n?",
      "answer": "n · 2ⁿ⁻¹ (proved immediately by differentiating (1 + x)ⁿ and setting x = 1)."
    },
    {
      "question": "How can Mentskool help improve my JEE Algebra speed?",
      "answer": "Mentskool IITian mentors train you on fast number-theory and binomial shortcuts in weekly 1:1 sessions."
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
