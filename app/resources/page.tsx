import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  GraduationCap,
  Target,
  Calculator,
  ArrowRight,
  Sparkles,
  Users,
  IndianRupee,
  Clock,
  TrendingUp,
  FlaskConical,
  Brain,
  ShieldCheck,
  Calendar,
  Compass,
} from "lucide-react";
import { HeroGridBackground } from "@/components/HeroGridBackground";

export const metadata: Metadata = {
  title: "Free JEE & NEET Guides, Study Plans & Tools | Mentskool Resources",
  description:
    "Browse 990+ free study guides, subject roadmaps, exam strategy blueprints, interactive calculators, and mentorship comparisons for JEE Main, JEE Advanced, and NEET-UG aspirants.",
  keywords: [
    "JEE study guide",
    "NEET preparation guide",
    "JEE mentorship guide",
    "NEET study plan",
    "JEE marks vs percentile calculator",
    "NEET marks vs rank calculator",
    "JEE dropper strategy",
    "NEET repeater plan",
    "free JEE resources",
    "free NEET resources",
  ],
  alternates: {
    canonical: "https://mentskool.com/resources",
  },
  openGraph: {
    title: "Free JEE & NEET Guides, Study Plans & Tools | Mentskool",
    description:
      "990+ free exam guides, subject roadmaps, interactive calculators, and strategy blueprints for JEE & NEET aspirants.",
    url: "https://mentskool.com/resources",
    siteName: "Mentskool",
    images: [
      {
        url: "https://mentskool.com/logo.png",
        width: 1200,
        height: 630,
        alt: "Mentskool Resources Hub",
      },
    ],
  },
};

/* ───────────────────────────────────────────────
   Category definitions — each has a title, icon,
   description, and an array of guide links.
   ─────────────────────────────────────────────── */

interface GuideLink {
  label: string;
  href: string;
  badge?: string;
}

interface Category {
  title: string;
  icon: React.ReactNode;
  description: string;
  colorClass: string;
  borderColor: string;
  guides: GuideLink[];
}

