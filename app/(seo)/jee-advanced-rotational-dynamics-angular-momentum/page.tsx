import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-rotational-dynamics-angular-momentum",
  "breadcrumbLabel": "JEE Advanced Rotational Dynamics",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Rotational Dynamics",
  "metaDescription": "Conquer JEE Advanced's toughest Physics chapter: Rotational Dynamics. Master L = Iω + r × mv, Instantaneous Center of Rotation (ICOR), toppling, and rolling collisions.",
  "keywords": [
    "JEE Advanced rotational dynamics angular momentum",
    "instantaneous center of rotation ICOR JEE",
    "pure rolling friction direction JEE",
    "angular momentum conservation collision JEE",
    "rotational motion JEE Advanced"
  ],
  "h1": "JEE Advanced Rotational Dynamics: Angular Momentum & Rolling Mastery",
  "readTime": "8 min read",
  "quickSummary": "Rotational Dynamics is the #1 fear factor in JEE Advanced Mechanics—yet almost every multi-step problem yields to three clean rules: picking the right hinge/contact pivot where external torque is zero, using L⃗ = I_cm ω⃗ + r_cm × Mv_cm, and applying the Instantaneous Center of Rotation (ICOR).",
  "sections": [
    {
      "heading": "Why Students Get Stuck in Rotational Dynamics (And How Toppers Think)",
      "paragraphs": [
        "Most students lose track of signs because they write τ = Iα around an accelerating point without adding pseudo-torque, or they guess the direction of static friction during rolling.",
        "Top IIT rankers avoid guessing completely: they either choose the Center of Mass (which NEVER needs pseudo-torque!), a stationary hinge, or the Instantaneous Center of Rotation."
      ],
      "table": {
        "caption": "Valid Points for τ_ext = I α Without Pseudo-Torque",
        "headers": [
          "Pivot Point Choice",
          "Is τ = I α Valid Directly?",
          "Why?"
        ],
        "rows": [
          [
            "Fixed Hinge / Stationary Pivot",
            "YES",
            "Zero acceleration (a_p = 0)"
          ],
          [
            "Center of Mass (COM)",
            "YES (Always!)",
            "Pseudo-force passes through COM → zero pseudo-torque!"
          ],
          [
            "Any Accelerating Point (e.g., contact point)",
            "ONLY if a_p⃗ ∥ r_cm/p⃗",
            "If a_p is perpendicular to r_cm, pseudo-torque is non-zero!"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Fluid Mechanics: Bernoulli & Buoyancy",
        "href": "/jee-advanced-fluid-mechanics-bernoulli-problems"
      }
    },
    {
      "heading": "Total Angular Momentum L⃗ = I_cm ω⃗ + r⃗_cm × Mv⃗_cm",
      "paragraphs": [
        "Whenever a rigid body both translates and rotates (such as a rolling disc or a flying rod after an impulse), never forget the orbital term r⃗ × Mv⃗_cm!",
        "Check the signs carefully: if spin ω⃗ and orbital r⃗ × v⃗ point in the same direction (e.g., both clockwise into the page), ADD them; if opposite, SUBTRACT them."
      ],
      "formulaBox": {
        "label": "General Rigid Body Angular Momentum",
        "formula": "L⃗_about_O = I_cm ω⃗ + r⃗_cm/O × (M v⃗_cm)",
        "example": "For a uniform disc (I_cm = ½MR²) rolling purely at speed v on the floor (v = ωR), its angular momentum about any floor point is L = ½MR²(v/R) + MvR = (3/2) MvR!"
      }
    },
    {
      "heading": "Pure Rolling on Inclines & Horizontal Surfaces (k²/R² Shortcut)",
      "paragraphs": [
        "Instead of re-deriving a = g sinθ / (1 + I/MR²) during the exam, express Moment of Inertia as I = β M R² (β = k²/R²: 1 for ring, ½ for disc/solid cylinder, ⅔ for hollow sphere, ⅖ for solid sphere)."
      ],
      "table": {
        "caption": "Rolling Down an Incline (β = I / MR² Comparison)",
        "headers": [
          "Body",
          "β = I / (MR²)",
          "Acceleration a",
          "Min μ_s for Pure Rolling"
        ],
        "rows": [
          [
            "Solid Sphere",
            "2/5 (0.40)",
            "(5/7) g sinθ (Fastest!)",
            "(2/7) tanθ"
          ],
          [
            "Solid Cylinder / Disc",
            "1/2 (0.50)",
            "(2/3) g sinθ",
            "(1/3) tanθ"
          ],
          [
            "Hollow Sphere",
            "2/3 (0.67)",
            "(3/5) g sinθ",
            "(2/5) tanθ"
          ],
          [
            "Ring / Hollow Cylinder",
            "1.00",
            "(1/2) g sinθ (Slowest!)",
            "(1/2) tanθ"
          ]
        ]
      },
      "bullets": [
        {
          "lead": "Static Friction Direction",
          "text": "Down an incline under gravity alone, static friction ALWAYS points UP the incline. On a flat floor pulled at height h above center, friction points FORWARD if h > βR and BACKWARD if h < βR!"
        },
        {
          "lead": "Work Done by Static Friction",
          "text": "In pure rolling on a stationary floor, the contact point has zero velocity, so static friction does ZERO work (mechanical energy is conserved!)."
        }
      ]
    },
    {
      "heading": "Instantaneous Center of Rotation (ICOR) & Rolling Collisions",
      "paragraphs": [
        "In pure rolling on a fixed ground, the bottommost contact point is momentarily at rest (v_bottom = 0) — making it the Instantaneous Center of Rotation (ICOR)!",
        "For ANY point P at distance r from the contact point, its instantaneous speed is simply v_P = ω · r, perpendicular to the line joining Contact Point to P! Thus the top point moves at 2v_cm, and points at 45° move at √2 v_cm."
      ],
      "formulaBox": {
        "label": "Kinetic Energy via ICOR",
        "formula": "KE_total = ½ I_ICOR ω²   (where I_ICOR = I_cm + MR² by Parallel Axis Theorem)",
        "example": "A solid sphere rolling purely has I_ICOR = (2/5 + 1)MR² = (7/5)MR², so KE = (7/10)Mv² immediately!"
      }
    },
    {
      "heading": "Impulse & Rod-Bullet Collision Conservation Laws",
      "paragraphs": [
        "When a bullet hits a hinged rod or a free rod on frictionless ice, follow a strict conservation check before writing equations:"
      ],
      "bullets": [
        {
          "lead": "Hinged Rod Collision",
          "text": "Hinge exerts an unknown impulsive reaction force → Linear Momentum is NOT conserved! Conserve Angular Momentum STRICTLY about the Hinge!"
        },
        {
          "lead": "Free Rod on Smooth Ice",
          "text": "Zero external force AND zero external torque → Conserve BOTH Linear Momentum (Mv_cm) AND Angular Momentum (about COM or initial line of bullet)!"
        },
        {
          "lead": "Elastic vs Inelastic Collision",
          "text": "Conserve Kinetic Energy ONLY if the collision is stated elastic (e = 1); use e = (v_sep / v_app) along the line of impact at the exact contact point."
        }
      ],
      "mustRead": {
        "label": "JEE Advanced Topic-Wise Analysis (2020–2026)",
        "href": "/jee-advanced-topic-wise-analysis-2020-to-2026"
      }
    },
    {
      "heading": "4-Day Rotational Dynamics Mastery Plan",
      "paragraphs": [
        "Do not rush Rotation—mastering COM-frame torque and angular momentum conservation pays dividends across Mechanics and Electrodynamics alike.",
        "Book a free 1:1 strategy call on Mentskool to have an IITian ranker review your Rotation problem-solving approach."
      ],
      "table": {
        "caption": "4-Day Rotational Dynamics Roadmap",
        "headers": [
          "Day",
          "Focus",
          "Goal"
        ],
        "rows": [
          [
            "Day 1",
            "Moment of Inertia (Parallel/Perpendicular & Cavity)",
            "15 standard + cavity subtraction Qs"
          ],
          [
            "Day 2",
            "Fixed-Axis Torque, Toppling & Hinged Reactions",
            "15 rod-drop & toppling cube problems"
          ],
          [
            "Day 3",
            "Pure Rolling, Friction Direction & ICOR",
            "15 rolling + incline/pull problems"
          ],
          [
            "Day 4",
            "Angular Momentum Conservation & Collisions",
            "15 JEE Advanced 2016–2026 PYQs"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "When can I apply τ = I α without adding pseudo-torque?",
      "answer": "Always around a fixed hinge, always around the Center of Mass (COM), or around an accelerating point whose acceleration vector passes directly through the COM."
    },
    {
      "question": "Which body reaches the bottom of an incline first in pure rolling?",
      "answer": "The Solid Sphere (β = 2/5) has the highest acceleration (5/7 g sinθ) and reaches the bottom first, regardless of mass or radius."
    },
    {
      "question": "Does static friction do work during pure rolling?",
      "answer": "No! On a stationary surface, the contact point has zero instantaneous velocity, so static friction does zero work and mechanical energy is conserved."
    },
    {
      "question": "What is the speed of the topmost point of a purely rolling wheel?",
      "answer": "2 v_cm (twice the speed of the center of mass), while the bottom contact point has instantaneous speed 0."
    },
    {
      "question": "Is linear momentum conserved when a ball hits a hinged rod?",
      "answer": "No, because the hinge exerts an impulsive reaction force. You must conserve Angular Momentum specifically about the hinge point."
    },
    {
      "question": "How do you determine static friction direction when pulling a cylinder horizontally at height h?",
      "answer": "If pulling force is applied at height h above the center, friction points forward if h > I/(MR) and backward if h < I/(MR)."
    },
    {
      "question": "What is the Moment of Inertia of a solid sphere vs hollow sphere about a tangent?",
      "answer": "By Parallel Axis Theorem: Solid sphere = (2/5 + 1)MR² = 7/5 MR²; Hollow sphere = (2/3 + 1)MR² = 5/3 MR²."
    },
    {
      "question": "Why is L⃗ = I_cm ω⃗ + r⃗ × Mv⃗_cm important?",
      "answer": "In general plane motion, total angular momentum equals spin angular momentum about COM plus orbital angular momentum of the COM treated as a point mass."
    },
    {
      "question": "What happens to a rolling ball moving from a rough surface onto a completely smooth surface?",
      "answer": "Without friction torque, its angular velocity ω stays frozen while v_cm stays constant (unless slope changes)—it continues pure rolling on a flat frictionless floor!"
    },
    {
      "question": "How can Mentskool help me conquer JEE Advanced Mechanics?",
      "answer": "Mentskool connects you 1:1 with top IIT rankers who break down tough Rotation & Mechanics problems and audit your mock errors weekly."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Advanced Fluid Mechanics",
      "href": "/jee-advanced-fluid-mechanics-bernoulli-problems",
      "tag": "Mechanics"
    },
    {
      "label": "JEE Advanced Optics Shortcuts",
      "href": "/jee-advanced-optics-common-mistakes-and-shortcuts",
      "tag": "Physics"
    },
    {
      "label": "JEE Advanced 7-Year Analysis",
      "href": "/jee-advanced-topic-wise-analysis-2020-to-2026",
      "tag": "Advanced"
    },
    {
      "label": "Book Free 1:1 Strategy Call (₹0)",
      "href": "/free-mentorship-session",
      "tag": "Free"
    }
  ],
  "officialResources": [
    {
      "label": "JEE Advanced Official Portal (Brochure & Past Papers)",
      "url": "https://jeeadv.ac.in/",
      "note": "Official information brochure, syllabus PDF, and archive papers."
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
