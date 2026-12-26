import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-advanced-fluid-mechanics-bernoulli-problems",
  "breadcrumbLabel": "JEE Advanced Fluid Mechanics Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Advanced Fluid Mechanics",
  "metaDescription": "Master JEE Advanced Fluid Mechanics: accelerated/rotating fluid surfaces, Torricelli efflux recoil force, coupled SHM buoyancy, and capillary rise.",
  "keywords": [
    "JEE Advanced fluid mechanics Bernoulli",
    "rotating liquid parabola pressure JEE",
    "efflux velocity recoil force JEE",
    "buoyancy SHM fluid mechanics",
    "fluid mechanics JEE Advanced problems"
  ],
  "h1": "JEE Advanced Fluid Mechanics: Bernoulli, Rotating Fluids & Buoyancy",
  "readTime": "7 min read",
  "quickSummary": "Fluid Mechanics in JEE Advanced tests far more than P = ρgh and A₁v₁ = A₂v₂. IIT papers love combining fluids with Mechanics: rotating U-tubes, parabolic free surfaces, water-jet recoil forces on sliding tanks, and submerged blocks oscillating in SHM.",
  "sections": [
    {
      "heading": "Why Fluid Mechanics Connects Mechanics and Thermodynamics in JEE Advanced",
      "paragraphs": [
        "Fluid Mechanics sits right at the crossroads of Newton's Laws, Rotational Motion, SHM, and Energy Conservation. A single comprehension paragraph in JEE Advanced Paper 2 often tests Hydrostatic Torque, Bernoulli Efflux, and Surface Tension together.",
        "Keep track of your reference frame! When a fluid container accelerates or rotates, always include pseudo-force (ma or mω²r) to define the 'effective gravity' g_eff⃗."
      ],
      "table": {
        "caption": "Fluid Statics vs Fluid Dynamics Core Frameworks",
        "headers": [
          "Regime",
          "Governing Principle",
          "Classic JEE Advanced Twist"
        ],
        "rows": [
          [
            "Accelerated Tank (a)",
            "Free surface ⊥ g_eff⃗ = g⃗ - a⃗",
            "tanθ = a / g; pressure rises along -g_eff⃗"
          ],
          [
            "Rotating Cylinder (ω)",
            "Parabolic surface y = ω²r² / (2g)",
            "Volume of paraboloid = ½ × enclosing cylinder"
          ],
          [
            "Bernoulli Streamline",
            "P + ½ρv² + ρgh = Constant",
            "Applies ONLY along a streamline for ideal, incompressible, steady flow"
          ],
          [
            "Torricelli Efflux",
            "v = √(2gh) (when A_hole << A_tank)",
            "Horizontal recoil force F = ρ a v² = 2 ρ a g h"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Advanced Thermodynamics Problem-Solving Guide",
        "href": "/jee-advanced-thermodynamics-problem-solving-guide"
      }
    },
    {
      "heading": "Accelerated & Rotating Fluids: The Effective Gravity Shortcut",
      "paragraphs": [
        "In a tank accelerating horizontally at 'a', the free surface tilts backward at angle θ where tanθ = a/g, and isobars (lines of constant pressure) run strictly parallel to that tilted surface.",
        "In a vertical cylinder rotating at angular velocity ω, centrifugal pseudo-force pushes fluid outward, sculpting the free surface into a paraboloid: y = (ω² r²) / (2g)."
      ],
      "formulaBox": {
        "label": "Rotating Fluid Pressure & Paraboloid Volume",
        "formula": "P(r) = P₀ + ½ ρ ω² r²   |   V_paraboloid = ½ π R² H",
        "example": "Because a paraboloid has exactly HALF the volume of its enclosing cylinder (πR²H), the center liquid drops by H/2 while the wall liquid rises by H/2 until overflow!"
      }
    },
    {
      "heading": "Bernoulli's Equation Traps: Large Orifice & Water-Jet Recoil Force",
      "paragraphs": [
        "Almost every student memorizes v = √(2gh) for efflux speed. In JEE Advanced, if the hole area 'a' is NOT negligible compared to tank area 'A' (say a = A/3), the top surface speed v₁ = (a/A)v₂ cannot be ignored!",
        "Using Continuity + Bernoulli gives the exact efflux speed: v₂ = √[ 2gh / (1 - (a/A)²) ]."
      ],
      "bullets": [
        {
          "lead": "Time to Empty a Tank",
          "text": "T = (A/a) √(2/g) [√H₁ - √H₂] when a << A."
        },
        {
          "lead": "Recoil Thrust on Tank",
          "text": "Water exiting at speed v exerts horizontal thrust F = (dm/dt)v = ρ a v² = 2 ρ a g h (notice the factor of 2!)."
        },
        {
          "lead": "Layered Immiscible Liquids",
          "text": "Never use √(2gh) directly when oil floats above water! Convert upper oil pressure into an equivalent water height h_eq = (ρ_oil / ρ_water) h_oil."
        }
      ]
    },
    {
      "heading": "Buoyancy in Accelerated Frames & Submerged SHM Oscillations",
      "paragraphs": [
        "Buoyant force is simply the net pressure force from the surrounding fluid: F_B = V_submerged · ρ_fluid · g_eff (where g_eff = g ± a in an accelerating lift!).",
        "Consequently, if a cork floats in a bucket inside a freely falling elevator (g_eff = 0), Buoyancy vanishes completely to ZERO!"
      ],
      "table": {
        "caption": "Buoyancy & Surface Tension Quick Reference",
        "headers": [
          "Scenario",
          "Exact Formula",
          "Key Physical Insight"
        ],
        "rows": [
          [
            "Block oscillating at liquid surface",
            "ω = √(ρ_L A g / M)",
            "Time period T = 2π √(h_submerged / g)"
          ],
          [
            "Excess pressure in Soap Bubble",
            "ΔP = 4T / R",
            "Two air-liquid surfaces (4T/R); liquid drop = 2T/R"
          ],
          [
            "Coalescing two soap bubbles (isothermal)",
            "R_net = √(R₁² + R₂²) (in vacuum)",
            "With P_atm outside, conserve nRT = P₀V + (4T/R)V"
          ],
          [
            "Capillary rise in tube of insufficient length",
            "h' R' = h R = 2T / (ρg)",
            "Water never overflows; meniscus flattens (R' increases)"
          ]
        ]
      }
    },
    {
      "heading": "Viscosity, Terminal Velocity & Poiseuille's Law",
      "paragraphs": [
        "For a sphere of radius r and density ρ falling through a viscous fluid of density σ and viscosity η, balancing Weight = Buoyancy + Stokes Drag (6πηrv) gives Terminal Velocity v_T = [2 r² (ρ - σ) g] / (9 η).",
        "Notice the r² scaling: if 8 identical tiny raindrops coalesce into 1 big drop, radius doubles (r' = 2r), so terminal velocity quadruples (v' = 4 v_T)!"
      ],
      "mustRead": {
        "label": "JEE Advanced Rotational Dynamics & Angular Momentum",
        "href": "/jee-advanced-rotational-dynamics-angular-momentum"
      }
    },
    {
      "heading": "3-Day JEE Advanced Fluid Mechanics Sprint",
      "paragraphs": [
        "Practice drawing clean Free Body Diagrams of fluid elements and checking whether area ratio (a/A)² is negligible.",
        "Book a free 1:1 strategy call on Mentskool to review multi-concept Physics problems with an IITian mentor."
      ],
      "table": {
        "caption": "3-Day Fluid Mechanics Practice Schedule",
        "headers": [
          "Day",
          "Focus",
          "Goal"
        ],
        "rows": [
          [
            "Day 1",
            "Hydrostatics, Accelerated & Rotating Tanks",
            "15 problems with torque on dams/gates"
          ],
          [
            "Day 2",
            "Bernoulli, Large Orifice & Recoil Thrust",
            "15 JEE Advanced efflux & siphon problems"
          ],
          [
            "Day 3",
            "Surface Tension, Capillary & Viscosity",
            "15 bubbles + Stokes terminal velocity PYQs"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "When does Torricelli's formula v = √(2gh) fail in JEE Advanced?",
      "answer": "It fails when the hole area 'a' is comparable to tank area 'A' (use √[2gh / (1 - (a/A)²)]), or when two immiscible liquids of different densities are layered."
    },
    {
      "question": "What is the shape of a rotating liquid surface?",
      "answer": "A paraboloid given by y = (ω² r²) / (2g), whose volume equals half the volume of its enclosing cylinder."
    },
    {
      "question": "What happens to Buoyant force inside a freely falling elevator?",
      "answer": "Effective gravity g_eff = g - g = 0, so pressure gradient vanishes and Buoyant force drops to zero."
    },
    {
      "question": "What is the horizontal recoil force from a water jet exiting a tank?",
      "answer": "F = ρ a v² = 2 ρ a g h (twice the hydrostatic force ρ a g h on a closed plug of area a)."
    },
    {
      "question": "Does water overflow from a capillary tube shorter than the equilibrium rise height?",
      "answer": "No! The meniscus radius of curvature R' increases (flattens) so that h' cosθ' adjusts without overflowing."
    },
    {
      "question": "Why is excess pressure 4T/R in a soap bubble vs 2T/R in a water drop?",
      "answer": "A soap bubble has two spherical air-liquid interfaces (inner and outer), whereas a liquid drop in air has only one."
    },
    {
      "question": "How does terminal velocity scale with sphere radius?",
      "answer": "Terminal velocity scales as r² (v_T ∝ r²)."
    },
    {
      "question": "Can Bernoulli's equation be applied across a viscous or turbulent pipe?",
      "answer": "No! Ideal Bernoulli's equation requires steady, incompressible, non-viscous (inviscid), and irrotational flow along a streamline."
    },
    {
      "question": "What is the time period of vertical oscillation of a floating cylinder?",
      "answer": "T = 2π √(h_submerged / g) = 2π √(M / (ρ_liquid A g))."
    },
    {
      "question": "How can Mentskool help with JEE Advanced Physics?",
      "answer": "Mentskool pairs you 1:1 with top IIT rankers who walk through multi-concept Mechanics + Fluids setups and audit your mock errors."
    }
  ],
  "relatedGuides": [
    {
      "label": "JEE Advanced Rotational Dynamics",
      "href": "/jee-advanced-rotational-dynamics-angular-momentum",
      "tag": "Mechanics"
    },
    {
      "label": "JEE Advanced Thermodynamics Guide",
      "href": "/jee-advanced-thermodynamics-problem-solving-guide",
      "tag": "Thermal"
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