const categories: Category[] = [
  /* ── 1. JEE Preparation & Strategy ── */
  {
    title: "JEE Preparation & Strategy",
    icon: <Target className="w-5 h-5" />,
    description:
      "Complete roadmaps, subject-wise strategies, exam-date calendars, and score-improvement blueprints for JEE Main & Advanced 2027–2028.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "Best JEE Mentorship Programs", href: "/best-jee-mentorship", badge: "Popular" },
      { label: "How to Score 99 Percentile in JEE Main", href: "/how-to-score-99-percentile-in-jee-main" },
      { label: "JEE Main 2027 Exam Dates & Calendar", href: "/jee-main-2027-exam-dates" },
      { label: "JEE Advanced 2027 Exam Date & Pattern", href: "/jee-advanced-2027-exam-date" },
      { label: "JEE Advanced Exam Pattern Guide", href: "/jee-advanced-exam-pattern-guide" },
      { label: "JEE Main Exam Pattern Changes", href: "/jee-main-exam-pattern-changes" },
      { label: "NTA 2027 Exam Calendar (JEE & NEET)", href: "/nta-2027-exam-calendar-jee-neet" },
      { label: "JEE Main Chapter-Wise Weightage Trends", href: "/jee-main-chapter-wise-weightage-trends" },
      { label: "JEE Main Last 5 Years Trends", href: "/jee-main-last-5-years-trends" },
      { label: "JEE Main Shift Difficulty Analysis", href: "/jee-main-shift-difficulty-analysis" },
      { label: "JEE Negative Marking Rules", href: "/jee-negative-marking-rules" },
      { label: "JEE 2027 Aspirant Roadmap & Study Plan", href: "/jee-2027-aspirant-roadmap-and-study-plan" },
      { label: "JEE 2027 Top 10 High-Weightage Chapters PCM", href: "/jee-2027-top-10-high-weightage-chapters-pcm" },
      { label: "JEE Study Plan With Mentor", href: "/jee-study-plan-with-mentor" },
      { label: "JEE Revision Plan", href: "/jee-revision-plan" },
      { label: "JEE Backlog Management", href: "/jee-backlog-management" },
      { label: "JEE Mock Test Analysis", href: "/jee-mock-test-analysis" },
      { label: "JEE Weak Topic Tracking", href: "/jee-weak-topic-tracking" },
      { label: "JEE Accountability Mentor", href: "/jee-accountability-mentor" },
      { label: "JEE Self-Study Timetable for Droppers", href: "/jee-self-study-timetable-for-droppers" },
      { label: "JEE Mentorship 2027", href: "/jee-mentorship-2027" },
      { label: "JEE Mentorship Fees", href: "/jee-mentorship-fees" },
      { label: "JEE 1-on-1 Mentorship", href: "/jee-1-on-1-mentorship" },
      { label: "Personalized JEE Mentorship", href: "/personalized-jee-mentorship" },
      { label: "JEE Advanced Mentorship", href: "/jee-advanced-mentorship" },
      { label: "JEE Crash Course vs 1-on-1 Mentorship", href: "/jee-crash-course-vs-1-on-1-mentorship" },
      { label: "JEE Droppers Guide", href: "/jee-droppers" },
      { label: "JEE Repeaters: Self-Study vs Coaching", href: "/jee-2027-dropper-vs-two-year-prep-analysis" },
      { label: "Class 11 Wasted — JEE 2027 Recovery", href: "/class-11-wasted-jee-2027-recovery-guide" },
      { label: "JEE 2027 Class 11 Backlog Clearance", href: "/jee-2027-class-11-backlog-clearance-strategy" },
      { label: "JEE 2027 Class 11 Syllabus Deadline", href: "/jee-2027-class-11-syllabus-completion-deadline" },
      { label: "How Many Hours to Study for JEE 2027", href: "/how-many-hours-to-study-for-jee-2027-in-class-11" },
      { label: "JEE 2027 Mock Test Analysis Template", href: "/jee-2027-mock-test-analysis-template-excel" },
      { label: "JEE 2027 Speed & Accuracy Drills", href: "/jee-2027-speed-and-accuracy-drills-physics-maths" },
      { label: "JEE 2027 Test Anxiety & Score Stagnation", href: "/jee-2027-test-anxiety-and-score-stagnation" },
      { label: "JEE 2027 Winter Vacation Blueprint", href: "/jee-2027-winter-vacation-study-blueprint" },
      { label: "JEE 2027 Night Owl vs Early Bird Timetable", href: "/jee-2027-night-owl-vs-early-bird-study-timetable" },
      { label: "JEE 2027 Peer Pressure & Comparison Anxiety", href: "/jee-2027-peer-pressure-and-comparison-anxiety" },
      { label: "JEE Main January to April Score Surge", href: "/jee-main-january-to-april-score-surge" },
      { label: "JEE Last 30 Days Formula Revision", href: "/jee-last-30-days-formula-revision-blueprint" },
      { label: "JEE 2027 Self-Study vs PW vs Allen", href: "/jee-2027-self-study-vs-pw-vs-allen-for-droppers-11th" },
      { label: "JEE 2027 How to Score 99%ile in Session 1", href: "/jee-2027-how-to-score-99-percentile-in-session-1" },
      { label: "Low Percentile in JEE Main: What Next?", href: "/low-percentile-in-jee-main-what-next" },
      { label: "JEE Main Colleges for 70-80 Percentile", href: "/jee-main-colleges-for-70-to-80-percentile" },
      { label: "JEE Main Colleges for 80-90 Percentile", href: "/jee-main-colleges-for-80-to-90-percentile" },
      { label: "JEE Main Low Marks vs Percentile Table", href: "/jee-main-low-marks-vs-percentile-table" },
      { label: "Safe Score for NIT / IIT (JEE)", href: "/safe-score-for-nit-iit-jee" },
      { label: "NIT Trichy / Surathkal / Warangal Safe Percentile", href: "/nit-trichy-surathkal-warangal-safe-percentile" },
      { label: "Can I Get NIT with 85-90 Percentile?", href: "/can-i-get-nit-with-85-to-90-percentile" },
      { label: "IIIT Hyderabad UGEE & JEE Main Strategy", href: "/iiit-hyderabad-ugee-and-jee-main-strategy" },
      { label: "BITSAT vs JEE Advanced Dual Preparation", href: "/bitsat-vs-jee-advanced-dual-preparation" },
      { label: "3-Year and 4-Year IIT JEE Master Timeline", href: "/3-year-and-4-year-iit-jee-master-timeline" },
      { label: "JEE 2027 Allen Score vs Real Main Percentile", href: "/jee-2027-allen-score-vs-real-jee-main-percentile" },
      { label: "JEE 2027 Regular School vs Dummy School", href: "/jee-2027-regular-school-vs-dummy-school-decision" },
      { label: "JEE 2027 Dummy School Daily Routine", href: "/jee-2027-dummy-school-daily-routine-and-timetable" },
      { label: "IIT Bombay Toppers Study Routine", href: "/iit-bombay-toppers-study-routine" },
      { label: "IIT Delhi CS Rankers Strategy Guide", href: "/iit-delhi-cs-rankers-strategy-guide" },
      { label: "How IIT Rankers Solve Irodov & HC Verma", href: "/how-iit-rankers-solve-irodov-and-hc-verma" },
    ],
  },

  /* ── 2. JEE Subject-Wise Guides ── */
  {
    title: "JEE Subject-Wise Mastery",
    icon: <FlaskConical className="w-5 h-5" />,
    description:
      "Deep-dive guides for Physics, Chemistry, and Mathematics — formula vaults, mechanism maps, mnemonics, and problem-solving blueprints.",
    colorClass: "text-indigo-400",
    borderColor: "border-indigo-500/30",
    guides: [
      { label: "JEE Physics Mentor", href: "/jee-physics-mentor" },
      { label: "JEE Chemistry Mentor", href: "/jee-chemistry-mentor" },
      { label: "JEE Maths Mentor", href: "/jee-maths-mentor" },
      { label: "JEE Physics Formula Revision Tricks", href: "/jee-physics-formula-revision-tricks" },
      { label: "JEE Chemistry Mnemonics & Organic Tricks", href: "/jee-chemistry-mnemonics-and-organic-tricks" },
      { label: "JEE Maths Speed Tricks & Shortcuts", href: "/jee-maths-speed-tricks-and-shortcuts" },
      { label: "Calculus Shortcut Methods for JEE Main", href: "/calculus-shortcut-methods-for-jee-main" },
      { label: "Coordinate Geometry Problem Triage (JEE)", href: "/coordinate-geometry-problem-triage-jee" },
      { label: "JEE Mechanics Phobia & Problem-Solving Blueprint", href: "/jee-mechanics-phobia-and-problem-solving-blueprint" },
      { label: "Organic Chemistry Mechanisms for JEE Advanced", href: "/organic-chemistry-mechanisms-for-jee-advanced" },
      { label: "Organic Chemistry Reactions Roadmap (JEE & NEET)", href: "/organic-chemistry-reactions-roadmap-jee-neet" },
      { label: "JEE Inorganic Chemistry NCERT Retention Guide", href: "/jee-inorganic-chemistry-ncert-retention-guide" },
      { label: "JEE 2027 Physics Formula Sheet & Short Notes", href: "/jee-2027-physics-formula-sheet-and-short-notes" },
      { label: "JEE 2027 Maths Coordinate Geometry Formula Vault", href: "/jee-2027-maths-coordinate-geometry-formula-vault" },
      { label: "JEE 2027 Inorganic Chemistry NCERT Table Tracker", href: "/jee-2027-inorganic-chemistry-ncert-table-tracker" },
      { label: "JEE 2027 Organic Reaction Pathways & Reagents", href: "/jee-2027-organic-reaction-pathways-and-reagents" },
      { label: "JEE 2027 How to Solve Cengage Maths Effectively", href: "/jee-2027-how-to-solve-cengage-mathematics-effectively" },
      { label: "GOC & Hydrocarbons Retention for Class 12", href: "/goc-and-hydrocarbons-retention-for-class-12-organic" },
      { label: "Prerequisite Chapters for Class 12 JEE Maths", href: "/prerequisite-chapters-for-class-12-jee-maths" },
      { label: "Coaching Module vs Standard Reference Books (JEE)", href: "/coaching-module-vs-standard-reference-books-jee" },
    ],
  },

  /* ── 3. NEET Preparation & Strategy ── */
  {
    title: "NEET Preparation & Strategy",
    icon: <GraduationCap className="w-5 h-5" />,
    description:
      "Complete preparation guides, exam calendars, scoring roadmaps, and admission cutoff breakdowns for NEET-UG 2027–2028.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "Best NEET Mentorship Programs", href: "/best-neet-mentorship", badge: "Popular" },
      { label: "How to Score 680+ in NEET", href: "/how-to-score-680-plus-in-neet" },
      { label: "NEET 2027 Exam Dates", href: "/neet-2027-exam-dates" },
      { label: "NEET 2027 Application Form Guide", href: "/neet-2027-application-form-guide" },
      { label: "NEET Exam Pattern & Marking Scheme", href: "/neet-exam-pattern-and-marking-scheme" },
      { label: "NEET CBT vs Pen-Paper Guide", href: "/neet-cbt-vs-pen-paper-guide" },
      { label: "NEET 2027 CBT Preparation", href: "/neet-2027-cbt-preparation" },
      { label: "NEET Chapter-Wise Weightage Trends", href: "/neet-chapter-wise-weightage-trends" },
      { label: "NEET Last 5 Years Marks vs Rank Trends", href: "/neet-last-5-years-marks-vs-rank-trends" },
      { label: "NEET Negative Marking Rules", href: "/neet-negative-marking-rules" },
      { label: "NEET 2027 Aspirant Complete Preparation Guide", href: "/neet-2027-aspirant-complete-preparation-guide" },
      { label: "NEET 2027 Top 12 High-Yield Chapters for 600+", href: "/neet-2027-top-12-high-yield-chapters-for-600-plus" },
      { label: "NEET 2027 How to Score 680+ in First Attempt", href: "/neet-2027-how-to-score-680-plus-in-first-attempt" },
      { label: "NEET Study Plan With Mentor", href: "/neet-study-plan-with-mentor" },
      { label: "NEET Revision Plan", href: "/neet-revision-plan" },
      { label: "NEET Backlog Management", href: "/neet-backlog-management" },
      { label: "NEET Mock Test Analysis", href: "/neet-mock-test-analysis" },
      { label: "NEET Weak Topic Tracking", href: "/neet-weak-topic-tracking" },
      { label: "NEET Accountability Mentor", href: "/neet-accountability-mentor" },
      { label: "NEET Mentorship 2027", href: "/neet-mentorship-2027" },
      { label: "NEET Mentorship Fees", href: "/neet-mentorship-fees" },
      { label: "NEET 1-on-1 Mentorship", href: "/neet-1-on-1-mentorship" },
      { label: "Personalized NEET Mentorship", href: "/personalized-neet-mentorship" },
      { label: "NEET Crash Course vs 1-on-1 Mentorship", href: "/neet-crash-course-vs-1-on-1-mentorship" },
      { label: "NEET Repeaters Guide", href: "/neet-repeaters" },
      { label: "NEET Repeaters: Self-Study vs Coaching", href: "/neet-repeaters-self-study-vs-coaching-guide" },
      { label: "NEET Score Stuck at 400-500: How to Reach 650", href: "/neet-score-stuck-at-400-to-500-how-to-reach-650" },
      { label: "Class 11 Wasted — NEET 2027 Comeback Plan", href: "/class-11-wasted-neet-2027-comeback-plan" },
      { label: "NEET 2027 Negative Marking Reduction System", href: "/neet-2027-negative-marking-reduction-system" },
      { label: "NEET 2027 OMR Bubble Filling & Time Management", href: "/neet-2027-omr-bubble-filling-and-time-management" },
      { label: "NEET 2027 Mock Test Score vs Actual Marks", href: "/neet-2027-mock-test-score-vs-actual-neet-marks" },
      { label: "NEET 2027 Winter Revision & Backlog Sprint", href: "/neet-2027-winter-revision-and-backlog-sprint" },
      { label: "NEET 2027 Assertion-Reason & Statement Questions", href: "/neet-2027-assertion-reason-and-statement-questions" },
      { label: "NEET 2027 Daily NCERT Audio & Flashcard System", href: "/neet-2027-daily-ncert-audio-and-flashcard-system" },
      { label: "NEET Qualifying Marks vs Admission Cutoff", href: "/neet-qualifying-marks-vs-admission-cutoff" },
      { label: "NEET Low Marks Admission Options (300-500)", href: "/neet-low-marks-admission-options-300-to-500" },
      { label: "Safe Score for AIIMS / Government MBBS", href: "/safe-score-for-aiims-government-mbbs" },
      { label: "MAMC / VMMC Delhi NEET Cutoff & Score Guide", href: "/mamc-vmmc-delhi-neet-cutoff-and-score-guide" },
      { label: "NEET 2027 AIIMS Delhi vs MAMC vs VMMC Cutoff", href: "/neet-2027-aiims-delhi-vs-mamc-vs-vmmc-cutoff-guide" },
      { label: "Semi-Government & Private Medical College Cutoff Reality", href: "/semi-government-and-private-medical-college-cutoff-reality" },
      { label: "BDS / BAMS / BHMS vs MBBS Repeat Decision Guide", href: "/bds-bams-bhms-vs-mbbs-repeat-decision-guide" },
      { label: "NEET 2027 Parent Guide to Child's Mock Scores", href: "/neet-2027-parent-guide-to-childs-mock-scores" },
      { label: "Overcoming NEET Burnout & Medical Seat Anxiety", href: "/overcoming-neet-burnout-and-medical-seat-anxiety" },
    ],
  },

  /* ── 4. NEET Subject-Wise Guides ── */
  {
    title: "NEET Subject-Wise Mastery",
    icon: <Brain className="w-5 h-5" />,
    description:
      "Biology NCERT mastery, Physics numerical cures, and Chemistry formula vaults — everything for NEET subject dominance.",
    colorClass: "text-teal-400",
    borderColor: "border-teal-500/30",
    guides: [
      { label: "NEET Biology Mentor", href: "/neet-biology-mentor" },
      { label: "NEET Physics Mentor", href: "/neet-physics-mentor" },
      { label: "NEET Chemistry Mentor", href: "/neet-chemistry-mentor" },
      { label: "How to Score 360 in NEET Biology (NCERT)", href: "/how-to-score-360-in-neet-biology-ncert" },
      { label: "How to Read NCERT Biology Line by Line (2027)", href: "/how-to-read-ncert-biology-line-by-line-for-neet-2027" },
      { label: "NEET Biology NCERT Mnemonics & Diagrams", href: "/neet-biology-ncert-mnemonics-and-diagrams" },
      { label: "NEET Biology Diagram-Based Questions Guide", href: "/neet-biology-diagram-based-questions-guide" },
      { label: "Plant Physiology NEET NCERT Retention Guide", href: "/plant-physiology-neet-ncert-retention-guide" },
      { label: "Botany Morphology & Anatomy Retention Hacks", href: "/botany-morphology-and-anatomy-retention-hacks-neet" },
      { label: "Human Physiology NEET Mnemonics & Diagrams", href: "/human-physiology-neet-mnemonics-and-diagrams" },
      { label: "NEET Genetics & Biotechnology Mastery Guide", href: "/neet-genetics-and-biotechnology-mastery-guide" },
      { label: "NEET Physics Calculation Hacks", href: "/neet-physics-calculation-hacks" },
      { label: "NEET Physics Basic Mathematics & Vectors Mastery", href: "/neet-physics-basic-mathematics-and-vectors-mastery" },
      { label: "NEET Physics Modern Physics & Semiconductors", href: "/neet-physics-modern-physics-and-semiconductors" },
      { label: "NEET Chemistry Physical Shortcut Formulas", href: "/neet-chemistry-physical-shortcut-formulas" },
      { label: "NEET Physical Chemistry Formula Calculation Tricks", href: "/neet-physical-chemistry-formula-calculation-tricks" },
      { label: "NEET Physical Chemistry Speed Calculation Hacks", href: "/neet-physical-chemistry-speed-calculation-hacks" },
      { label: "NEET Inorganic Chemistry Exceptions Cheat Sheet", href: "/neet-inorganic-chemistry-exceptions-cheat-sheet" },
      { label: "NEET Organic Chemistry Named Reactions Summary", href: "/neet-organic-chemistry-named-reactions-summary" },
      { label: "NEET 2027 Human Physiology NCERT Deep Dive", href: "/neet-2027-human-physiology-ncert-deep-dive" },
      { label: "NEET 2027 Plant Physiology, Enzyme & Respiration Hacks", href: "/neet-2027-plant-physiology-enzyme-and-respiration-hacks" },
      { label: "NEET 2027 Inorganic Chemistry Block Chemistry Vault", href: "/neet-2027-inorganic-chemistry-block-chemistry-vault" },
      { label: "NEET 2027 Organic Chemistry Reaction Maps", href: "/neet-2027-organic-chemistry-reaction-maps" },
      { label: "NEET 2027 Chemistry Physical Chemistry Formula Vault", href: "/neet-2027-chemistry-physical-chemistry-formula-vault" },
      { label: "NEET 2027 Physics Formula Sheet & Derivations", href: "/neet-2027-physics-formula-sheet-and-derivations" },
      { label: "NEET 2027 Class 11 Physics Numerical Fear Cure", href: "/neet-2027-class-11-physics-numerical-fear-cure" },
      { label: "NEET 2027 How to Solve MTG Fingertips Line by Line", href: "/neet-2027-how-to-solve-mtg-fingertips-line-by-line" },
      { label: "How to Maintain NEET Error Notebook", href: "/how-to-maintain-neet-error-notebook-mistake-copy" },
      { label: "PCB Daily Study Timetable for Class 11 NEET", href: "/pcb-daily-study-timetable-for-class-11-neet" },
      { label: "Prerequisite Class 11 Chapters for Class 12 NEET", href: "/prerequisite-class-11-chapters-for-class-12-neet" },
    ],
  },

  /* ── 5. Foundation & Early Start (Class 8–10) ── */
  {
    title: "Foundation & Early Start (Class 8–10)",
    icon: <Compass className="w-5 h-5" />,
    description:
      "Starting early for JEE or NEET? Guides for Class 8, 9, and 10 students on building strong fundamentals and choosing the right path.",
    colorClass: "text-amber-400",
    borderColor: "border-amber-500/30",
    guides: [
      { label: "JEE 2028 Aspirant Starter Guide (Class 10 → 11)", href: "/jee-2028-aspirant-starter-guide-class-10-to-11" },
      { label: "NEET 2028 Aspirant Starter Guide (Class 10 → 11)", href: "/neet-2028-aspirant-starter-guide-class-10-to-11" },
      { label: "JEE 2028 Exam Dates Roadmap", href: "/jee-2028-exam-dates-roadmap" },
      { label: "NEET 2028 Exam Dates Roadmap", href: "/neet-2028-exam-dates-roadmap" },
      { label: "JEE 2028 First 30 Days of Class 11 Survival Guide", href: "/jee-2028-first-30-days-of-class-11-survival-guide" },
      { label: "NEET 2028 First 30 Days of Medical Prep Survival Guide", href: "/neet-2028-first-30-days-of-medical-prep-survival-guide" },
      { label: "JEE 2028 Summer Physics Starter", href: "/jee-2028-class-10-to-11-summer-physics-starter" },
      { label: "JEE 2028 Summer Chemistry Starter", href: "/jee-2028-class-10-to-11-summer-chemistry-starter" },
      { label: "JEE 2028 Summer Maths Starter", href: "/jee-2028-class-10-to-11-summer-maths-starter" },
      { label: "NEET 2028 Summer Biology Starter", href: "/neet-2028-class-10-to-11-summer-biology-starter" },
      { label: "NEET 2028 Summer Chemistry Starter", href: "/neet-2028-class-10-to-11-summer-chemistry-starter" },
      { label: "NEET 2028 Summer Physics Starter", href: "/neet-2028-class-10-to-11-summer-physics-starter" },
      { label: "JEE 2028 Early Olympiad & Foundation Roadmap", href: "/jee-2028-early-olympiad-and-foundation-roadmap" },
      { label: "NEET 2028 Early Pre-Medical Study Schedule (Class 10)", href: "/neet-2028-early-pre-medical-study-schedule-class-10" },
      { label: "JEE 2028 PCMB to PCM Stream Change Recovery", href: "/jee-2028-pcmb-to-pcm-stream-change-recovery" },
      { label: "NEET 2028 PCMB to PCB Stream Transition Guide", href: "/neet-2028-pcmb-to-pcb-stream-transition-guide" },
      { label: "JEE 2028 Dummy School Admissions & CBSE Verification", href: "/jee-2028-dummy-school-admissions-and-cbse-verification" },
      { label: "NEET 2028 Dummy School Practical File & Viva Guide", href: "/neet-2028-dummy-school-practical-file-and-viva-guide" },
      { label: "Early Start Advantage for IIT JEE 2028", href: "/early-start-advantage-for-iit-jee-2028" },
      { label: "Early Start Advantage for NEET 2028", href: "/early-start-advantage-for-neet-2028" },
      { label: "IIT JEE 2029 Aspirant Roadmap for Class 9", href: "/iit-jee-2029-aspirant-roadmap-for-class-9" },
      { label: "NEET 2029 Aspirant Roadmap for Class 9", href: "/neet-2029-aspirant-roadmap-for-class-9" },
      { label: "Is Starting JEE Prep in Class 9 Too Early?", href: "/is-starting-jee-prep-in-class-9-too-early" },
      { label: "Is Starting NEET Prep in Class 9 Too Early?", href: "/is-starting-neet-prep-in-class-9-too-early" },
      { label: "How to Study Class 9 Maths for Future JEE", href: "/how-to-study-class-9-maths-for-future-jee-success" },
      { label: "How to Study Class 9 Science for Future NEET", href: "/how-to-study-class-9-science-for-future-neet-success" },
      { label: "HC Verma Physics for Class 9 & 10 Guide", href: "/hc-verma-physics-for-class-9-and-10-guide" },
      { label: "Chemistry Periodic Table & Bonding for Class 10 → 11", href: "/chemistry-periodic-table-and-bonding-for-class-10-to-11" },
      { label: "Self-Study Foundation Plan for Class 8 & 9", href: "/self-study-foundation-plan-for-class-8-and-9" },
      { label: "Online 1-on-1 Mentorship for Class 8-9 Foundation", href: "/online-1-on-1-mentorship-for-class-8-9-foundation" },
      { label: "IOQM / Mathematics Olympiad Strategy (Class 8-9)", href: "/ioqm-mathematics-olympiad-strategy-for-class-8-9" },
      { label: "NSEJS Junior Science Olympiad Roadmap (Class 9)", href: "/nsejs-junior-science-olympiad-roadmap-for-class-9" },
      { label: "How IIT Rankers Studied in Classes 8, 9 & 10", href: "/how-iit-rankers-studied-in-classes-8-9-and-10" },
      { label: "How to Build Problem-Solving Mindset in Class 10", href: "/how-to-build-problem-solving-mindset-in-class-10" },
      { label: "Mental Math & Speed Calculation for Young Aspirants", href: "/mental-math-and-speed-calculation-for-young-aspirants" },
      { label: "Developing Study Discipline & Focus in Middle School", href: "/developing-study-discipline-and-focus-in-middle-school" },
      { label: "Critical Thinking & Deductive Reasoning for Students", href: "/critical-thinking-and-deductive-reasoning-for-students" },
      { label: "PCM vs PCB vs PCMB Confusion (Class 10 Guide)", href: "/pcm-vs-pcb-vs-pcmb-confusion-class-10-guide" },
      { label: "Why Class 10 Toppers Struggle in JEE & NEET", href: "/why-class-10-toppers-struggle-in-jee-and-neet" },
      { label: "Is Class 11 Really Hard? Truth for 10th Toppers", href: "/is-class-11-really-hard-truth-for-10th-toppers" },
      { label: "Class 10 → 11 JEE Transition Shock Recovery", href: "/class-10-to-11-jee-transition-shock-recovery" },
      { label: "Best Books to Buy Before Starting Class 11 (JEE)", href: "/best-books-to-buy-before-starting-class-11-jee" },
      { label: "Best Books to Buy Before Starting Class 11 (NEET)", href: "/best-books-to-buy-before-starting-class-11-neet" },
      { label: "How to Restart JEE Preparation in Class 11", href: "/how-to-restart-jee-preparation-in-class-11" },
      { label: "Class 10 Board Exam vs JEE 2028 Foundation Balance", href: "/class-10-board-exam-vs-jee-2028-foundation-balance" },
      { label: "Class 10 Board Exam vs NEET 2028 Foundation Balance", href: "/class-10-board-exam-vs-neet-2028-foundation-balance" },
      { label: "Class 10 Summer Break Bridge Course for JEE & NEET", href: "/class-10-summer-break-bridge-course-for-jee-neet" },
      { label: "Balancing Sports, Hobbies & Early JEE / NEET Prep", href: "/balancing-sports-hobbies-and-early-jee-neet-prep" },
      { label: "Basic Calculus & Algebra Preparation for JEE 2028", href: "/basic-calculus-and-algebra-preparation-for-jee-2028" },
    ],
  },

  /* ── 6. Parents & Family Guides ── */
  {
    title: "Parents & Family Guides",
    icon: <Users className="w-5 h-5" />,
    description:
      "Guidance for parents navigating coaching selection, mentorship investments, and supporting their child's JEE or NEET journey.",
    colorClass: "text-rose-400",
    borderColor: "border-rose-500/30",
    guides: [
      { label: "Is Online Mentorship Safe for Students? (Parent Checklist)", href: "/is-online-mentorship-safe-for-students-parents", badge: "Safety" },
      { label: "Parents' Guide to JEE & NEET", href: "/parents-guide-jee-neet" },
      { label: "Parents' Guide to JEE / NEET Counseling & Mentorship", href: "/parents-guide-to-jee-neet-counseling-and-mentorship" },
      { label: "Parents' Guide to Coaching Selection 2028", href: "/parents-guide-to-jee-neet-coaching-selection-2028" },
      { label: "Parents' Guide to Child's Early IIT / NEET Dream", href: "/parents-guide-to-childs-early-iit-neet-dream" },
      { label: "Parents Consultation Call (JEE & NEET)", href: "/parents-consultation-call-jee-neet" },
      { label: "Foundation Coaching Scams & Honest Review", href: "/foundation-coaching-scams-and-honest-review" },
      { label: "CBSE Board 75% Criteria Panic (JEE 2027)", href: "/cbse-board-75-percent-criteria-panic-jee-2027" },
      { label: "CBSE / ICSE / State Board Comparison for JEE & NEET", href: "/cbse-icse-state-board-comparison-for-jee-neet" },
      { label: "Offline Coaching vs Online Coaching with Mentor 2028", href: "/offline-coaching-vs-online-coaching-with-mentor-2028" },
      { label: "Phone Addiction & Screen Time Fix for JEE Aspirants", href: "/phone-addiction-and-screen-time-fix-for-jee-aspirants" },
    ],
  },

  /* ── 7. Coaching Comparisons & Alternatives ── */
  {
    title: "Coaching Comparisons & Alternatives",
    icon: <TrendingUp className="w-5 h-5" />,
    description:
      "Honest head-to-head comparisons: Mentskool vs Allen, PW, Aakash, and other mentorship platforms.",
    colorClass: "text-orange-400",
    borderColor: "border-orange-500/30",
    guides: [
      { label: "Do I Actually Need a JEE / NEET Mentor? (Honest Self-Check)", href: "/do-i-need-a-jee-neet-mentor", badge: "Decision" },
      { label: "Allen vs PW vs Mentskool", href: "/allen-vs-pw-vs-mentskool" },
      { label: "Allen vs Aakash vs PW Test Series (NEET)", href: "/allen-vs-aakash-vs-pw-test-series-for-neet" },
      { label: "Allen / FIITJEE / Resonance Test Series Comparison", href: "/allen-fiitjee-resonance-test-series-comparison" },
      { label: "Mentor vs Coaching for JEE & NEET", href: "/mentor-vs-coaching-for-jee-neet" },
      { label: "Self-Study vs Coaching (JEE & NEET)", href: "/self-study-vs-coaching-jee-neet" },
      { label: "Kota Coaching vs Online Mentorship", href: "/kota-coaching-vs-online-mentorship" },
      { label: "Dummy School vs Regular School (JEE & NEET)", href: "/dummy-school-vs-regular-school-jee-neet" },
      { label: "Should I Take Dummy School for JEE 2028?", href: "/should-i-take-dummy-school-for-jee-2028" },
      { label: "Should I Take Dummy School for NEET 2028?", href: "/should-i-take-dummy-school-for-neet-2028" },
      { label: "Partial Drop vs Full Drop (JEE & NEET)", href: "/partial-drop-vs-full-drop-jee-neet" },
      { label: "Low Mock Test Score (JEE & NEET)", href: "/low-mock-test-score-jee-neet" },
      { label: "Allen / FIITJEE Batch Demotion Recovery (JEE)", href: "/allen-fiitjee-batch-demotion-recovery-jee" },
      { label: "Aakash / Allen NEET Batch Stress & Recovery", href: "/aakash-allen-neet-batch-stress-and-recovery" },
      { label: "Leaving Kota for Home Study — JEE Plan", href: "/leaving-kota-for-home-study-jee-plan" },
      { label: "Leaving Allen / Aakash Hostel — NEET Self-Study Guide", href: "/leaving-allen-aakash-hostel-neet-self-study-guide" },
      { label: "Silly Mistakes Reduction (JEE & NEET)", href: "/silly-mistakes-reduction-jee-neet" },
      { label: "Managing School Attendance & JEE Preparation", href: "/managing-school-attendance-and-jee-preparation" },
      { label: "MentorPrep Alternative", href: "/compare/mentorprep-alternative" },
      { label: "MentorKhoj Alternative", href: "/compare/mentorkhoj-alternative" },
      { label: "PW Disha Alternative", href: "/compare/pw-disha-alternative" },
      { label: "JeetNeeti Alternative", href: "/compare/jeetneeti-alternative" },
      { label: "JEE Society Alternative", href: "/compare/jeesociety-alternative" },
      { label: "ToppersClubs Alternative", href: "/compare/toppersclubs-alternative" },
      { label: "eSaral Alternative", href: "/compare/esaral-alternative" },
      { label: "CampusPoint Alternative", href: "/compare/campuspoint-alternative" },
      { label: "MindPeak Alternative", href: "/compare/mindpeak-alternative" },
      { label: "Hello Mentor Alternative", href: "/compare/hello-mentor-alternative" },
      { label: "Mentors Eduserv Alternative", href: "/compare/mentors-eduserv-alternative" },
    ],
  },

  /* ── 8. Booking & Consultation Pages ── */
  {
    title: "Book a 1:1 Session",
    icon: <Calendar className="w-5 h-5" />,
    description:
      "Book free and paid 1-on-1 strategy calls, doubt sessions, mock test analyses, and backlog recovery sessions.",
    colorClass: "text-blue-400",
    borderColor: "border-blue-500/30",
    guides: [
      { label: "Free Mentorship Session", href: "/free-mentorship-session", badge: "Free" },
      { label: "Book 1:1 JEE Mentorship Session", href: "/book-1-on-1-jee-mentorship-session" },
      { label: "Book 1:1 NEET Mentorship Session", href: "/book-1-on-1-neet-mentorship-session" },
      { label: "Book Call with IITian for JEE", href: "/book-call-with-iitian-for-jee" },
      { label: "Book Call with AIIMS Doctor for NEET", href: "/book-call-with-aiims-doctor-for-neet" },
      { label: "Book JEE Backlog Recovery Session", href: "/book-jee-backlog-recovery-session" },
      { label: "Book NEET Backlog Recovery Session", href: "/book-neet-backlog-recovery-session" },
      { label: "Book JEE Mock Test Analysis Call", href: "/book-jee-mock-test-analysis-call" },
      { label: "Book NEET Mock Test Analysis Call", href: "/book-neet-mock-test-analysis-call" },
      { label: "JEE Advanced 1:1 Strategy Call", href: "/jee-advanced-1-on-1-strategy-call" },
      { label: "JEE One-on-One Counseling Call", href: "/jee-one-on-one-counseling-call" },
      { label: "NEET One-on-One Counseling Call", href: "/neet-one-on-one-counseling-call" },
      { label: "JEE Maths 1:1 Strategy Session", href: "/jee-maths-1-on-1-strategy-session" },
      { label: "NEET Physics 1:1 Doubt Call", href: "/neet-physics-1-on-1-doubt-call" },
      { label: "Online 1:1 Consultation for JEE Aspirants", href: "/online-1-on-1-consultation-jee-aspirants" },
      { label: "Online 1:1 Consultation for NEET Aspirants", href: "/online-1-on-1-consultation-neet-aspirants" },
      { label: "Class 11-12 Mentorship", href: "/class-11-12-mentorship" },
      { label: "Class 11 → 12 Transition Call (JEE & NEET)", href: "/class-11-to-12-transition-call-jee-neet" },
      { label: "Drop Year Strategy Call (JEE & NEET)", href: "/drop-year-strategy-call-jee-neet" },
      { label: "Urgent JEE Doubt & Strategy Session", href: "/urgent-jee-doubt-and-strategy-session" },
      { label: "Urgent NEET Doubt & Strategy Session", href: "/urgent-neet-doubt-and-strategy-session" },
      { label: "AIIMS Delhi Toppers Daily Study Timetable", href: "/aiims-delhi-toppers-daily-study-timetable" },
    ],
  },

  /* ── 9. Earn as a Mentor (IIT / AIIMS / NIT Students) ── */
  {
    title: "Earn as a Mentor",
    icon: <IndianRupee className="w-5 h-5" />,
    description:
      "Guides for IIT, NIT, AIIMS & MBBS students to earn ₹15k–45k/month mentoring aspirants on Mentskool.",
    colorClass: "text-emerald-300",
    borderColor: "border-emerald-400/30",
    guides: [
      { label: "Become a JEE Mentor — Earn Money", href: "/become-a-jee-mentor-earn-money", badge: "Popular" },
      { label: "Become a NEET Mentor — Earn Money", href: "/become-a-neet-mentor-earn-money" },
      { label: "Best Platform for MBBS Students to Teach NEET", href: "/best-platform-for-mbbs-students-to-teach-neet" },
      { label: "Best Platform to Become Online JEE Mentor", href: "/best-platform-to-become-online-jee-mentor" },
      { label: "How to Become a Verified NEET Mentor on Mentskool", href: "/how-to-become-a-verified-neet-mentor-on-mentskool" },
      { label: "How to Start JEE Mentoring in Engineering College", href: "/how-to-start-jee-mentoring-in-engineering-college" },
      { label: "How IITians Make Passive Income Mentoring", href: "/how-iitians-make-passive-income-mentoring" },
      { label: "JEE Topper — Earn Money Mentoring Aspirants", href: "/jee-topper-earn-money-mentoring-aspirants" },
      { label: "NEET Topper — Earn Money Guiding Students", href: "/neet-topper-earn-money-guiding-students" },
      { label: "NIT Topper — Earn Money Online Mentorship", href: "/nit-topper-earn-money-online-mentorship" },
      { label: "Earn Money as an IITian in College", href: "/earn-money-as-an-iitian-in-college" },
      { label: "Earn Money as an MBBS Student in India", href: "/earn-money-as-an-mbbs-student-in-india" },
      { label: "College Pocket Money Guide for JEE & NEET Rankers", href: "/college-pocket-money-guide-for-jee-neet-rankers" },
      { label: "Freshers 1st Year IIT / MBBS — Earn Pocket Money", href: "/freshers-1st-year-iit-mbbs-earn-pocket-money" },
      { label: "Part-Time Jobs for IIT Students Online", href: "/part-time-jobs-for-iit-students-online" },
      { label: "Part-Time Mentorship Job for NIT Students", href: "/part-time-mentorship-job-for-nit-students" },
      { label: "Weekend Online Jobs for IIT / NIT Students", href: "/weekend-online-jobs-for-iit-nit-students" },
      { label: "Work-from-Hostel Jobs for Engineering Students", href: "/work-from-hostel-jobs-for-engineering-students" },
      { label: "Hostel-Based JEE Mentoring Jobs for IITians", href: "/hostel-based-jee-mentoring-jobs-for-iitians" },
      { label: "Online Earning for MBBS Students India", href: "/online-earning-for-mbbs-students-india" },
      { label: "MBBS Internship Safe Side Income (Mentoring)", href: "/mbbs-internship-safe-side-income-mentoring" },
      { label: "Medical Student Side Income India (NEET Mentorship)", href: "/medical-student-side-income-india-neet-mentorship" },
      { label: "AIIMS Student Part-Time Income Online Mentoring", href: "/aiims-student-part-time-income-online-mentoring" },
      { label: "Online Tutoring vs Mentoring for College Students", href: "/online-tutoring-vs-mentoring-for-college-students" },
      { label: "BTech 1st Year Online Tutoring vs Mentoring", href: "/btech-1st-year-online-tutoring-vs-mentoring" },
      { label: "Teach & Mentor JEE / NEET Without Full-Time Coaching", href: "/teach-and-mentor-jee-neet-without-full-time-coaching" },
      { label: "Mentskool Mentor Eligibility & Verification", href: "/mentskool-mentor-eligibility-and-verification" },
      { label: "Mentskool Mentor Program Benefits & Payouts", href: "/mentskool-mentor-program-benefits-and-payouts" },
      { label: "JEE Mentorship Hourly Rates & Payouts India", href: "/jee-mentorship-hourly-rates-and-payouts-india" },
      { label: "NEET Mentor Earnings, Payouts & Seat Pricing", href: "/neet-mentor-earnings-payouts-and-seat-pricing" },
    ],
  },

  /* ── 10. Free Interactive Tools ── */
  {
    title: "Free Interactive Tools & Calculators",
    icon: <Calculator className="w-5 h-5" />,
    description:
      "Use our free exam calculators to estimate your percentile, rank, daily study hours, and rank improvement potential.",
    colorClass: "text-violet-400",
    borderColor: "border-violet-500/30",
    guides: [
      { label: "JEE & NEET Backlog Clearance Calculator", href: "/tools/jee-neet-backlog-clearance-calculator", badge: "New Tool" },
      { label: "JEE Main Marks vs Percentile Calculator", href: "/tools/jee-main-marks-vs-percentile-calculator", badge: "Tool" },
      { label: "NEET Marks vs Rank Calculator", href: "/tools/neet-marks-vs-rank-calculator", badge: "Tool" },
      { label: "JEE & NEET Rank Improvement Calculator", href: "/tools/jee-neet-rank-improvement-calculator", badge: "Tool" },
      { label: "JEE & NEET Daily Study Hour Calculator", href: "/tools/jee-neet-daily-study-hour-calculator", badge: "Tool" },
    ],
  },
  /* ── 10. IIT, NIT, IIIT & BITS Cutoffs & Quota Guides ── */
  {
    title: "IIT, NIT, IIIT & BITS Cutoffs & Quota Guides (2027)",
    icon: <GraduationCap className="w-5 h-5" />,
    description:
      "Verified multi-year JoSAA, CSAB & JAC Delhi closing ranks, branch-change rules, and EWS/OBC-NCL/PwD/Female quota cutoffs across top engineering institutes.",
    colorClass: "text-cyan-400",
    borderColor: "border-cyan-500/30",
    guides: [
      { label: "IIT Bombay CSE Cutoff (5-Year Trend)", href: "/iit-bombay-cse-jee-advanced-cutoff-last-5-years", badge: "Cutoff" },
      { label: "IIT Delhi Electrical Cutoff 2027", href: "/iit-delhi-electrical-cutoff-category-wise-2027", badge: "Cutoff" },
      { label: "IIT Madras Data Science Cutoff & Review", href: "/iit-madras-data-science-cutoff-and-placement-review", badge: "Cutoff" },
      { label: "IIT Kanpur Mech vs Electrical", href: "/iit-kanpur-mechanical-vs-electrical-which-to-choose", badge: "Cutoff" },
      { label: "IIT Kharagpur Dual Degree Cutoff & ROI", href: "/iit-kharagpur-5-year-dual-degree-cutoff-and-roi", badge: "Cutoff" },
      { label: "IIT Roorkee Civil vs Chemical", href: "/iit-roorkee-civil-vs-chemical-placement-comparison", badge: "Cutoff" },
      { label: "IIT Guwahati CSE Cutoff & Review", href: "/iit-guwahati-cse-cutoff-trend-and-campus-life", badge: "Cutoff" },
      { label: "IIT Hyderabad AI & ML Cutoff", href: "/iit-hyderabad-ai-ml-branch-cutoff-and-curriculum", badge: "Cutoff" },
      { label: "IIT BHU Mining & Metallurgy Guide", href: "/iit-bhu-mining-metallurgy-to-cse-branch-change-rules", badge: "Cutoff" },
      { label: "IIT Indore vs Ropar vs Patna", href: "/iit-indore-vs-iit-ropar-vs-iit-patna-comparison", badge: "Cutoff" },
      { label: "IIT Tirupati vs Palakkad vs Dharwad", href: "/iit-tirupati-vs-iit-palakkad-vs-iit-dharwad-review", badge: "Cutoff" },
      { label: "NIT Trichy CSE Cutoff (HS vs OS)", href: "/nit-trichy-cse-cutoff-home-state-vs-other-state", badge: "Cutoff" },
      { label: "NIT Warangal ECE Cutoff & Placements", href: "/nit-warangal-ece-cutoff-and-placement-statistics", badge: "Cutoff" },
      { label: "NIT Surathkal vs IIT Patna CSE", href: "/nit-surathkal-cse-vs-iit-patna-cse-which-is-better", badge: "Cutoff" },
      { label: "MNNIT Allahabad Cutoff & Review", href: "/nit-allahabad-mnnit-cutoff-and-hostel-review", badge: "Cutoff" },
      { label: "NIT Calicut Cutoff (Kerala Quota)", href: "/nit-calicut-cutoff-trend-kerala-state-quota", badge: "Cutoff" },
      { label: "MNIT Jaipur ECE Cutoff & Review", href: "/nit-jaipur-mnit-ece-cutoff-and-campus-review", badge: "Cutoff" },
      { label: "NIT Rourkela Metallurgy & Branch Change", href: "/nit-rourkela-metallurgy-to-cse-branch-change-policy", badge: "Cutoff" },
      { label: "VNIT Nagpur CSE & Cutoffs 2027", href: "/nit-nagpur-vnit-cutoff-for-cse-and-it-2027", badge: "Cutoff" },
      { label: "BITS Pilani CSE vs IIT Dhanbad CSE", href: "/bits-pilani-cse-vs-iit-dhanbad-cse-honest-comparison", badge: "Cutoff" },
      { label: "BITS Goa vs BITS Hyderabad", href: "/bits-goa-vs-bits-hyderabad-campus-and-placement-gap", badge: "Cutoff" },
      { label: "DTU vs NSUT vs IIIT Delhi (JAC)", href: "/dtu-nsut-iiit-delhi-cutoff-comparison-jac-delhi-2027", badge: "Cutoff" },
      { label: "DTU CSE vs NIT Trichy CSE", href: "/dtu-cse-vs-nit-trichy-cse-placement-and-cutoff", badge: "Cutoff" },
      { label: "IIIT Hyderabad CSE (JEE & UGEE)", href: "/iiit-hyderabad-cse-cutoff-ugee-and-jee-main-route", badge: "Cutoff" },
      { label: "IIIT Bangalore vs NIT Surathkal", href: "/iiit-bangalore-cutoff-and-placement-vs-nit-karnataka", badge: "Cutoff" },
      { label: "IIIT Allahabad Cutoff & Placements", href: "/iiit-allahabad-cutoff-trend-and-placement-data", badge: "Cutoff" },
      { label: "VIT Vellore vs NIT Agartala", href: "/vit-vellore-cse-vs-nit-agartala-cse-honest-review", badge: "Cutoff" },
      { label: "SRM CSE vs Manipal CSE", href: "/srm-cse-vs-manipal-cse-fee-placement-comparison", badge: "Cutoff" },
      { label: "Thapar University CSE Review", href: "/thapar-university-cse-cutoff-and-placement-review", badge: "Cutoff" },
      { label: "PEC Chandigarh Review", href: "/pec-chandigarh-cutoff-and-campus-life-review", badge: "Cutoff" },
      { label: "Jadavpur ETCE vs CSE", href: "/jadavpur-university-etce-vs-cse-cutoff-and-placement", badge: "Cutoff" },
      { label: "IIEST Shibpur Cutoff & Placements", href: "/iiest-shibpur-cutoff-for-cse-and-it-jee-main-2027", badge: "Cutoff" },
      { label: "COEP Pune Cutoff Guide", href: "/coep-pune-cutoff-mht-cet-and-jee-main-route", badge: "Cutoff" },
      { label: "RVCE Bangalore Cutoff Guide", href: "/rvce-bangalore-cse-cutoff-kcet-vs-comedk-2027", badge: "Cutoff" },
      { label: "MSRIT Bangalore Review", href: "/msrit-bangalore-cse-cutoff-and-placement-statistics", badge: "Cutoff" },
      { label: "PSG Tech Coimbatore Review", href: "/psg-tech-coimbatore-cutoff-and-placement-review", badge: "Cutoff" },
      { label: "Anna University CEG Guide", href: "/anna-university-ceg-cutoff-tnea-counseling-guide", badge: "Cutoff" },
      { label: "NSUT East vs Main Campus", href: "/nsut-east-campus-vs-nsut-main-campus-cutoff-gap", badge: "Cutoff" },
      { label: "IIIT Delhi vs DTU CSE", href: "/iiit-delhi-cse-vs-dtu-cse-placement-salary-comparison", badge: "Cutoff" },
      { label: "IIT Jammu vs Goa vs Bhilai", href: "/iit-jammu-vs-iit-goa-vs-iit-bhilai-latest-review", badge: "Cutoff" },
      { label: "JoSAA Round-Wise Cutoff Trends", href: "/josaa-round-wise-cutoff-trend-analysis-2024-to-2027", badge: "Cutoff" },
      { label: "JoSAA Spot & Special Rounds", href: "/josaa-spot-round-and-special-round-seat-availability", badge: "Cutoff" },
      { label: "CSAB NEUT Round Guide", href: "/csab-neut-special-round-explained-with-cutoffs", badge: "Cutoff" },
      { label: "IIT Branch Change Policy", href: "/iit-branch-change-policy-cgpa-cutoff-all-iits-2027", badge: "Cutoff" },
      { label: "NIT Branch Change Rules", href: "/nit-branch-change-rules-and-cgpa-required-2027", badge: "Cutoff" },
      { label: "Best IIT for Mechanical Engg", href: "/best-iit-for-mechanical-engineering-placement-wise", badge: "Cutoff" },
      { label: "Best NIT for Electrical Engg", href: "/best-nit-for-electrical-engineering-placements-2027", badge: "Cutoff" },
      { label: "Aerospace: IIT Bombay vs Madras", href: "/aerospace-engineering-at-iit-bombay-vs-iit-madras", badge: "Cutoff" },
      { label: "Mining: IIT Dhanbad vs IIT BHU", href: "/mining-engineering-iit-dhanbad-vs-iit-bhu-review", badge: "Cutoff" },
      { label: "Ceramic Engineering IIT BHU", href: "/ceramic-engineering-iit-bhu-placement-and-career-scope", badge: "Cutoff" },
      { label: "IIT Delhi Textile Placement Review", href: "/textile-engineering-iit-delhi-hidden-placement-data", badge: "Cutoff" },
      { label: "Biotech at IITs & NITs", href: "/biotechnology-at-iits-and-nits-career-and-cutoff-guide", badge: "Cutoff" },
      { label: "MnC Cutoff Across All IITs", href: "/mathematics-and-computing-iit-cutoff-all-campuses", badge: "Cutoff" },
      { label: "Engineering Physics at IITs", href: "/engineering-physics-at-iits-scope-and-higher-studies", badge: "Cutoff" },
      { label: "IIT Preparatory Course Guide", href: "/iit-preparatory-course-for-sc-st-candidates-details", badge: "Cutoff" },
      { label: "Female Supernumerary Seats in IITs", href: "/supernumerary-seats-for-female-candidates-in-iits", badge: "Cutoff" },
      { label: "EWS Cutoff Trend at IITs & NITs", href: "/ews-quota-cutoff-trend-iit-nit-2024-to-2027", badge: "Cutoff" },
      { label: "OBC-NCL Cutoff Top 10 NITs", href: "/obc-ncl-cutoff-closing-rank-top-10-nits-2027", badge: "Cutoff" },
      { label: "PwD Quota in IITs, NITs & IIITs", href: "/pwd-quota-seats-and-cutoff-at-iits-nits-iiits", badge: "Cutoff" },
      { label: "Home vs Other State NIT Cutoff Gap", href: "/home-state-vs-other-state-quota-nit-cutoff-gap-explained", badge: "Cutoff" },
    ],
  },

  /* ── 11. JEE Main & Advanced Subject Weightage & Shortcuts ── */
  {
    title: "JEE Main & Advanced Subject Weightage & Shortcuts",
    icon: <Calculator className="w-5 h-5" />,
    description:
      "3-year shift-by-shift chapter weightage, integration & matrices shortcuts, and high-accuracy Physics & Chemistry problem-solving guides.",
    colorClass: "text-blue-400",
    borderColor: "border-blue-500/30",
    guides: [
      { label: "JEE Main Maths Chapter Weightage", href: "/jee-main-maths-chapter-wise-weightage-2025-2026-2027", badge: "JEE Guide" },
      { label: "JEE Main Physics Chapter Weightage", href: "/jee-main-physics-chapter-wise-weightage-last-3-years", badge: "JEE Guide" },
      { label: "JEE Main Chemistry Chapter Weightage", href: "/jee-main-chemistry-chapter-wise-weightage-analysis", badge: "JEE Guide" },
      { label: "JEE Advanced Topic-Wise Analysis", href: "/jee-advanced-topic-wise-analysis-2020-to-2026", badge: "JEE Guide" },
      { label: "JEE Main Integration Shortcuts", href: "/jee-main-integration-problems-shortcut-methods", badge: "JEE Guide" },
      { label: "Probability & Statistics Traps", href: "/jee-main-probability-and-statistics-common-traps", badge: "JEE Guide" },
      { label: "Matrices & Determinants Shortcuts", href: "/jee-main-matrices-determinants-fastest-approach", badge: "JEE Guide" },
      { label: "JEE Advanced Thermodynamics Guide", href: "/jee-advanced-thermodynamics-problem-solving-guide", badge: "JEE Guide" },
      { label: "Gauss Law & Electrostatics JEE", href: "/jee-advanced-electrostatics-gauss-law-applications", badge: "JEE Guide" },
      { label: "JEE Advanced Optics Guide", href: "/jee-advanced-optics-common-mistakes-and-shortcuts", badge: "JEE Guide" },
      { label: "EMI Formula List JEE Main", href: "/jee-main-electromagnetic-induction-formula-list", badge: "JEE Guide" },
      { label: "Chemical Bonding Pattern Analysis", href: "/jee-main-chemical-bonding-mcq-pattern-analysis", badge: "JEE Guide" },
      { label: "Electrochemistry Numerical Shortcuts", href: "/jee-main-electrochemistry-numerical-shortcuts", badge: "JEE Guide" },
      { label: "Coordination Compounds Guide", href: "/jee-main-coordination-compounds-scoring-guide", badge: "JEE Guide" },
      { label: "Biomolecules & Polymers Guide", href: "/jee-main-biomolecules-polymers-chemistry-in-everyday-life", badge: "JEE Guide" },
      { label: "JEE Advanced Differential Equations Tricks", href: "/jee-advanced-differential-equations-trick-problems", badge: "JEE Guide" },
      { label: "Complex Numbers Geometry Approach", href: "/jee-advanced-complex-numbers-geometry-approach", badge: "JEE Guide" },
      { label: "Sequence & Series Telescoping Trick", href: "/jee-main-sequence-series-telescoping-trick", badge: "JEE Guide" },
      { label: "Conic Sections Ellipse & Hyperbola Shortcuts", href: "/jee-main-conic-sections-ellipse-hyperbola-shortcuts", badge: "JEE Guide" },
      { label: "3D Geometry 90-Second Shortcuts", href: "/jee-main-3d-geometry-direction-cosines-shortcuts", badge: "JEE Guide" },
      { label: "Vector Cross Product Applications", href: "/jee-main-vector-algebra-cross-product-applications", badge: "JEE Guide" },
      { label: "JEE Advanced Fluid Mechanics Guide", href: "/jee-advanced-fluid-mechanics-bernoulli-problems", badge: "JEE Guide" },
      { label: "JEE Advanced Rotational Dynamics", href: "/jee-advanced-rotational-dynamics-angular-momentum", badge: "JEE Guide" },
      { label: "Modern Physics Photoelectric Numericals", href: "/jee-main-modern-physics-photoelectric-effect-numericals", badge: "JEE Guide" },
      { label: "Semiconductor Devices Strategy", href: "/jee-main-semiconductor-devices-scoring-strategy", badge: "JEE Guide" },
    ],
  },

  /* ── 12. AIIMS, Top GMCs & Deemed Medical Cutoffs (NEET 2027) ── */
  {
    title: "AIIMS, Top GMCs & Medical Counseling Cutoffs (NEET 2027)",
    icon: <ShieldCheck className="w-5 h-5" />,
    description:
      "Category-wise NEET UG closing ranks & marks for AIIMS campuses, Delhi GMCs, state medical colleges, deemed universities, and MCC counseling rounds.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "AIIMS Delhi MBBS Cutoff (2024–2027)", href: "/aiims-delhi-mbbs-cutoff-category-wise-2024-to-2027", badge: "NEET Cutoff" },
      { label: "AIIMS Jodhpur Cutoff & Review", href: "/aiims-jodhpur-cutoff-and-campus-review-2027", badge: "NEET Cutoff" },
      { label: "AIIMS Bhopal Cutoff & Hostels", href: "/aiims-bhopal-cutoff-trend-and-hostel-facilities", badge: "NEET Cutoff" },
      { label: "AIIMS Rishikesh Cutoff & Review", href: "/aiims-rishikesh-cutoff-and-placement-review", badge: "NEET Cutoff" },
      { label: "AIIMS Patna Cutoff & Review", href: "/aiims-patna-cutoff-and-campus-life-review", badge: "NEET Cutoff" },
      { label: "AIIMS Raipur Cutoff & Review", href: "/aiims-raipur-cutoff-and-clinical-exposure-review", badge: "NEET Cutoff" },
      { label: "AIIMS Nagpur vs Mangalagiri", href: "/aiims-nagpur-vs-aiims-mangalagiri-comparison", badge: "NEET Cutoff" },
      { label: "AIIMS Kalyani vs Deoghar", href: "/aiims-kalyani-vs-aiims-deoghar-honest-review-2027", badge: "NEET Cutoff" },
      { label: "JIPMER Puducherry Cutoff & Life", href: "/jipmer-puducherry-cutoff-and-campus-life-guide", badge: "NEET Cutoff" },
      { label: "MAMC Delhi Cutoff & Review", href: "/maulana-azad-medical-college-mamc-cutoff-2027", badge: "NEET Cutoff" },
      { label: "LHMC Delhi Cutoff (Girls Only)", href: "/lady-hardinge-medical-college-cutoff-female-only", badge: "NEET Cutoff" },
      { label: "VMMC Safdarjung Cutoff & Review", href: "/vmmc-safdarjung-cutoff-and-hospital-exposure", badge: "NEET Cutoff" },
      { label: "UCMS & GTB Hospital Cutoff & Review", href: "/ucms-gtb-hospital-cutoff-and-review-2027", badge: "NEET Cutoff" },
      { label: "Grant Medical College (Sir JJ) Cutoff", href: "/grant-medical-college-mumbai-cutoff-and-review", badge: "NEET Cutoff" },
      { label: "Seth GS (KEM Hospital) Cutoff", href: "/seth-gs-medical-college-kem-hospital-cutoff-2027", badge: "NEET Cutoff" },
      { label: "BJ Medical College Ahmedabad Cutoff", href: "/bj-medical-college-ahmedabad-cutoff-and-review", badge: "NEET Cutoff" },
      { label: "Stanley Medical College Cutoff & Review", href: "/stanley-medical-college-chennai-cutoff-and-review", badge: "NEET Cutoff" },
      { label: "Madras Medical College Cutoff & Review", href: "/madras-medical-college-cutoff-and-campus-review", badge: "NEET Cutoff" },
      { label: "CMC Vellore Cutoff & Admission", href: "/christian-medical-college-vellore-cutoff-and-admission", badge: "NEET Cutoff" },
      { label: "KGMU Lucknow Cutoff & Review", href: "/king-georges-medical-university-lucknow-cutoff-2027", badge: "NEET Cutoff" },
      { label: "GMC Chandigarh (GMCH 32) Cutoff", href: "/government-medical-college-chandigarh-cutoff-2027", badge: "NEET Cutoff" },
      { label: "GMC Thiruvananthapuram Cutoff", href: "/government-medical-college-thiruvananthapuram-cutoff", badge: "NEET Cutoff" },
      { label: "Bangalore Medical College (BMCRI) Cutoff", href: "/bangalore-medical-college-cutoff-kcet-vs-neet-2027", badge: "NEET Cutoff" },
      { label: "Osmania Medical College Cutoff", href: "/osmania-medical-college-hyderabad-cutoff-review", badge: "NEET Cutoff" },
      { label: "GMC Kozhikode Cutoff & Review", href: "/government-medical-college-kozhikode-cutoff-review", badge: "NEET Cutoff" },
      { label: "SMS Medical College Jaipur", href: "/sms-medical-college-jaipur-cutoff-and-review", badge: "NEET Cutoff" },
      { label: "GMC Nagpur Review", href: "/government-medical-college-nagpur-cutoff-review", badge: "NEET Cutoff" },
      { label: "PMCH Patna Review", href: "/patna-medical-college-pmch-cutoff-and-campus-review", badge: "NEET Cutoff" },
      { label: "NEET AIQ Round 1 vs Round 2", href: "/neet-aiq-round-1-vs-round-2-cutoff-shift-analysis", badge: "NEET Cutoff" },
      { label: "NEET State Quota Cutoffs", href: "/neet-state-quota-cutoff-top-5-states-comparison", badge: "NEET Cutoff" },
      { label: "MCC Counseling Guide", href: "/mcc-neet-counseling-step-by-step-guide-2027", badge: "NEET Cutoff" },
      { label: "Stray & Mop-Up Round Guide", href: "/neet-counseling-stray-round-and-mop-up-round-guide", badge: "NEET Cutoff" },
      { label: "Deemed Medical University Fees", href: "/neet-deemed-university-fee-structure-comparison-2027", badge: "NEET Cutoff" },
      { label: "KMC Manipal Cutoff & Fees", href: "/manipal-kasturba-medical-college-cutoff-and-fee-2027", badge: "NEET Cutoff" },
      { label: "Amrita Medical College Review", href: "/amrita-medical-college-cutoff-and-fee-structure-2027", badge: "NEET Cutoff" },
      { label: "Saveetha Medical College Review", href: "/saveetha-medical-college-chennai-fee-and-review", badge: "NEET Cutoff" },
      { label: "SRMC Chennai Review", href: "/sri-ramachandra-medical-college-cutoff-review-2027", badge: "NEET Cutoff" },
      { label: "ESIC IP & AFMC Quotas", href: "/neet-ip-quota-seats-in-esic-and-afmc-explained", badge: "NEET Cutoff" },
      { label: "AFMC Pune Admission & Cutoff", href: "/afmc-pune-admission-process-and-cutoff-2027", badge: "NEET Cutoff" },
      { label: "IMS BHU Cutoff & Review", href: "/bhu-institute-of-medical-sciences-cutoff-2027", badge: "NEET Cutoff" },
      { label: "JNMC AMU Cutoff & Guide", href: "/amu-jawaharlal-nehru-medical-college-cutoff-2027", badge: "NEET Cutoff" },
      { label: "DU Medical Colleges Cutoff", href: "/du-allied-medical-colleges-cutoff-category-wise", badge: "NEET Cutoff" },
      { label: "Top 10 GMC Marks Benchmark", href: "/neet-marks-needed-for-top-10-government-medical-colleges", badge: "NEET Cutoff" },
      { label: "Minimum GMC Marks 2027", href: "/neet-marks-needed-for-any-government-mbbs-seat-2027", badge: "NEET Cutoff" },
      { label: "Home State GMC Marks Guide", href: "/neet-marks-needed-for-home-state-government-college", badge: "NEET Cutoff" },
      { label: "Affordable Private Medical Colleges", href: "/cheapest-private-medical-colleges-under-10-lakh-fee", badge: "NEET Cutoff" },
      { label: "High-Fee Deemed Universities", href: "/most-expensive-deemed-medical-universities-fee-comparison", badge: "NEET Cutoff" },
      { label: "Management Quota Seats Guide", href: "/neet-management-quota-seats-fee-and-process-explained", badge: "NEET Cutoff" },
      { label: "NRI Quota MBBS Guide", href: "/nri-quota-mbbs-seats-fee-structure-top-colleges", badge: "NEET Cutoff" },
      { label: "MBBS Abroad vs India Private", href: "/mbbs-abroad-vs-india-private-college-cost-comparison", badge: "NEET Cutoff" },
    ],
  },

  /* ── 13. MBBS Abroad, Bonds, Careers & NEET High-Yield Chapters ── */
  {
    title: "MBBS Abroad, Bonds, Careers & NEET High-Yield Chapters",
    icon: <FlaskConical className="w-5 h-5" />,
    description:
      "Honest MBBS abroad fee & FMGE pass-rate realities, state service bonds, BDS/BAMS career reviews, and chapter-by-chapter NEET Biology, Physics & Chemistry weightage.",
    colorClass: "text-amber-400",
    borderColor: "border-amber-500/30",
    guides: [
      { label: "MBBS in Russia Reality", href: "/mbbs-in-russia-fee-and-nmc-screening-test-reality", badge: "NEET Guide" },
      { label: "MBBS in Philippines Reality", href: "/mbbs-in-philippines-fee-and-clinical-rotation-quality", badge: "NEET Guide" },
      { label: "MBBS in Georgia Reality", href: "/mbbs-in-georgia-fee-and-nmc-approval-status-2027", badge: "NEET Guide" },
      { label: "MBBS in Kyrgyzstan Reality", href: "/mbbs-in-kyrgyzstan-fee-and-pass-rate-reality", badge: "NEET Guide" },
      { label: "MBBS in Bangladesh Reality", href: "/mbbs-in-bangladesh-fee-and-neet-cutoff-for-indian", badge: "NEET Guide" },
      { label: "FMGE Pass Rate by Country 2027", href: "/nmc-screening-test-fmge-pass-rate-by-country-2027", badge: "NEET Guide" },
      { label: "State-Wise MBBS Service Bonds", href: "/bond-service-requirement-after-mbbs-state-wise-rules", badge: "NEET Guide" },
      { label: "MBBS to MD/MS Career & Earnings", href: "/mbbs-to-md-ms-timeline-and-career-earnings-projection", badge: "NEET Guide" },
      { label: "BDS Salary & Career Scope", href: "/bds-salary-and-career-scope-is-dental-worth-it", badge: "NEET Guide" },
      { label: "BAMS Career & Salary Review", href: "/bams-career-and-salary-after-neet-honest-review", badge: "NEET Guide" },
      { label: "NEET Biology Weightage 2024–2026", href: "/neet-biology-chapter-wise-weightage-2024-2025-2026", badge: "NEET Guide" },
      { label: "NEET Physics Weightage 2024–2026", href: "/neet-physics-chapter-wise-weightage-last-3-years", badge: "NEET Guide" },
      { label: "NEET Chemistry Weightage 2027", href: "/neet-chemistry-chapter-wise-weightage-analysis-2027", badge: "NEET Guide" },
      { label: "NEET Human Physiology High-Yield", href: "/neet-human-physiology-most-important-topics-mark-wise", badge: "NEET Guide" },
      { label: "NEET Genetics & Evolution Strategy", href: "/neet-genetics-and-evolution-scoring-strategy", badge: "NEET Guide" },
      { label: "NEET Ecology Quick Revision", href: "/neet-ecology-and-environment-last-minute-revision", badge: "NEET Guide" },
      { label: "NEET Cell Biology & Division Diagrams", href: "/neet-cell-biology-and-cell-division-important-diagrams", badge: "NEET Guide" },
      { label: "Plant Anatomy & Morphology Guide", href: "/neet-plant-anatomy-and-morphology-diagram-based-questions", badge: "NEET Guide" },
      { label: "Animal Kingdom Mnemonics", href: "/neet-animal-kingdom-classification-mnemonics-tricks", badge: "NEET Guide" },
      { label: "NEET Biomolecules Quick Revision", href: "/neet-biomolecules-amino-acids-enzymes-quick-revision", badge: "NEET Guide" },
      { label: "NEET Human Reproduction Marks", href: "/neet-reproduction-in-organisms-human-reproduction-marks", badge: "NEET Guide" },
      { label: "NEET Reproductive Health Guide", href: "/neet-reproductive-health-contraception-art-important-facts", badge: "NEET Guide" },
      { label: "Molecular Basis Scoring Guide", href: "/neet-molecular-basis-of-inheritance-dna-rna-scoring", badge: "NEET Guide" },
      { label: "NEET Biotechnology & PCR Guide", href: "/neet-biotechnology-principles-and-applications-pcr-guide", badge: "NEET Guide" },
      { label: "Microbes in Human Welfare Guide", href: "/neet-microbes-in-human-welfare-easy-marks-chapter", badge: "NEET Guide" },
      { label: "NEET Biodiversity & Hotspots Data", href: "/neet-biodiversity-and-conservation-hotspots-data", badge: "NEET Guide" },
      { label: "Heart Diagram & Circulation NEET", href: "/neet-body-fluids-and-circulation-heart-diagram-questions", badge: "NEET Guide" },
      { label: "Nephron Diagram & Excretion NEET", href: "/neet-excretory-system-nephron-diagram-based-scoring", badge: "NEET Guide" },
      { label: "Neural Control & Brain Diagram NEET", href: "/neet-neural-control-and-coordination-brain-diagram", badge: "NEET Guide" },
      { label: "Locomotion & Sliding Filament NEET", href: "/neet-locomotion-and-movement-muscle-sliding-filament", badge: "NEET Guide" },
      { label: "Chemical Coordination Hormone Chart", href: "/neet-chemical-coordination-hormones-tabular-summary", badge: "NEET Guide" },
      { label: "Digestion Enzyme & pH Chart", href: "/neet-digestion-and-absorption-enzyme-chart-and-ph", badge: "NEET Guide" },
      { label: "Spirometry & Breathing Data NEET", href: "/neet-breathing-and-exchange-of-gases-spirometry-data", badge: "NEET Guide" },
      { label: "Transport in Plants Syllabus Guide", href: "/neet-transport-in-plants-ascent-of-sap-mechanisms", badge: "NEET Guide" },
      { label: "Mineral Nutrition Syllabus Guide", href: "/neet-mineral-nutrition-essential-elements-deficiency", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE Subject & Mindset Editorial Guides",
    icon: <Target className="w-5 h-5" />,
    description: "50 comprehensive upGrad-style JEE Main & Advanced guides with tables, formulas, and IITian mentorship.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "Error Analysis & Significant Figures", href: "/jee-main-error-analysis-and-significant-figures", badge: "JEE Guide" },
      { label: "s-Block Elements Syllabus & Chart", href: "/jee-main-s-block-elements-quick-revision-chart", badge: "JEE Guide" },
      { label: "p-Block Class 11 vs 12 Weightage", href: "/jee-main-p-block-elements-class-11-vs-class-12-weightage", badge: "JEE Guide" },
      { label: "d & f-Block Elements Mnemonics", href: "/jee-main-d-block-and-f-block-elements-mnemonics", badge: "JEE Guide" },
      { label: "Salt Analysis Shortcut Flowchart", href: "/jee-main-salt-analysis-qualitative-analysis-shortcuts", badge: "JEE Guide" },
      { label: "Mole Concept & Stoichiometry Mistakes", href: "/jee-main-mole-concept-and-stoichiometry-mistakes", badge: "JEE Guide" },
      { label: "Atomic Structure Bohr Shortcuts", href: "/jee-main-atomic-structure-bohr-model-shortcut-formulas", badge: "JEE Guide" },
      { label: "Chemical Kinetics Problem Types", href: "/jee-main-chemical-kinetics-rate-law-problem-types", badge: "JEE Guide" },
      { label: "Surface Chemistry Syllabus & Facts", href: "/jee-main-surface-chemistry-adsorption-quick-facts", badge: "JEE Guide" },
      { label: "Advanced Inorganic Reaction Logic", href: "/jee-advanced-inorganic-chemistry-reaction-mechanism-approach", badge: "JEE Guide" },
      { label: "Trigonometry & ITF Formula Sheet", href: "/jee-main-trigonometry-inverse-trig-formula-sheet", badge: "JEE Guide" },
      { label: "Binomial Theorem Extraction Tricks", href: "/jee-main-binomial-theorem-coefficient-extraction-tricks", badge: "JEE Guide" },
      { label: "P&C Overcounting Error Guide", href: "/jee-main-permutation-combination-common-overcounting-errors", badge: "JEE Guide" },
      { label: "Sets, Relations & Reasoning Guide", href: "/jee-main-mathematical-reasoning-and-sets-free-marks", badge: "JEE Guide" },
      { label: "Functions Domain & Range Tricks", href: "/jee-main-relations-and-functions-domain-range-tricks", badge: "JEE Guide" },
      { label: "LCD Conceptual Checklist", href: "/jee-main-limits-continuity-differentiability-checklist", badge: "JEE Guide" },
      { label: "AOD Maxima-Minima Shortcuts", href: "/jee-main-application-of-derivatives-maxima-minima-shortcut", badge: "JEE Guide" },
      { label: "Definite Integration Properties", href: "/jee-main-definite-integration-properties-shortcut-list", badge: "JEE Guide" },
      { label: "Area Under Curves Visual Guide", href: "/jee-main-area-under-curves-common-graph-shapes", badge: "JEE Guide" },
      { label: "JEE Advanced Integer Strategy", href: "/jee-advanced-integer-type-questions-strategy-math", badge: "JEE Guide" },
      { label: "Match-the-Column Elimination", href: "/jee-advanced-match-the-column-elimination-technique", badge: "JEE Guide" },
      { label: "JEE Advanced Paragraph Strategy", href: "/jee-advanced-paragraph-based-questions-reading-strategy", badge: "JEE Guide" },
      { label: "Morning vs Afternoon Shift Analysis", href: "/jee-main-shift-analysis-morning-vs-afternoon-difficulty", badge: "JEE Guide" },
      { label: "NTA Abhyas vs JEE Main PYQs", href: "/jee-main-nta-abhyas-app-vs-previous-year-papers", badge: "JEE Guide" },
      { label: "JEE Main Answer Key Challenge Guide", href: "/jee-main-answer-key-challenge-process-and-fee-refund", badge: "JEE Guide" },
      { label: "Recover From Failed JEE January", href: "/how-to-recover-from-failed-jee-main-january-attempt", badge: "JEE Guide" },
      { label: "JEE April 45-Day Rescue Plan", href: "/jee-main-april-last-45-days-intensive-rescue-plan", badge: "JEE Guide" },
      { label: "Sustainable 14-Hour JEE Routine", href: "/how-to-study-14-hours-a-day-without-burnout", badge: "JEE Guide" },
      { label: "Dealing With Coaching Comparison", href: "/dealing-with-comparison-with-coaching-toppers", badge: "JEE Guide" },
      { label: "Career Options If JEE Doesn't Work", href: "/what-if-i-dont-clear-jee-career-options-after-failure", badge: "JEE Guide" },
      { label: "Convincing Parents for JEE Drop Year", href: "/how-to-convince-parents-for-jee-drop-year", badge: "JEE Guide" },
      { label: "Starting JEE Prep in Class 12", href: "/is-it-too-late-to-start-jee-preparation-in-class-12", badge: "JEE Guide" },
      { label: "30-Day Full JEE Revision Plan", href: "/how-to-revise-entire-jee-syllabus-in-30-days", badge: "JEE Guide" },
      { label: "15-Day Final JEE Crunch Plan", href: "/how-to-revise-entire-jee-syllabus-in-15-days", badge: "JEE Guide" },
      { label: "JEE Dropper Mental Health Guide", href: "/jee-dropper-depression-and-mental-health-guide", badge: "JEE Guide" },
      { label: "Handling Relatives & Society Pressure", href: "/handling-relatives-and-society-pressure-during-jee", badge: "JEE Guide" },
      { label: "Motivation After Failed Mocks", href: "/how-to-stay-motivated-after-multiple-failed-mocks", badge: "JEE Guide" },
      { label: "JEE Main Exam-Day Mistakes", href: "/jee-main-exam-day-mistakes-to-avoid", badge: "JEE Guide" },
      { label: "JEE Time Management 30 Qs/Hr Drill", href: "/jee-main-time-management-30-questions-per-hour-drill", badge: "JEE Guide" },
      { label: "JEE Advanced Paper 1 vs 2 Timing", href: "/jee-advanced-time-management-paper-1-vs-paper-2", badge: "JEE Guide" },
      { label: "Building JEE Exam Temperament", href: "/how-to-build-exam-temperament-for-jee", badge: "JEE Guide" },
      { label: "Distraction-Free Home Study Setup", href: "/distraction-free-study-environment-setup-at-home", badge: "JEE Guide" },
      { label: "Pomodoro Adapted for JEE", href: "/how-to-use-pomodoro-technique-for-jee-preparation", badge: "JEE Guide" },
      { label: "Effective JEE Short Notes Guide", href: "/how-to-make-effective-short-notes-for-jee-revision", badge: "JEE Guide" },
      { label: "JEE Formula Sheet Daily Guide", href: "/jee-formula-sheet-how-to-create-and-revise-daily", badge: "JEE Guide" },
      { label: "Step-by-Step JEE Mock Analysis", href: "/how-to-analyze-jee-mock-test-properly-step-by-step", badge: "JEE Guide" },
      { label: "JEE Error Log System Guide", href: "/error-log-template-for-jee-preparation-download", badge: "JEE Guide" },
      { label: "Productive JEE Study Breaks", href: "/study-break-activities-that-actually-refresh-your-brain", badge: "JEE Guide" },
      { label: "Syllabus Completion Anxiety", href: "/how-to-deal-with-jee-syllabus-completion-anxiety", badge: "JEE Guide" },
      { label: "Managing Social Media & FOMO", href: "/managing-social-media-fomo-during-jee-preparation", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET Subject & Strategy Editorial Guides",
    icon: <BookOpen className="w-5 h-5" />,
    description: "50 comprehensive upGrad-style NEET UG guides covering Biology, Physics, Chemistry, and 650+ ranker plans.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "C3 vs C4 vs CAM Pathways", href: "/neet-photosynthesis-c3-c4-cam-comparison-chart", badge: "NEET Guide" },
      { label: "Respiration in Plants Chart", href: "/neet-respiration-in-plants-glycolysis-krebs-etc-chart", badge: "NEET Guide" },
      { label: "Phytohormones Cheat Sheet", href: "/neet-plant-growth-and-development-phytohormones", badge: "NEET Guide" },
      { label: "NEET Ray Optics Shortcuts", href: "/neet-physics-ray-optics-mirror-lens-formula-shortcuts", badge: "NEET Guide" },
      { label: "Current Electricity Circuit Tricks", href: "/neet-physics-current-electricity-circuit-solving-tricks", badge: "NEET Guide" },
      { label: "Magnetism and Matter Guide", href: "/neet-physics-magnetism-and-matter-scoring-guide", badge: "NEET Guide" },
      { label: "Wave Optics YDSE & Diffraction", href: "/neet-physics-wave-optics-interference-diffraction", badge: "NEET Guide" },
      { label: "Dual Nature & Photoelectric", href: "/neet-physics-dual-nature-of-matter-photoelectric-numericals", badge: "NEET Guide" },
      { label: "Nuclei & Radioactivity Sheet", href: "/neet-physics-nuclei-radioactive-decay-formula-sheet", badge: "NEET Guide" },
      { label: "Fluid Mechanics Numericals", href: "/neet-physics-mechanical-properties-of-fluids-numericals", badge: "NEET Guide" },
      { label: "NEET Physics Thermodynamics", href: "/neet-physics-thermodynamics-first-law-problems", badge: "NEET Guide" },
      { label: "Coordination Compounds Isomerism", href: "/neet-chemistry-coordination-compounds-isomerism-types", badge: "NEET Guide" },
      { label: "NEET Biomolecules Guide", href: "/neet-chemistry-biomolecules-carbohydrates-proteins-nucleic-acids", badge: "NEET Guide" },
      { label: "Environmental Chemistry Notes", href: "/neet-chemistry-environmental-chemistry-ozone-smog-facts", badge: "NEET Guide" },
      { label: "Solid State Crystal Formulas", href: "/neet-chemistry-solid-state-crystal-structure-formulas", badge: "NEET Guide" },
      { label: "NEET Solutions & Colligative", href: "/neet-chemistry-solutions-raoults-law-colligative-properties", badge: "NEET Guide" },
      { label: "Electrochemistry Nernst Guide", href: "/neet-chemistry-electrochemistry-nernst-equation-problems", badge: "NEET Guide" },
      { label: "NEET Chemical Kinetics", href: "/neet-chemistry-chemical-kinetics-first-order-problems", badge: "NEET Guide" },
      { label: "Class 12 p-Block Reactions", href: "/neet-chemistry-p-block-elements-class-12-important-reactions", badge: "NEET Guide" },
      { label: "d and f-Block Properties", href: "/neet-chemistry-d-block-elements-transition-metals-properties", badge: "NEET Guide" },
      { label: "Alcohols Phenols Ethers Chart", href: "/neet-chemistry-alcohols-phenols-ethers-reaction-chart", badge: "NEET Guide" },
      { label: "Aldehydes Ketones Reactions", href: "/neet-chemistry-aldehydes-ketones-carboxylic-acids-reactions", badge: "NEET Guide" },
      { label: "NEET Amines Name Reactions", href: "/neet-chemistry-amines-important-name-reactions-list", badge: "NEET Guide" },
      { label: "Polymers & Everyday Life Status", href: "/neet-chemistry-polymers-and-chemistry-in-everyday-life", badge: "NEET Guide" },
      { label: "NEET Assertion-Reason Technique", href: "/neet-assertion-reason-questions-solving-technique", badge: "NEET Guide" },
      { label: "NEET 700+ 12-Month Plan", href: "/neet-700-marks-strategy-from-scratch-12-months-plan", badge: "NEET Guide" },
      { label: "NEET 650+ 6-Month Dropper Plan", href: "/neet-650-marks-strategy-6-month-plan-for-dropper", badge: "NEET Guide" },
      { label: "NEET 600+ 3-Month Plan", href: "/neet-600-marks-strategy-3-months-intensive-plan", badge: "NEET Guide" },
      { label: "NEET 550+ 2-Month Plan", href: "/neet-550-marks-strategy-2-months-before-exam", badge: "NEET Guide" },
      { label: "Recover From Failed NEET", href: "/how-to-recover-from-failed-neet-first-attempt", badge: "NEET Guide" },
      { label: "NEET Dropper Timetable", href: "/neet-dropper-daily-timetable-7am-to-10pm-realistic", badge: "NEET Guide" },
      { label: "June to May Dropper Plan", href: "/neet-dropper-monthly-milestone-plan-june-to-may", badge: "NEET Guide" },
      { label: "Coaching vs Self-Study NEET", href: "/neet-dropper-coaching-vs-self-study-honest-comparison", badge: "NEET Guide" },
      { label: "Dropper Mental Health Guide", href: "/neet-dropper-dealing-with-depression-and-anxiety", badge: "NEET Guide" },
      { label: "NEET Partial Drop (BDS/BAMS)", href: "/neet-2nd-attempt-after-joining-bds-bams-is-it-possible", badge: "NEET Guide" },
      { label: "Handling Parents' Pressure", href: "/handling-parents-expectation-pressure-during-neet", badge: "NEET Guide" },
      { label: "Exam-Day Panic Prevention", href: "/neet-exam-day-panic-attack-prevention-and-coping", badge: "NEET Guide" },
      { label: "Last 15 Days Revision Plan", href: "/neet-last-15-days-revision-checklist-and-timetable", badge: "NEET Guide" },
      { label: "Last 7 Days Revise vs Skip", href: "/neet-last-7-days-what-to-revise-and-what-to-skip", badge: "NEET Guide" },
      { label: "NEET Exam-Day Checklist", href: "/neet-exam-day-checklist-what-to-carry-and-rules", badge: "NEET Guide" },
      { label: "NEET OMR Filling Tips", href: "/neet-omr-sheet-filling-tips-and-common-mistakes", badge: "NEET Guide" },
      { label: "NEET 180-Minute Time Plan", href: "/neet-time-management-180-questions-in-200-minutes", badge: "NEET Guide" },
      { label: "NEET Subject Attempt Order", href: "/neet-which-subject-to-attempt-first-in-exam", badge: "NEET Guide" },
      { label: "NEET Biology Attempt vs Skip", href: "/neet-biology-should-i-attempt-all-questions-or-skip", badge: "NEET Guide" },
      { label: "NEET Physics Attempt Strategy", href: "/neet-physics-attempt-strategy-skip-or-guess", badge: "NEET Guide" },
      { label: "NCERT Line-by-Line Habit", href: "/how-to-build-ncert-line-by-line-reading-habit-neet", badge: "NEET Guide" },
      { label: "How Many NCERT Reads for NEET", href: "/how-many-times-to-read-ncert-for-neet-biology", badge: "NEET Guide" },
      { label: "NCERT Exemplar for NEET Review", href: "/ncert-exemplar-for-neet-is-it-necessary-review", badge: "NEET Guide" },
      { label: "NEET Mock Test Frequency", href: "/neet-mock-test-frequency-how-many-per-week", badge: "NEET Guide" },
      { label: "Mock Score Plateau Fix", href: "/neet-mock-test-score-not-improving-troubleshooting", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE Lifestyle, Habits & Free Resources",
    icon: <Target className="w-5 h-5" />,
    description: "20 comprehensive upGrad-style JEE guides covering 95–99.9 percentile jumps, hostel vs home, health, and free resources.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "Handle Breakup During JEE Prep", href: "/how-to-handle-breakup-during-jee-preparation", badge: "JEE Guide" },
      { label: "Sunday Revision Strategy for JEE", href: "/sunday-revision-strategy-for-jee-weekly-consolidation", badge: "JEE Guide" },
      { label: "Bounce Back From 60 to 95+ Percentile", href: "/how-to-bounce-back-from-200-to-250-percentile-in-jee", badge: "JEE Guide" },
      { label: "95 to 99 Percentile Plateau Fix", href: "/how-to-go-from-95-to-99-percentile-in-jee-main", badge: "JEE Guide" },
      { label: "99.9 Percentile Topper Habits", href: "/how-to-crack-99-9-percentile-in-jee-main-topper-habits", badge: "JEE Guide" },
      { label: "JEE Plan With Working Parents", href: "/study-plan-for-working-parents-child-preparing-for-jee", badge: "JEE Guide" },
      { label: "Hostel vs Home Prep for JEE", href: "/hostel-life-vs-home-preparation-for-jee-which-is-better", badge: "JEE Guide" },
      { label: "Night Owl vs Early Bird JEE Schedule", href: "/night-owl-vs-early-bird-study-schedule-for-jee", badge: "JEE Guide" },
      { label: "ADHD-Friendly JEE Study Guide", href: "/how-to-study-with-adhd-for-jee-preparation", badge: "JEE Guide" },
      { label: "Restart After Long Study Break", href: "/how-to-recover-from-long-study-break-during-jee", badge: "JEE Guide" },
      { label: "JEE Diet & Nutrition Guide", href: "/jee-preparation-diet-and-nutrition-for-peak-focus", badge: "JEE Guide" },
      { label: "Exercise & Fitness During JEE", href: "/exercise-and-physical-fitness-during-jee-preparation", badge: "JEE Guide" },
      { label: "Optimal JEE Sleep Schedule", href: "/sleep-schedule-for-jee-aspirants-how-much-is-enough", badge: "JEE Guide" },
      { label: "Breathing & Meditation for JEE Stress", href: "/meditation-and-breathing-exercises-for-exam-stress", badge: "JEE Guide" },
      { label: "Survive Toxic Coaching Culture", href: "/how-to-deal-with-toxic-coaching-environment", badge: "JEE Guide" },
      { label: "Kota Loneliness & Coping Guide", href: "/kota-student-loneliness-and-coping-strategies", badge: "JEE Guide" },
      { label: "Leave Coaching vs Self-Study", href: "/when-to-leave-coaching-and-switch-to-self-study", badge: "JEE Guide" },
      { label: "Using YouTube Effectively for JEE", href: "/how-to-use-youtube-lectures-effectively-for-jee", badge: "JEE Guide" },
      { label: "Best Free JEE Resources 2027", href: "/best-free-resources-for-jee-preparation-2027", badge: "JEE Guide" },
      { label: "Resonance vs Allen for JEE", href: "/how-to-choose-between-resonance-and-allen-for-jee", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET Lifestyle, Flashcards & Topper Habits",
    icon: <BookOpen className="w-5 h-5" />,
    description: "20 comprehensive upGrad-style NEET guides covering negative marking, Anki/mind maps, rural/Hindi prep, and topper routines.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "NEET Negative Marking Analysis", href: "/neet-negative-marking-impact-analysis-how-many-wrong", badge: "NEET Guide" },
      { label: "NEET Controversial & Bonus Questions", href: "/neet-dealing-with-controversial-questions-and-bonus", badge: "NEET Guide" },
      { label: "NEET Answer Key Challenge 2027", href: "/neet-answer-key-challenge-process-and-fee-2027", badge: "NEET Guide" },
      { label: "Phone Addiction & Screen Time NEET", href: "/managing-screen-time-phone-addiction-neet-preparation", badge: "NEET Guide" },
      { label: "Healthy Study Breaks for NEET", href: "/study-break-activities-for-neet-aspirants", badge: "NEET Guide" },
      { label: "NEET Diet Plan for Memory", href: "/neet-aspirant-diet-plan-for-concentration-and-memory", badge: "NEET Guide" },
      { label: "NEET Sleep: 7 vs 8 Hours", href: "/neet-aspirant-sleep-schedule-7-hours-vs-8-hours", badge: "NEET Guide" },
      { label: "NEET Stress-Relief Exercise", href: "/neet-aspirant-exercise-routine-for-stress-reduction", badge: "NEET Guide" },
      { label: "NEET With Health Challenges", href: "/neet-preparation-with-chronic-illness-or-disability", badge: "NEET Guide" },
      { label: "Rural Area NEET Prep Guide", href: "/neet-preparation-in-rural-area-limited-resources-guide", badge: "NEET Guide" },
      { label: "Hindi Medium & State Board NEET", href: "/neet-preparation-in-hindi-medium-state-board-background", badge: "NEET Guide" },
      { label: "NEET + CUET Parallel Plan", href: "/neet-preparation-alongside-cuet-bsc-entrance-exams", badge: "NEET Guide" },
      { label: "NEET + AIIMS Nursing/Paramedical", href: "/neet-preparation-alongside-aiims-nursing-paramedical", badge: "NEET Guide" },
      { label: "NEET Topper Daily Routine", href: "/neet-topper-daily-routine-and-habits-analysis", badge: "NEET Guide" },
      { label: "NEET Topper Mistakes & Fixes", href: "/neet-topper-mistakes-they-made-and-how-they-recovered", badge: "NEET Guide" },
      { label: "NEET Biology Flashcards Guide", href: "/how-to-create-effective-flashcards-for-neet-biology", badge: "NEET Guide" },
      { label: "Anki Setup for NEET Biology", href: "/anki-flashcards-for-neet-biology-ready-to-use-guide", badge: "NEET Guide" },
      { label: "Mind Maps for NEET Biology", href: "/mind-maps-for-neet-biology-chapters-how-to-create", badge: "NEET Guide" },
      { label: "NEET Revision Notebook Format", href: "/neet-revision-notebook-what-to-write-and-format", badge: "NEET Guide" },
      { label: "NEET Study Group: Helpful or Harmful?", href: "/study-group-for-neet-is-group-study-effective", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE Coaching Batches & JoSAA Counseling",
    icon: <Target className="w-5 h-5" />,
    description: "10 upGrad-style JEE guides comparing coaching institutes/batches and walking through JoSAA 2027 choice filling, Freeze/Float/Slide, documents, and refunds.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "Vibrant vs Bansal Kota Comparison", href: "/vibrant-academy-vs-bansal-classes-kota-comparison", badge: "JEE Guide" },
      { label: "Narayana vs Sri Chaitanya JEE", href: "/narayana-vs-chaitanya-for-jee-south-india", badge: "JEE Guide" },
      { label: "FIITJEE Integrated Program Review", href: "/fiitjee-integrated-school-program-honest-review", badge: "JEE Guide" },
      { label: "Allen Leader vs Enthusiast Batch", href: "/allen-leader-batch-vs-enthusiast-batch-difference", badge: "JEE Guide" },
      { label: "Missed JEE Advanced Registration?", href: "/what-happens-if-jee-advanced-registration-is-missed", badge: "JEE Guide" },
      { label: "JoSAA Counseling Guide 2027", href: "/josaa-counseling-complete-guide-2027-step-by-step", badge: "JEE Guide" },
      { label: "JoSAA Choice Filling Strategy", href: "/josaa-choice-filling-strategy-and-common-mistakes", badge: "JEE Guide" },
      { label: "JoSAA Freeze vs Float vs Slide", href: "/josaa-seat-allotment-freeze-float-slide-explained", badge: "JEE Guide" },
      { label: "JoSAA Document Checklist 2027", href: "/josaa-document-verification-checklist-2027", badge: "JEE Guide" },
      { label: "JoSAA Fee Refund & Withdrawal", href: "/josaa-fee-refund-policy-and-seat-withdrawal-rules", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET Dropper Reality & MCC/State Counseling",
    icon: <BookOpen className="w-5 h-5" />,
    description: "10 upGrad-style NEET guides on strict parents, dropper stats, MCC 15% AIQ & 85% State counseling, choice filling, documents, and deposit refunds.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "Strict Parents & NEET Prep", href: "/neet-preparation-with-strict-indian-parents-guide", badge: "NEET Guide" },
      { label: "When to Pivot Beyond NEET", href: "/neet-aspiration-vs-reality-when-to-accept-other-options", badge: "NEET Guide" },
      { label: "Village to AIIMS Mindset", href: "/neet-inspiration-stories-from-village-to-aiims", badge: "NEET Guide" },
      { label: "NEET Dropper Success Rate", href: "/neet-dropper-success-rate-statistics-and-reality", badge: "NEET Guide" },
      { label: "Why NEET 2nd Attempt Fails", href: "/neet-dropper-common-mistakes-why-second-attempt-fails", badge: "NEET Guide" },
      { label: "MCC AIQ NEET Counseling 2027", href: "/mcc-neet-counseling-aiq-round-wise-process-2027", badge: "NEET Guide" },
      { label: "NEET AIQ Choice Filling Strategy", href: "/neet-aiq-choice-filling-strategy-top-50-colleges", badge: "NEET Guide" },
      { label: "NEET State Counseling Guide 2027", href: "/neet-state-counseling-process-state-wise-links-2027", badge: "NEET Guide" },
      { label: "NEET Counseling Documents", href: "/neet-counseling-document-checklist-category-wise", badge: "NEET Guide" },
      { label: "NEET Security Deposit Refund", href: "/neet-counseling-security-deposit-fee-refund-rules", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE State Counselings, College ROI & Eligibility",
    icon: <Target className="w-5 h-5" />,
    description: "20 upGrad-style JEE guides covering JAC Delhi, WBJEE, MHT-CET, KCET, TNEA, COMEDK, UPTAC, Bihar, Odisha, AP/TS EAMCET, college decisions, and attempts/eligibility.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "JAC Delhi Counseling 2027", href: "/jac-delhi-counseling-dtu-nsut-iiit-delhi-guide-2027", badge: "JEE Guide" },
      { label: "WBJEE Counseling 2027", href: "/wbjee-counseling-process-top-colleges-cutoff-2027", badge: "JEE Guide" },
      { label: "MHT-CET CAP Rounds 2027", href: "/mht-cet-counseling-cap-round-explained-2027", badge: "JEE Guide" },
      { label: "KCET Counseling Process 2027", href: "/kcet-counseling-process-top-colleges-karnataka-2027", badge: "JEE Guide" },
      { label: "TNEA Counseling 2027 Guide", href: "/tnea-counseling-anna-university-cutoff-guide-2027", badge: "JEE Guide" },
      { label: "COMEDK Counseling 2027", href: "/comedk-counseling-rvce-msrit-cutoff-2027", badge: "JEE Guide" },
      { label: "UPTAC / AKTU Counseling 2027", href: "/upsee-aktu-counseling-top-colleges-cutoff-2027", badge: "JEE Guide" },
      { label: "BCECE / UGEAC Bihar 2027", href: "/bcece-bihar-engineering-counseling-guide-2027", badge: "JEE Guide" },
      { label: "OJEE Odisha B.Tech Guide 2027", href: "/ojee-odisha-engineering-counseling-cutoff-2027", badge: "JEE Guide" },
      { label: "AP EAMCET (EAPCET) Guide 2027", href: "/ap-eamcet-counseling-top-colleges-cutoff-2027", badge: "JEE Guide" },
      { label: "TS EAMCET (TG EAPCET) Guide 2027", href: "/ts-eamcet-counseling-telangana-engineering-2027", badge: "JEE Guide" },
      { label: "Deciding Between Two College Offers", href: "/how-to-decide-between-two-college-offers-after-josaa", badge: "JEE Guide" },
      { label: "Lower Branch Old IIT vs CSE New IIT", href: "/should-i-take-lower-branch-at-better-iit-or-cse-at-new-iit", badge: "JEE Guide" },
      { label: "Join NIT Now vs Drop for IIT", href: "/should-i-join-nit-or-take-a-drop-for-iit", badge: "JEE Guide" },
      { label: "Private vs Govt College ROI", href: "/private-engineering-college-vs-government-college-roi", badge: "JEE Guide" },
      { label: "Diploma to IIT/NIT Lateral Entry", href: "/lateral-entry-to-iit-nit-after-diploma-process-2027", badge: "JEE Guide" },
      { label: "JEE Eligibility After Diploma", href: "/can-i-write-jee-after-diploma-eligibility-rules", badge: "JEE Guide" },
      { label: "JEE State Eligibility Rules", href: "/jee-main-state-eligibility-and-domicile-certificate-rules", badge: "JEE Guide" },
      { label: "JEE Main Attempts & Age Limit 2027", href: "/jee-main-number-of-attempts-allowed-age-limit-2027", badge: "JEE Guide" },
      { label: "JEE Adv Top 2.5 Lakh Cutoff Explained", href: "/jee-advanced-eligibility-top-250000-cutoff-meaning", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET Counseling Quotas, Cutoffs & Certificates",
    icon: <BookOpen className="w-5 h-5" />,
    description: "20 upGrad-style NEET guides covering Deemed/Central/ESIC/AFMC counseling, Mop-Up/Stray rounds, AIIMS & State cutoffs, PwD/OBC/EWS/Domicile certificates, and MBBS loans.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "Deemed University NEET Counseling 2027", href: "/neet-deemed-university-counseling-fee-and-process-2027", badge: "NEET Guide" },
      { label: "BHU AMU DU NEET Counseling 2027", href: "/neet-central-university-bhu-amu-du-counseling-2027", badge: "NEET Guide" },
      { label: "ESIC Medical College IP Quota 2027", href: "/neet-esic-medical-college-counseling-ip-quota-2027", badge: "NEET Guide" },
      { label: "AFMC Pune & AMC Admission 2027", href: "/neet-army-medical-corps-amc-admission-process", badge: "NEET Guide" },
      { label: "Round 1 vs Round 2 Cutoff Shift", href: "/neet-counseling-round-1-vs-round-2-cutoff-movement", badge: "NEET Guide" },
      { label: "NEET Mop-Up (Round 3) Strategy", href: "/neet-mop-up-round-surprise-seats-every-year", badge: "NEET Guide" },
      { label: "NEET Stray Vacancy Round", href: "/neet-stray-vacancy-round-last-chance-seats", badge: "NEET Guide" },
      { label: "Private MBBS vs NEET Drop", href: "/neet-should-i-join-private-college-or-take-drop", badge: "NEET Guide" },
      { label: "BDS + NEET Partial Drop", href: "/neet-should-i-join-bds-and-reattempt-next-year", badge: "NEET Guide" },
      { label: "BAMS/BHMS + NEET Repeat Plan", href: "/neet-should-i-join-bams-bhms-and-reattempt-neet", badge: "NEET Guide" },
      { label: "Marks Needed for Top 10 AIIMS", href: "/neet-marks-needed-for-top-10-aiims-category-wise", badge: "NEET Guide" },
      { label: "State-Wise GMC Cutoff Marks", href: "/neet-marks-needed-for-home-state-gmc-each-state", badge: "NEET Guide" },
      { label: "NEET Marks to Rank Formula", href: "/neet-marks-to-rank-conversion-formula-explained", badge: "NEET Guide" },
      { label: "NEET Cutoff Trends 2020–2027", href: "/neet-category-wise-cutoff-trend-2020-to-2027", badge: "NEET Guide" },
      { label: "NEET Category Percentile Analysis", href: "/neet-ews-obc-sc-st-cutoff-percentile-analysis-2027", badge: "NEET Guide" },
      { label: "NEET PwD Quota & Certificate 2027", href: "/neet-pwd-quota-eligibility-certificate-process", badge: "NEET Guide" },
      { label: "NEET Domicile Certificate 2027", href: "/neet-domicile-certificate-state-wise-process-2027", badge: "NEET Guide" },
      { label: "NEET OBC-NCL Certificate Rules", href: "/neet-obc-ncl-certificate-income-limit-and-validity", badge: "NEET Guide" },
      { label: "NEET EWS Certificate Criteria 2027", href: "/neet-ews-certificate-income-and-asset-criteria-2027", badge: "NEET Guide" },
      { label: "MBBS Education Loan Comparison", href: "/education-loan-for-mbbs-sbi-vs-hdfc-vs-credila", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE Forms, Fees, IIT Life & Book Reviews",
    icon: <Target className="w-5 h-5" />,
    description: "20 upGrad-style JEE guides covering OBC/EWS/Aadhaar, Admit Card, Scorecard, DASA, IIT/NIT fees & loans, first-year IIT life, and Cengage/Arihant/HCV/Irodov reviews.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "OBC-NCL & EWS Certificate for JEE 2027", href: "/how-to-get-obc-ncl-ews-certificate-for-jee-2027", badge: "JEE Guide" },
      { label: "Aadhaar-JEE Linking Errors Fix", href: "/aadhar-linked-jee-registration-common-errors-fix", badge: "JEE Guide" },
      { label: "JEE Admit Card & Center Tips", href: "/jee-main-admit-card-download-and-exam-center-tips", badge: "JEE Guide" },
      { label: "JEE Reporting Time & What to Carry", href: "/jee-main-reporting-time-and-exam-center-what-to-carry", badge: "JEE Guide" },
      { label: "JEE Scorecard: Percentile vs Marks", href: "/jee-main-scorecard-percentile-vs-marks-explained", badge: "JEE Guide" },
      { label: "JEE Advanced Registration 2027", href: "/jee-advanced-aab-registration-fee-and-process-2027", badge: "JEE Guide" },
      { label: "JEE Advanced Paper Pattern 2027", href: "/jee-advanced-paper-pattern-marking-scheme-2027", badge: "JEE Guide" },
      { label: "JEE Session 1 vs Session 2 Strategy", href: "/jee-main-session-1-vs-session-2-which-to-prioritize", badge: "JEE Guide" },
      { label: "JoSAA vs CSAB vs JAC Explained", href: "/josaa-vs-csab-vs-jac-difference-explained", badge: "JEE Guide" },
      { label: "DASA Scheme for NRI/OCI in NITs", href: "/what-is-dasa-scheme-for-nri-students-in-iit-nit", badge: "JEE Guide" },
      { label: "IIT Fee Structure & Scholarships 2027", href: "/iit-fee-structure-scholarship-and-loan-options-2027", badge: "JEE Guide" },
      { label: "NIT Fee & Scholarships 2027", href: "/nit-fee-structure-and-scholarship-for-economically-weak", badge: "JEE Guide" },
      { label: "IIT/NIT Education Loan Guide", href: "/education-loan-for-iit-nit-sbi-vs-private-bank-comparison", badge: "JEE Guide" },
      { label: "IIT Hostel & Monthly Expenses", href: "/iit-hostel-mess-fee-and-monthly-expenses-breakdown", badge: "JEE Guide" },
      { label: "First Year at IIT Survival Guide", href: "/first-year-at-iit-what-to-expect-and-how-to-prepare", badge: "JEE Guide" },
      { label: "Cengage vs Arihant JEE Maths", href: "/cengage-vs-arihant-for-jee-main-maths-2027", badge: "JEE Guide" },
      { label: "DC Pandey vs HC Verma JEE Physics", href: "/dc-pandey-vs-hc-verma-for-jee-physics", badge: "JEE Guide" },
      { label: "MS Chauhan Organic Review", href: "/ms-chauhan-organic-chemistry-review-for-jee", badge: "JEE Guide" },
      { label: "Is Irodov Necessary for JEE Adv?", href: "/irodov-problems-is-it-necessary-for-jee-advanced", badge: "JEE Guide" },
      { label: "RD Sharma vs SL Loney Trigonometry", href: "/rd-sharma-vs-sl-loney-for-jee-main-trigonometry", badge: "JEE Guide" },
    ],
  },
  {
    title: "MBBS Fees, Career Reality & NEET Book Reviews",
    icon: <BookOpen className="w-5 h-5" />,
    description: "20 upGrad-style NEET & MBBS guides covering Govt/Pvt/Deemed fees, 1st-year MBBS, NEET PG timeline, doctor salaries, NEET form/Aadhaar/attempts/PCM rules, and book reviews.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "MBBS Fee Structure Comparison", href: "/mbbs-fee-structure-government-vs-private-vs-deemed", badge: "NEET Guide" },
      { label: "MBBS Hostel & Monthly Expenses", href: "/mbbs-hostel-mess-monthly-expenses-realistic-breakdown", badge: "NEET Guide" },
      { label: "MBBS First Year Survival Guide", href: "/mbbs-first-year-subjects-and-what-to-expect", badge: "NEET Guide" },
      { label: "MBBS to MD/MS Career Timeline", href: "/mbbs-to-md-ms-neet-pg-preparation-timeline", badge: "NEET Guide" },
      { label: "When to Start NEET PG Prep?", href: "/neet-pg-preparation-when-to-start-during-mbbs", badge: "NEET Guide" },
      { label: "Highest-Paying Medical Branches", href: "/highest-paying-medical-specializations-in-india-2027", badge: "NEET Guide" },
      { label: "MBBS Doctor Salary in India", href: "/mbbs-doctor-salary-in-india-government-vs-private", badge: "NEET Guide" },
      { label: "NEET Scorecard Verification & Recheck", href: "/neet-scorecard-verification-and-revaluation-process", badge: "NEET Guide" },
      { label: "NEET Exam Center & City Tips", href: "/neet-exam-center-allotment-and-city-preference-tips", badge: "NEET Guide" },
      { label: "NEET Admit Card Mismatch Fix", href: "/neet-admit-card-correction-name-photo-mismatch-fix", badge: "NEET Guide" },
      { label: "NEET Form Mistakes & Correction", href: "/neet-registration-common-mistakes-and-correction", badge: "NEET Guide" },
      { label: "NEET Aadhaar Linking Errors", href: "/neet-aadhar-number-linking-process-and-errors", badge: "NEET Guide" },
      { label: "NEET Fee Refund Rules", href: "/neet-application-fee-refund-for-cancelled-exam", badge: "NEET Guide" },
      { label: "NEET Attempts & Age Limit 2027", href: "/neet-number-of-attempts-allowed-age-limit-2027", badge: "NEET Guide" },
      { label: "Can PCM Students Give NEET?", href: "/can-pcm-student-give-neet-eligibility-rules-2027", badge: "NEET Guide" },
      { label: "Trueman vs Pradeep Biology Review", href: "/trueman-biology-vs-pradeep-biology-for-neet-review", badge: "NEET Guide" },
      { label: "MTG Fingertips vs DC Pandey Physics", href: "/mtg-fingertips-vs-dc-pandey-for-neet-physics", badge: "NEET Guide" },
      { label: "VK Jaiswal Inorganic NEET Review", href: "/vk-jaiswal-inorganic-chemistry-for-neet-review", badge: "NEET Guide" },
      { label: "OP Tandon Organic NEET Review", href: "/op-tandon-organic-chemistry-for-neet-review", badge: "NEET Guide" },
      { label: "MTG NCERT Fingertips Biology Review", href: "/ncert-at-your-fingertips-mtg-review-for-neet-bio", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE YouTube Teachers, Trackers & Tech Tools",
    icon: <Target className="w-5 h-5" />,
    description: "20 upGrad-style JEE guides covering NCERT Chemistry, PYQ books, MathonGo/PW/Competishun reviews, best YouTube PCM teachers, Anki/Notion/Sheets trackers, iPad, Desmos, and Wolfram Alpha.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "Is NCERT Enough for JEE Chemistry?", href: "/ncert-sufficient-for-jee-main-chemistry-analysis", badge: "JEE Guide" },
      { label: "Best JEE Main PYQ Book 2027", href: "/best-jee-main-previous-year-paper-book-2027", badge: "JEE Guide" },
      { label: "Best JEE Advanced PYQ Book 2027", href: "/best-jee-advanced-previous-year-paper-book-2027", badge: "JEE Guide" },
      { label: "Best Online JEE Test Series 2027", href: "/best-online-test-series-for-jee-main-2027-review", badge: "JEE Guide" },
      { label: "MathonGo vs Unacademy vs PW JEE", href: "/mathongo-vs-unacademy-vs-physicswallah-for-jee-review", badge: "JEE Guide" },
      { label: "Competishun & Mohit Tyagi JEE Review", href: "/competishun-vs-mohit-tyagi-for-jee-advanced-youtube", badge: "JEE Guide" },
      { label: "Best YouTube Physics for JEE 2027", href: "/best-physics-teacher-on-youtube-for-jee-main-2027", badge: "JEE Guide" },
      { label: "Best YouTube Chemistry for JEE 2027", href: "/best-chemistry-teacher-on-youtube-for-jee-2027", badge: "JEE Guide" },
      { label: "Best YouTube Maths for JEE Adv", href: "/best-maths-teacher-on-youtube-for-jee-advanced", badge: "JEE Guide" },
      { label: "Are Coaching Modules Enough for JEE?", href: "/is-coaching-material-sufficient-without-reference-books", badge: "JEE Guide" },
      { label: "How Many Books Per Subject for JEE", href: "/how-many-books-to-follow-per-subject-for-jee", badge: "JEE Guide" },
      { label: "Best Formula & Short-Notes Books JEE", href: "/best-short-notes-and-formula-books-for-jee-revision", badge: "JEE Guide" },
      { label: "Using JEE PYQ PDFs Effectively", href: "/jee-main-pyq-chapter-wise-pdf-how-to-use-effectively", badge: "JEE Guide" },
      { label: "Anki Flashcards for JEE Formulas", href: "/anki-flashcards-for-jee-chemistry-and-physics-formulas", badge: "JEE Guide" },
      { label: "Notion Tracker for JEE Prep", href: "/notion-template-for-jee-preparation-tracking", badge: "JEE Guide" },
      { label: "Google Sheets JEE Mock Tracker", href: "/google-sheets-jee-mock-test-tracker-template", badge: "JEE Guide" },
      { label: "Best Tablet / iPad for JEE Prep", href: "/best-tablet-or-ipad-for-jee-preparation-note-taking", badge: "JEE Guide" },
      { label: "Desmos Graphing Calculator for JEE Maths", href: "/how-to-use-desmos-graphing-calculator-for-jee-maths", badge: "JEE Guide" },
      { label: "Wolfram Alpha for JEE Maths", href: "/wolfram-alpha-for-verifying-jee-maths-solutions", badge: "JEE Guide" },
      { label: "Best Timer Apps for Timed JEE Practice", href: "/best-stopwatch-timer-apps-for-timed-jee-practice", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET YouTube, Test Series & 300–500 Score Guides",
    icon: <BookOpen className="w-5 h-5" />,
    description: "20 upGrad-style NEET guides covering NCERT Xtract, Dinesh, PYQs, Allen/Aakash/PW test series, best YouTube PCB teachers, Notion/Sheets trackers, and 300–500 marks college options.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "Objective NCERT Xtract Biology Review", href: "/objective-ncert-xtract-for-neet-biology-review", badge: "NEET Guide" },
      { label: "Dinesh Objective Biology Review", href: "/dinesh-objective-biology-for-neet-review-2027", badge: "NEET Guide" },
      { label: "Best NEET PYQ Book 2027 Review", href: "/best-neet-previous-year-paper-book-2027-review", badge: "NEET Guide" },
      { label: "Best Online NEET Test Series 2027", href: "/best-online-test-series-for-neet-2027-comparison", badge: "NEET Guide" },
      { label: "Paid vs Free NEET Mock Tests", href: "/allen-aakash-neet-test-series-vs-free-mock-tests", badge: "NEET Guide" },
      { label: "Best YouTube Biology for NEET 2027", href: "/best-biology-teacher-on-youtube-for-neet-2027", badge: "NEET Guide" },
      { label: "Best YouTube Physics for NEET 2027", href: "/best-physics-teacher-on-youtube-for-neet-2027", badge: "NEET Guide" },
      { label: "Best YouTube Chemistry for NEET 2027", href: "/best-chemistry-teacher-on-youtube-for-neet-2027", badge: "NEET Guide" },
      { label: "PW vs Unacademy for NEET 2027", href: "/physicswallah-vs-unacademy-for-neet-honest-comparison", badge: "NEET Guide" },
      { label: "Are Coaching Modules Enough for NEET?", href: "/is-coaching-material-enough-for-neet-without-extra-books", badge: "NEET Guide" },
      { label: "How Many Books Per Subject for NEET?", href: "/how-many-books-per-subject-for-neet-preparation", badge: "NEET Guide" },
      { label: "NEET PYQ Solving Strategy", href: "/neet-pyq-chapter-wise-solving-strategy-and-schedule", badge: "NEET Guide" },
      { label: "Notion Tracker for NEET Prep", href: "/notion-template-for-neet-preparation-tracking", badge: "NEET Guide" },
      { label: "Google Sheets NEET Mock Tracker", href: "/google-sheets-neet-mock-test-tracker-template", badge: "NEET Guide" },
      { label: "NEET Physics & Chem Formula Sheet", href: "/neet-formula-and-reaction-sheet-chemistry-physics", badge: "NEET Guide" },
      { label: "300 Marks in NEET: Real Options", href: "/neet-300-marks-which-colleges-can-i-get", badge: "NEET Guide" },
      { label: "350 Marks in NEET: Real Options", href: "/neet-350-marks-government-or-private-college-options", badge: "NEET Guide" },
      { label: "400 Marks in NEET: GMC & Options", href: "/neet-400-marks-state-quota-government-college-chances", badge: "NEET Guide" },
      { label: "450 Marks in NEET: Real Chances", href: "/neet-450-marks-aiims-or-top-gmc-possibility", badge: "NEET Guide" },
      { label: "500 Marks in NEET: Category Options", href: "/neet-500-marks-category-wise-college-options-2027", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE Cutoff History, Paper 2 & Score Benchmarks",
    icon: <Target className="w-5 h-5" />,
    description: "20 upGrad-style JEE guides covering focus gear, 2018–2027 Main & Advanced cutoffs, negative marking, Section B rounding, normalization, Hindi/regional mediums, B.Arch Paper 2, PCB eligibility, and 105–200 marks college guides.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "Focus Gear & Earplugs for JEE", href: "/best-noise-cancelling-headphones-for-jee-study", badge: "JEE Guide" },
      { label: "Study Lamp & Ergonomic Chair JEE", href: "/best-study-lamp-and-ergonomic-chair-for-long-study", badge: "JEE Guide" },
      { label: "JEE Main Cutoff Trends 2018–2027", href: "/jee-main-previous-year-cutoff-data-2018-to-2027", badge: "JEE Guide" },
      { label: "JEE Advanced Cutoff Trends 2018–2027", href: "/jee-advanced-previous-year-cutoff-data-2018-to-2027", badge: "JEE Guide" },
      { label: "JEE Adv Qualifying Cutoff by Category", href: "/jee-main-qualifying-cutoff-for-jee-advanced-category-wise", badge: "JEE Guide" },
      { label: "JEE Main Negative Marking Analysis", href: "/jee-main-negative-marking-analysis-how-many-wrong-is-ok", badge: "JEE Guide" },
      { label: "JEE Numerical Rounding Rules", href: "/jee-main-numerical-answer-type-rounding-rules", badge: "JEE Guide" },
      { label: "JEE Normalization Across Shifts & Sessions", href: "/jee-main-what-if-two-sessions-have-different-difficulty", badge: "JEE Guide" },
      { label: "Skipping JEE January Session: Safe or Risky?", href: "/jee-main-can-i-skip-one-session-and-write-only-april", badge: "JEE Guide" },
      { label: "Hindi vs English Medium JEE Main Tips", href: "/jee-main-language-medium-hindi-vs-english-exam-tips", badge: "JEE Guide" },
      { label: "Regional Language Options in JEE Main", href: "/jee-main-state-language-option-gujarati-marathi-bengali", badge: "JEE Guide" },
      { label: "JEE Main Paper 2 (B.Arch / B.Plan)", href: "/jee-main-b-arch-b-planning-preparation-separate-guide", badge: "JEE Guide" },
      { label: "JEE Paper 2 Drawing Test Tips", href: "/jee-main-paper-2-drawing-test-preparation-tips", badge: "JEE Guide" },
      { label: "Can PCB Students Give JEE Main?", href: "/can-pcb-student-give-jee-main-eligibility-rules", badge: "JEE Guide" },
      { label: "JEE Main With Biology Instead of Maths?", href: "/jee-main-with-biology-instead-of-maths-is-it-possible", badge: "JEE Guide" },
      { label: "15-Day Gap Between Boards & JEE", href: "/jee-mains-and-boards-gap-of-15-days-revision-schedule", badge: "JEE Guide" },
      { label: "Percentile Needed for NIT (General)", href: "/what-percentile-guarantees-nit-admission-general-category", badge: "JEE Guide" },
      { label: "105 Marks in JEE Main Percentile", href: "/jee-main-105-marks-approximate-percentile-prediction", badge: "JEE Guide" },
      { label: "150 Marks in JEE Main Percentile & Colleges", href: "/jee-main-150-marks-what-percentile-and-college-options", badge: "JEE Guide" },
      { label: "200 Marks in JEE Main Chances", href: "/jee-main-200-marks-percentile-and-iit-nit-chances", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET 550–700+ Benchmarks, Seat Matrix & Exam Trends",
    icon: <BookOpen className="w-5 h-5" />,
    description: "20 upGrad-style NEET guides covering 550–700+ & below-300 options, UR/OBC/SC/ST/EWS cutoffs, 2024–2026 marks-vs-rank, total MBBS seats, new NMC colleges, difficulty trends, and bonus rules.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "550 Marks in NEET: Top GMCs?", href: "/neet-550-marks-top-government-college-list-2027", badge: "NEET Guide" },
      { label: "600 Marks in NEET: AIIMS & Top GMCs", href: "/neet-600-marks-aiims-delhi-or-top-5-gmc-chances", badge: "NEET Guide" },
      { label: "650 Marks in NEET: Rank & Colleges", href: "/neet-650-marks-rank-prediction-and-college-options", badge: "NEET Guide" },
      { label: "700+ Marks NEET Topper Choices", href: "/neet-700-marks-topper-college-and-branch-choices", badge: "NEET Guide" },
      { label: "Career Options Below 300 in NEET", href: "/neet-below-300-marks-career-options-other-than-mbbs", badge: "NEET Guide" },
      { label: "General Category GMC Cutoff 2027", href: "/neet-general-category-cutoff-for-government-mbbs-2027", badge: "NEET Guide" },
      { label: "OBC Cutoff for Govt MBBS 2027", href: "/neet-obc-cutoff-for-government-mbbs-state-wise", badge: "NEET Guide" },
      { label: "SC & ST NEET Cutoff 2027", href: "/neet-sc-st-cutoff-for-government-mbbs-2027", badge: "NEET Guide" },
      { label: "GEN-EWS NEET Cutoff 2027", href: "/neet-ews-cutoff-for-government-mbbs-2027-analysis", badge: "NEET Guide" },
      { label: "NEET Marks vs Rank Table 2024–2026", href: "/neet-marks-vs-rank-table-2024-2025-2026-data", badge: "NEET Guide" },
      { label: "NEET Percentile vs Rank Formula", href: "/neet-percentile-vs-rank-conversion-explained", badge: "NEET Guide" },
      { label: "NEET Topper Score History 2018–2027", href: "/neet-topper-marks-and-rank-history-2018-to-2027", badge: "NEET Guide" },
      { label: "State-Wise Total MBBS Seats", href: "/neet-state-wise-total-mbbs-seats-government-private", badge: "NEET Guide" },
      { label: "Total MBBS & BDS Seats in India 2027", href: "/neet-total-mbbs-bds-seats-in-india-2027-updated", badge: "NEET Guide" },
      { label: "New Medical Colleges Approved 2026–27", href: "/neet-new-medical-colleges-approved-2026-2027-list", badge: "NEET Guide" },
      { label: "NEET Difficulty Trend 2022–2027", href: "/neet-exam-difficulty-level-analysis-2022-to-2027", badge: "NEET Guide" },
      { label: "NEET Biology Difficulty Trend", href: "/neet-biology-easy-moderate-difficult-year-wise", badge: "NEET Guide" },
      { label: "Is NEET Physics Getting Harder?", href: "/neet-physics-difficulty-trend-getting-harder-or-easier", badge: "NEET Guide" },
      { label: "NEET Chemistry: NCERT vs Coaching Trend", href: "/neet-chemistry-ncert-based-vs-coaching-based-trend", badge: "NEET Guide" },
      { label: "NEET Wrong Question & Bonus Marks", href: "/neet-wrong-question-bonus-marks-history-and-process", badge: "NEET Guide" },
    ],
  },
  {
    title: "JEE Advanced Marks, Boards & Form Fixes",
    icon: <Target className="w-5 h-5" />,
    description: "20 upGrad-style JEE guides covering 250–280 Main & 120–250 Adv marks, answer key objections, center glitches, CBSE Improvement/NIOS/ISC/State boards, OBC/SC/ST/EWS, and form/name fixes.",
    colorClass: "text-sky-400",
    borderColor: "border-sky-500/30",
    guides: [
      { label: "250 Marks in JEE Main Rank & Colleges", href: "/jee-main-250-marks-what-rank-and-college-to-expect", badge: "JEE Guide" },
      { label: "280 Marks in JEE Main Reality", href: "/jee-main-280-marks-am-i-safe-for-jee-advanced-cutoff", badge: "JEE Guide" },
      { label: "120/360 in JEE Advanced Rank", href: "/jee-advanced-120-out-of-360-marks-rank-prediction", badge: "JEE Guide" },
      { label: "180/360 in JEE Advanced Rank & IITs", href: "/jee-advanced-180-marks-rank-and-iit-branch-options", badge: "JEE Guide" },
      { label: "250/360 in JEE Advanced: Top IIT CSE", href: "/jee-advanced-250-marks-top-iit-branch-possibilities", badge: "JEE Guide" },
      { label: "JEE Answer Key Objection Tips", href: "/jee-main-answer-key-objection-success-rate-and-tips", badge: "JEE Guide" },
      { label: "JEE Main Re-Exam & Revaluation Rules", href: "/jee-main-re-exam-and-re-evaluation-process-explained", badge: "JEE Guide" },
      { label: "Technical Glitch During JEE Exam", href: "/jee-main-technical-glitch-during-exam-what-to-do", badge: "JEE Guide" },
      { label: "NTA Wrong Answer Key History", href: "/jee-main-wrong-answer-key-by-nta-past-instances", badge: "JEE Guide" },
      { label: "CBSE Improvement Exam & JEE 75%", href: "/jee-main-cbse-improvement-exam-eligibility-impact", badge: "JEE Guide" },
      { label: "NIOS Students JEE Eligibility", href: "/jee-main-nios-eligibility-and-document-requirements", badge: "JEE Guide" },
      { label: "State Board vs JEE Syllabus Gaps", href: "/jee-main-state-board-syllabus-gap-with-jee-syllabus", badge: "JEE Guide" },
      { label: "ICSE/ISC Board Advantage for JEE", href: "/icse-isc-board-students-jee-preparation-advantage", badge: "JEE Guide" },
      { label: "OBC-NCL Cutoff JEE Main Analysis", href: "/jee-main-obc-ncl-cutoff-is-it-easier-honest-analysis", badge: "JEE Guide" },
      { label: "SC & ST JEE Main Cutoff Analysis", href: "/jee-main-sc-st-cutoff-percentile-category-analysis", badge: "JEE Guide" },
      { label: "JEE Main EWS Income & Process", href: "/jee-main-ews-quota-certificate-income-limit-and-process", badge: "JEE Guide" },
      { label: "Changing JEE Exam Center After Registration", href: "/can-i-change-jee-main-exam-center-after-registration", badge: "JEE Guide" },
      { label: "JEE Photo & Signature Spec Fix", href: "/jee-main-photo-signature-specification-and-rejection-fix", badge: "JEE Guide" },
      { label: "JEE Correction Window Editable Fields", href: "/jee-main-correction-window-what-can-be-changed", badge: "JEE Guide" },
      { label: "JEE Name Mismatch With Aadhaar Fix", href: "/jee-main-admit-card-name-mismatch-with-aadhar-fix", badge: "JEE Guide" },
    ],
  },
  {
    title: "NEET Question Tactics, Dress Code & Dropper Plans",
    icon: <BookOpen className="w-5 h-5" />,
    description: "20 upGrad-style NEET guides covering 13 languages, 2027 180-min pattern, diagram/match/A-R/trap tactics, dress code, OMR/rough-sheet rules, 2nd drop, Kota vs home, and 6-month plans.",
    colorClass: "text-emerald-400",
    borderColor: "border-emerald-500/30",
    guides: [
      { label: "NEET Language Medium Options", href: "/neet-language-medium-options-hindi-english-regional", badge: "NEET Guide" },
      { label: "NEET 2027 Exam Pattern & Marking", href: "/neet-exam-pattern-2027-marking-scheme-changes", badge: "NEET Guide" },
      { label: "NEET Section A vs Section B Evolution", href: "/neet-section-a-vs-section-b-strategy-analysis", badge: "NEET Guide" },
      { label: "NEET Biology Diagram Questions", href: "/neet-biology-diagram-based-questions-scoring-guide", badge: "NEET Guide" },
      { label: "NEET Match-the-Column Method", href: "/neet-match-the-column-questions-elimination-method", badge: "NEET Guide" },
      { label: "NEET Assertion-Reason Pattern Analysis", href: "/neet-reason-assertion-questions-past-pattern-analysis", badge: "NEET Guide" },
      { label: "Exact-Line NCERT Chapters in NEET", href: "/neet-ncert-line-questions-which-chapters-exact-lines", badge: "NEET Guide" },
      { label: "How NTA Designs Trap Options", href: "/neet-trap-options-how-nta-designs-wrong-choices", badge: "NEET Guide" },
      { label: "NEET Security & Anti-Leak Rules", href: "/neet-question-paper-leaked-history-and-security-measures", badge: "NEET Guide" },
      { label: "When Does NTA Grant NEET Re-Exam?", href: "/neet-re-exam-when-does-nta-grant-retest", badge: "NEET Guide" },
      { label: "NEET Center Glitch & Rights", href: "/neet-centre-technical-glitch-rights-and-complaint", badge: "NEET Guide" },
      { label: "NEET Rough Work & Space Strategy", href: "/neet-rough-sheet-usage-and-bio-diagram-drawing-tips", badge: "NEET Guide" },
      { label: "NEET OMR Double-Marking Penalty", href: "/neet-omr-multiple-marking-penalty-and-correction", badge: "NEET Guide" },
      { label: "NEET 2027 Dress Code Guide", href: "/neet-exam-dress-code-what-to-wear-2027", badge: "NEET Guide" },
      { label: "Outstation NEET Center Travel Tips", href: "/neet-exam-center-different-city-travel-planning-tips", badge: "NEET Guide" },
      { label: "Is a 2nd NEET Drop Worth It?", href: "/neet-dropper-is-second-drop-worth-it-analysis", badge: "NEET Guide" },
      { label: "Kota vs Home for NEET Drop Year", href: "/neet-dropper-living-in-kota-or-preparing-at-home", badge: "NEET Guide" },
      { label: "Allen vs Aakash for NEET Repeaters", href: "/neet-dropper-coaching-allen-vs-aakash-for-repeaters", badge: "NEET Guide" },
      { label: "6-Month NEET Plan (Dec to May)", href: "/neet-dropper-6-month-intensive-plan-december-to-may", badge: "NEET Guide" },
      { label: "Rebuild NEET Biology Foundation", href: "/neet-dropper-biology-weak-foundation-rebuild-plan", badge: "NEET Guide" },
    ],
  },
];

export default function ResourcesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Mentskool Resources — Free JEE & NEET Guides, Study Plans & Tools",
    description:
      "Browse 990+ free study guides, subject roadmaps, exam strategy blueprints, interactive calculators, and mentorship comparisons for JEE and NEET aspirants.",
    url: "https://mentskool.com/resources",
    isPartOf: {
      "@type": "WebSite",
      name: "Mentskool",
      url: "https://mentskool.com",
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: "Mentskool Technologies",
      url: "https://mentskool.com",
      logo: "https://mentskool.com/logo.png",
    },
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-white selection:bg-sky-500/30 selection:text-sky-200">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroGridBackground />

      <main className="relative z-10 pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 text-sky-300 text-xs font-semibold mb-4">
              <BookOpen className="w-3.5 h-3.5" />
              <span>990+ Free Guides & Tools</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
              JEE & NEET{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-blue-300 to-indigo-400">
                Study Resources
              </span>
            </h1>
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto">
              Subject roadmaps, exam strategies, interactive calculators, and
              mentorship guides — everything you need to prepare for JEE Main,
              JEE Advanced, and NEET-UG. All free, all written by verified
              rankers.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-call"
                className="px-8 py-3.5 rounded-xl text-base font-bold flex items-center gap-2.5 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white shadow-elevated hover:-translate-y-0.5 transition-all group"
              >
                <span>Book Free 1:1 Session</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/mentors"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 transition-all"
              >
                Browse Mentors
              </Link>
            </div>
          </div>

          {/* Category Sections */}
          <div className="space-y-12">
            {categories.map((cat, catIdx) => (
              <section
                key={catIdx}
                className="p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 shadow-lg"
              >
                {/* Category Header */}
                <div className="flex items-start gap-3 mb-5">
                  <div
                    className={`w-10 h-10 rounded-xl bg-slate-950/80 ${cat.borderColor} border flex items-center justify-center ${cat.colorClass} shrink-0`}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h2
                      className={`text-xl sm:text-2xl font-extrabold text-white`}
                    >
                      {cat.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5 leading-relaxed max-w-2xl">
                      {cat.description}
                    </p>
                  </div>
                </div>

                {/* Guide Links Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {cat.guides.map((g, gIdx) => (
                    <Link
                      key={gIdx}
                      href={g.href}
                      className="group p-3 rounded-xl bg-slate-950/50 border border-slate-800/60 hover:border-sky-500/40 hover:bg-slate-900/80 transition-all flex items-center justify-between gap-2"
                    >
                      <span className="text-xs sm:text-sm text-slate-300 group-hover:text-white transition-colors leading-snug">
                        {g.label}
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {g.badge && (
                          <span
                            className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                              g.badge === "Popular"
                                ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                                : g.badge === "Free"
                                ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                                : "bg-violet-500/10 text-violet-400 border border-violet-500/30"
                            }`}
                          >
                            {g.badge}
                          </span>
                        )}
                        <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-sky-400 group-hover:translate-x-0.5 transition-all shrink-0" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold mb-4">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Verified IIT & AIIMS Rankers</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Reading is Good. A Personal Mentor is Better.
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto mb-6">
              Guides can show the path, but a 1:1 mentor who cracked your exact
              exam walks the path with you — daily tasks, weekly accountability,
              and zero annual lock-ins.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-call"
                className="px-8 py-3.5 rounded-xl text-base font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-elevated hover:-translate-y-0.5 transition-all flex items-center gap-2 group"
              >
                <Sparkles className="w-4 h-4" />
                <span>Book Free 1:1 Strategy Call</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/mentors"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:border-slate-700 transition-all"
              >
                Explore Mentor Directory
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
