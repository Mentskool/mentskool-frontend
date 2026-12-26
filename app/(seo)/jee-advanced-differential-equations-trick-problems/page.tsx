import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-differential-equations-trick-problems",
  "breadcrumbLabel": "JEE Advanced Differential Equations Tricks",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Differential Equations",
  "metaDescription": "Master JEE Advanced Differential Equations with exact differential shortcuts, Bernoulli substitutions, and orthogonal trajectory tricks. Solve multi-step DE problems in under 2 minutes.",
  "keywords": [
    "JEE Advanced differential equations trick problems",
    "exact differential forms JEE",
    "Bernoulli equation JEE shortcut",
    "orthogonal trajectory JEE Advanced",
    "integrating factor tricks"
  ],
  "h1": "JEE Advanced Differential Equations: Trick Problems & Exact Shortcuts",
  "readTime": "11 min read",
  "quickSummary": "Differential Equations in JEE Advanced rarely arrive in neat dy/dx + Py = Q form. Instead, IIT papers hide exact differentials inside messy products like x dy + y dx or x dy - y dx. Once you recognize the 6 standard exact differential groups, even terrifying 4-line equations collapse into 1-line integrations.",
  "sections": [
    {
      "heading": "Why JEE Advanced Differential Equations Feel Hard (And the Core Pattern)",
      "paragraphs": [
        "In JEE Main, most differential equation questions follow a predictable recipe: separate variables, substitute y = vx, or compute a straightforward integrating factor e^(∫P dx). In JEE Advanced, those direct patterns represent less than 20% of the paper.",
        "IIT professors deliberately scramble terms so the equation looks non-linear or unseparable at first glance. Your first job is never to blindly isolate dy/dx — it is to inspect pairs of (x dy ± y dx) and spot hidden exact derivatives."
      ],
      "table": {
        "caption": "JEE Main vs JEE Advanced Differential Equations Pattern",
        "headers": [
          "Parameter",
          "JEE Main Pattern",
          "JEE Advanced Pattern"
        ],
        "rows": [
          [
            "Primary Method",
            "Linear DE (dy/dx + Py = Q) & Variable Separable",
            "Exact Differentials, Inspection & Functional DEs"
          ],
          [
            "Average Weightage",
            "1–2 Questions (4–8 Marks)",
            "1–2 Questions (4–8 Marks, often Multi-Correct)"
          ],
          [
            "Hidden Trap",
            "Forgetting +C initial condition check",
            "Division by zero / missing singular solutions"
          ],
          [
            "Typical Solve Time",
            "90–120 Seconds",
            "2–3 Minutes with inspection shortcuts"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Topic-Wise Analysis (2020–2026): Multi-Concept Patterns",
        "href": "/jee-advanced-topic-wise-analysis-2020-to-2026"
      }
    },
    {
      "heading": "The 6 Exact Differential Forms You Must Memorize by Sight",
      "paragraphs": [
        "An exact differential lets you integrate an entire expression in one step without finding an integrating factor. Whenever you see x dy + y dx or x dy - y dx in a JEE Advanced paper, immediately test dividing by x², y², xy, or x² + y².",
        "Keeping these six exact forms on your fingertips cuts problem-solving time by more than half."
      ],
      "formulaBox": {
        "label": "Core Inspection Formula",
        "formula": "d(y/x) = (x dy - y dx) / x²  |  d(tan⁻¹(y/x)) = (x dy - y dx) / (x² + y²)",
        "example": "Given x dy - y dx = (x² + y²) dx, divide both sides by (x² + y²) to get d(tan⁻¹(y/x)) = dx. Integrating directly gives tan⁻¹(y/x) = x + C in 15 seconds."
      },
      "table": {
        "caption": "Master Table of Exact Differentials",
        "headers": [
          "Expression Seen in Question",
          "Divide / Multiply By",
          "Exact Differential Result"
        ],
        "rows": [
          [
            "x dy + y dx",
            "Direct (no change)",
            "d(xy)"
          ],
          [
            "x dy - y dx",
            "Divide by x²",
            "d(y / x)"
          ],
          [
            "y dx - x dy",
            "Divide by y²",
            "d(x / y)"
          ],
          [
            "x dy - y dx",
            "Divide by xy",
            "d(ln(y / x))"
          ],
          [
            "x dy - y dx",
            "Divide by x² + y²",
            "d(tan⁻¹(y / x))"
          ],
          [
            "x dx + y dy",
            "Divide by x² + y²",
            "½ d(ln(x² + y²))"
          ]
        ]
      }
    },
    {
      "heading": "How to Spot Linear in x (dx/dy) vs Bernoulli Equations",
      "paragraphs": [
        "Sometimes an equation refuses to behave as dy/dx + P(x)y = Q(x) because y appears inside trigonometric or exponential terms like sin(y) or e^y.",
        "Before giving up, flip the derivative upside down and test Linear in x: dx/dy + P(y)x = Q(y). If x appears only to power 1, flipping to dx/dy solves it effortlessly.",
        "When y^n appears on the right-hand side (Bernoulli form: dy/dx + Py = Q y^n), divide the entire equation by y^n and substitute y^(1-n) = t immediately."
      ],
      "formulaBox": {
        "label": "Bernoulli Reduction Formula",
        "formula": "For y⁻ⁿ(dy/dx) + P·y¹⁻ⁿ = Q, put t = y¹⁻ⁿ so dt/dx = (1 - n)y⁻ⁿ(dy/dx)",
        "example": "For dy/dx + (y/x) = x²y³, divide by y³ and put t = y⁻². The equation turns linear: -½(dt/dx) + t/x = x²."
      },
      "bullets": [
        {
          "lead": "Check x-linearity first",
          "text": "If y appears inside sin(y), ln(y), or e^y while x appears linearly, always invert to dx/dy."
        },
        {
          "lead": "Check Polar Substitution",
          "text": "If you see x² + y² alongside x dx + y dy and x dy - y dx, put x = r cosθ and y = r sinθ."
        },
        {
          "lead": "Watch the Constant +C",
          "text": "Never drop the integration constant before plugging in the boundary point (x₀, y₀)."
        }
      ]
    },
    {
      "heading": "Polar Coordinates (x = r cosθ, y = r sinθ) in Advanced DEs",
      "paragraphs": [
        "Whenever a JEE Advanced problem mixes √(x² + y²) with x dy - y dx and x dx + y dy, Cartesian algebra turns messy fast. Switching to polar coordinates transforms those two groups into pure single variables.",
        "Remember the two golden polar identities: x dx + y dy = r dr, and x dy - y dx = r² dθ."
      ],
      "formulaBox": {
        "label": "Polar Transformation Pair",
        "formula": "x dx + y dy = r dr   and   x dy - y dx = r² dθ",
        "example": "For (x dy - y dx) = √(x² + y²) (x dx + y dy), substitute directly to get r² dθ = r (r dr), which cancels r² to give dθ = dr → θ = r + C!"
      },
      "mustRead": {
        "label": "JEE Main Integration Problems: Shortcut Methods & King's Rule",
        "href": "/jee-main-integration-problems-shortcut-methods"
      }
    },
    {
      "heading": "Orthogonal Trajectories & Geometric Word Problems",
      "paragraphs": [
        "JEE Advanced frequently wraps differential equations inside geometry: 'Find the curve whose normal at any point passes through a fixed point' or 'Find the orthogonal trajectory of a given family of curves.'",
        "Follow a clean 3-step sequence so you never flip a sign between tangent and normal:"
      ],
      "bullets": [
        {
          "lead": "Step 1 — Eliminate the Parameter",
          "text": "Differentiate the given curve family f(x, y, c) = 0 to eliminate constant 'c' and get its slope dy/dx."
        },
        {
          "lead": "Step 2 — Invert for Orthogonal Slope",
          "text": "Replace dy/dx with -dx/dy to represent the perpendicular family of curves."
        },
        {
          "lead": "Step 3 — Integrate Cleanly",
          "text": "Solve the resulting differential equation and retain a fresh constant K for the orthogonal family."
        }
      ],
      "table": {
        "caption": "Geometric Phrase to Differential Equation Translation",
        "headers": [
          "Geometric Phrase in Problem",
          "Exact Mathematical Expression"
        ],
        "rows": [
          [
            "Slope of tangent at (x, y)",
            "dy / dx"
          ],
          [
            "Slope of normal at (x, y)",
            "-dx / dy"
          ],
          [
            "Length of tangent (to x-axis)",
            "y √(1 + (dx/dy)²)"
          ],
          [
            "Length of sub-tangent",
            "| y / (dy/dx) |"
          ],
          [
            "Length of sub-normal",
            "| y · (dy/dx) |"
          ],
          [
            "x-intercept of tangent",
            "x - y(dx/dy)"
          ],
          [
            "y-intercept of tangent",
            "y - x(dy/dx)"
          ]
        ]
      }
    },
    {
      "heading": "Leibniz Rule + Functional Differential Equations",
      "paragraphs": [
        "A favorite JEE Advanced Multi-Correct pattern defines f(x) via an integral equation: f(x) = 1 + ∫₀ˣ f(t) dt, or includes x inside the integrand like ∫₀ˣ (x - t) f(t) dt.",
        "Never try guessing f(x) by guess polynomials. Differentiate both sides using the Leibniz Rule (and pull x outside the dt integral first!) to convert the integral equation into a clean 1st-order or 2nd-order differential equation.",
        "Always evaluate the original integral at x = 0 (or the lower limit) BEFORE differentiating so you capture the exact initial value f(0)!"
      ],
      "formulaBox": {
        "label": "Leibniz Differentiation Under Integral",
        "formula": "d/dx [ ∫ₐ⁽ˣ⁾ᵇ⁽ˣ⁾ g(t) dt ] = g(b(x))·b'(x) - g(a(x))·a'(x)",
        "example": "If f(x) = 2 + ∫₀ˣ t·f(t) dt, first plug x = 0 to get f(0) = 2. Differentiating gives f'(x) = x·f(x) → ln|f(x)| = x²/2 + ln 2 → f(x) = 2e^(x²/2)."
      }
    },
    {
      "heading": "Common Traps That Cost Marks in JEE Advanced DEs",
      "paragraphs": [
        "Even students who integrate correctly lose -2 marks in Multiple Correct questions by ignoring domain restrictions and singular solutions.",
        "When you divide an equation by (y - 1) or √(1 - x²) to separate variables, check whether y = 1 itself satisfies the original differential equation! Dividing can silently erase valid constant solutions."
      ],
      "table": {
        "caption": "Top 5 JEE Advanced DE Mistakes & How to Prevent Them",
        "headers": [
          "Common Mistake",
          "Why It Fails",
          "Safe Prevention Rule"
        ],
        "rows": [
          [
            "Dividing by (y - k) blindly",
            "Erases valid constant solution y = k",
            "Test y = k in original DE before dividing"
          ],
          [
            "Using |x| incorrectly in ln|x|",
            "Drops negative domain branches",
            "Keep absolute value until initial point fixes sign"
          ],
          [
            "Forgetting constant c in curve family",
            "Produces mixed x, y, c equation",
            "Ensure final DE before orthogonal flip has ZERO 'c'"
          ],
          [
            "Assuming 1st-order DE order ≠ degree",
            "Fractional powers in dy/dx",
            "Clear all radicals on derivatives before finding degree"
          ],
          [
            "Skipping x = lower limit check",
            "Leaves unknown constant C unsolved",
            "Always plug lower limit into integral equations first"
          ]
        ]
      }
    },
    {
      "heading": "3-Day Practice Plan to Lock Differential Equations",
      "paragraphs": [
        "You do not need 500 random problems to master Differential Equations. Focused practice on 60 curated JEE Advanced & Main PYQs over three days builds complete recognition of exact forms and Leibniz equations.",
        "If you repeatedly lose marks to calculus sign slips or domain edge cases, pair 1:1 with an IITian mentor on Mentskool to audit your rough sheets and sharpen your speed."
      ],
      "bullets": [
        {
          "lead": "Day 1 — Exact Forms & Polar",
          "text": "Solve 20 problems focused exclusively on x dy ± y dx inspection and polar substitutions."
        },
        {
          "lead": "Day 2 — Linear, Bernoulli & Geometry",
          "text": "Solve 20 problems mixing dx/dy inversions, Bernoulli, and orthogonal trajectories."
        },
        {
          "lead": "Day 3 — Leibniz & Timed PYQs",
          "text": "Solve 20 JEE Advanced 2016–2026 PYQs under a 45-minute timer and log every missed edge case."
        }
      ],
      "mustRead": {
        "label": "JEE Main Matrices & Determinants: Fastest 60-Second Shortcuts",
        "href": "/jee-main-matrices-determinants-fastest-approach"
      }
    }
  ],
  "faqs": [
    {
      "question": "How many questions come from Differential Equations in JEE Advanced?",
      "answer": "Differential Equations consistently contributes 1 to 2 questions (4 to 8 marks) across Paper 1 and Paper 2, often paired with Integral Calculus or Coordinate Geometry."
    },
    {
      "question": "What is the fastest way to solve x dy - y dx equations?",
      "answer": "Test dividing by x², y², xy, or x² + y² to turn (x dy - y dx) into an exact differential like d(y/x), d(ln(y/x)), or d(tan⁻¹(y/x))."
    },
    {
      "question": "When should I use Polar Coordinates in Differential Equations?",
      "answer": "Substitute x = r cosθ and y = r sinθ whenever you see √(x² + y²) paired with (x dx + y dy) and (x dy - y dx)."
    },
    {
      "question": "How do I find the orthogonal trajectory of a curve family?",
      "answer": "First differentiate the curve to eliminate the arbitrary constant c, replace dy/dx with -dx/dy, and integrate the resulting differential equation."
    },
    {
      "question": "What is a singular solution trap in Differential Equations?",
      "answer": "When you divide both sides by a factor like (y - 2) to separate variables, y = 2 might still satisfy the original equation and must be checked separately."
    },
    {
      "question": "How do you solve integral equations containing f(x) in JEE Advanced?",
      "answer": "First evaluate the equation at the lower limit (e.g., x = 0) to get f(0), then differentiate both sides using the Leibniz Rule to turn it into a standard DE."
    },
    {
      "question": "Is Order and Degree tested in JEE Main and Advanced?",
      "answer": "Yes, especially in JEE Main. Always clear fractional powers and radicals from all derivatives (like dy/dx and d²y/dx²) before reading the highest power for Degree."
    },
    {
      "question": "What if dy/dx + Py = Q does not look linear in y?",
      "answer": "Flip the derivative to dx/dy and check if the equation is linear in x: dx/dy + P(y)x = Q(y)."
    },
    {
      "question": "Are 2nd-order differential equations with constant coefficients in JEE syllabus?",
      "answer": "Standard JEE syllabus focuses on 1st-order 1st-degree DEs, though simple 2nd-order forms like d²y/dx² = f(x) or f(y) appear occasionally."
    },
    {
      "question": "How can Mentskool help improve my JEE Advanced Calculus score?",
      "answer": "Mentskool matches you 1:1 with verified IIT Bombay and Delhi rankers who audit your mock rough sheets weekly and teach fast inspection shortcuts."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Main Integration Shortcuts",
      "href": "/jee-main-integration-problems-shortcut-methods",
      "tag": "Calculus"
    },
    {
      "label": "JEE Advanced 7-Year Analysis",
      "href": "/jee-advanced-topic-wise-analysis-2020-to-2026",
      "tag": "Advanced"
    },
    {
      "label": "JEE Main Maths Weightage 2027",
      "href": "/jee-main-maths-chapter-wise-weightage-2025-2026-2027",
      "tag": "Weightage"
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
