import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-vector-algebra-cross-product-applications",
  "breadcrumbLabel": "Vector Cross Product Applications",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Vector Algebra",
  "metaDescription": "Master JEE Main Vector Algebra cross product applications: triangle/parallelogram area, Lagrange's identity, scalar/vector triple products, and solving vector equations.",
  "keywords": [
    "JEE Main vector algebra cross product",
    "Lagrange identity vectors JEE",
    "vector triple product BAC CAB rule",
    "scalar triple product tetrahedron volume",
    "vectors JEE Main shortcuts"
  ],
  "h1": "JEE Main Vector Algebra: Cross Product & Triple Product Applications",
  "readTime": "7 min read",
  "quickSummary": "Vector Algebra is a guaranteed +8 mark pillar in JEE Main. Almost every tough vector question tests three core tools: Lagrange's Identity linking dot and cross products, area/volume via triple products, and solving unknown vector equations like r⃗ × a⃗ = b⃗ using a single cross-product trick.",
  "sections": [
    {
      "heading": "Why Cross Product & Triple Products Dominate JEE Main Vectors",
      "paragraphs": [
        "Basic dot product (a⃗ · b⃗ = |a||b| cosθ) is rarely tested alone anymore. NTA combines cross products with unknown vector magnitudes, unit vector constraints, and 3D tetrahedron geometry.",
        "Mastering the exact algebraic bridge between dot and cross products lets you solve 90% of JEE Main vector questions in under 60 seconds."
      ],
      "table": {
        "caption": "Core Cross Product Geometric Applications",
        "headers": [
          "Geometric Quantity",
          "Exact Vector Formula",
          "Key Reminder"
        ],
        "rows": [
          [
            "Area of Triangle (sides a⃗, b⃗)",
            "½ |a⃗ × b⃗|",
            "With vertices A, B, C: ½ |AB⃗ × AC⃗|"
          ],
          [
            "Area of Parallelogram (diagonals d₁⃗, d₂⃗)",
            "½ |d₁⃗ × d₂⃗|",
            "With adjacent sides a⃗, b⃗: |a⃗ × b⃗| (no ½!)"
          ],
          [
            "Unit Vector ⊥ to both a⃗ and b⃗",
            "± (a⃗ × b⃗) / |a⃗ × b⃗|",
            "Always include ± unless direction is fixed"
          ],
          [
            "Volume of Parallelepiped",
            "| [a⃗ b⃗ c⃗] |",
            "Absolute value of 3×3 determinant"
          ],
          [
            "Volume of Tetrahedron",
            "(1/6) | [a⃗ b⃗ c⃗] |",
            "With 4 vertices A, B, C, D: (1/6) |[AB⃗ AC⃗ AD⃗]|"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Main 3D Geometry: Direction Cosines & 90-Second Shortcuts",
        "href": "/jee-main-3d-geometry-direction-cosines-shortcuts"
      }
    },
    {
      "heading": "Lagrange's Identity: The Fastest Way to Convert |a⃗ × b⃗| to Dot Products",
      "paragraphs": [
        "Whenever a question gives |a⃗ × b⃗| alongside |a⃗|, |b⃗|, or a⃗ · b⃗, never compute 3×3 components if vectors aren't given in î, ĵ, k̂! Apply Lagrange's Identity immediately."
      ],
      "formulaBox": {
        "label": "Lagrange's Identity",
        "formula": "|a⃗ × b⃗|² + (a⃗ · b⃗)² = |a⃗|² |b⃗|²",
        "example": "If |a⃗| = 3, |b⃗| = 4, and |a⃗ × b⃗| = 6, then (a⃗ · b⃗)² = 9×16 - 36 = 108 → |a⃗ · b⃗| = 6√3 in 10 seconds!"
      },
      "bullets": [
        {
          "lead": "Unit Vector Cross Norm",
          "text": "For any unit vector r̂, |r̂ × î|² + |r̂ × ĵ|² + |r̂ × k̂|² = 2 always!"
        },
        {
          "lead": "Dot Norm Sum",
          "text": "Similarly, (r̂ · î)² + (r̂ · ĵ)² + (r̂ · k̂)² = |r̂|² = 1."
        }
      ]
    },
    {
      "heading": "Vector Triple Product: The BAC - CAB Rule (Watch Parentheses!)",
      "paragraphs": [
        "Vector triple product is NOT associative: a⃗ × (b⃗ × c⃗) ≠ (a⃗ × b⃗) × c⃗. Always memorize the 'Middle Minus Outer' (BAC - CAB) expansion relative to the vector outside the bracket."
      ],
      "formulaBox": {
        "label": "BAC - CAB Expansion",
        "formula": "a⃗ × (b⃗ × c⃗) = (a⃗ · c⃗) b⃗ - (a⃗ · b⃗) c⃗",
        "example": "Notice a⃗ × (b⃗ × c⃗) is a linear combination of b⃗ and c⃗ — meaning it ALWAYS lies in the plane of b⃗ and c⃗ and is perpendicular to a⃗!"
      },
      "table": {
        "caption": "Scalar vs Vector Triple Product Comparison",
        "headers": [
          "Property",
          "Scalar Triple Product [a⃗ b⃗ c⃗]",
          "Vector Triple Product a⃗ × (b⃗ × c⃗)"
        ],
        "rows": [
          [
            "Output Type",
            "Scalar number",
            "Vector lying in plane of b⃗ & c⃗"
          ],
          [
            "Cyclic Shift",
            "[a⃗ b⃗ c⃗] = [b⃗ c⃗ a⃗] = [c⃗ a⃗ b⃗]",
            "NOT cyclic; brackets decide plane"
          ],
          [
            "Zero Condition",
            "Zero if any two are parallel or all 3 coplanar",
            "Zero if b⃗ ∥ c⃗ or a⃗ ⊥ plane(b⃗, c⃗)"
          ],
          [
            "Special Identity",
            "[a⃗+b⃗  b⃗+c⃗  c⃗+a⃗] = 2 [a⃗ b⃗ c⃗]",
            "a⃗×(b⃗×c⃗) + b⃗×(c⃗×a⃗) + c⃗×(a⃗×b⃗) = 0⃗"
          ]
        ]
      }
    },
    {
      "heading": "Solving Vector Equations Like r⃗ × a⃗ = b⃗ (The 2-Step Trick)",
      "paragraphs": [
        "JEE Main regularly asks you to find an unknown vector r⃗ satisfying r⃗ × a⃗ = b⃗ along with an extra dot condition like r⃗ · c⃗ = d (where a⃗ · c⃗ ≠ 0).",
        "Never assume r⃗ = x î + y ĵ + z k̂ and solve 3 simultaneous equations! Instead, take the cross product of the entire equation with c⃗ from the left: c⃗ × (r⃗ × a⃗) = c⃗ × b⃗."
      ],
      "bullets": [
        {
          "lead": "Step 1 — Cross with c⃗",
          "text": "Expand c⃗ × (r⃗ × a⃗) = (c⃗ · a⃗)r⃗ - (c⃗ · r⃗)a⃗ = c⃗ × b⃗."
        },
        {
          "lead": "Step 2 — Substitute r⃗ · c⃗ = d",
          "text": "Rearrange directly to get r⃗ = (d·a⃗ + c⃗ × b⃗) / (c⃗ · a⃗) in 20 seconds!"
        }
      ],
      "mustRead": {
        "label": "JEE Main Matrices & Determinants: Fastest 60-Second Shortcuts",
        "href": "/jee-main-matrices-determinants-fastest-approach"
      }
    },
    {
      "heading": "4-Vector Scalar & Vector Products (Important Check)",
      "paragraphs": [
        "Note that while Scalar Triple Product was trimmed in some textbook summaries, JEE Main still frequently tests cross-product expansions and Lagrange-style 4-vector dot identities like (a⃗ × b⃗) · (c⃗ × d⃗).",
        "Write it cleanly as a 2×2 determinant of dot products: (a⃗·c⃗)(b⃗·d⃗) - (a⃗·d⃗)(b⃗·c⃗)."
      ]
    },
    {
      "heading": "Exam Execution & Practice Plan",
      "paragraphs": [
        "Whenever a vector problem looks abstract with 3–4 arbitrary vectors a⃗, b⃗, c⃗, check if you can assign simple coordinate axes (e.g., a⃗ = î, b⃗ = ĵ) to test MCQ options quickly.",
        "Book a free 1:1 strategy call on Mentskool to have an IITian mentor audit your Vector & 3D speed."
      ],
      "table": {
        "caption": "2-Day Vector Cross Product Sprint",
        "headers": [
          "Day",
          "Drill Set",
          "Target Speed"
        ],
        "rows": [
          [
            "Day 1",
            "Lagrange's Identity, Area & [a⃗ b⃗ c⃗] determinants",
            "15 PYQs in 20 mins"
          ],
          [
            "Day 2",
            "BAC - CAB & Solving r⃗ × a⃗ = b⃗ vector equations",
            "15 PYQs in 22 mins"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "How many questions come from Vector Algebra in JEE Main?",
      "answer": "Vector Algebra consistently delivers 1 to 2 direct questions (4–8 marks), and combines with 3D Geometry for 12–16 marks total."
    },
    {
      "question": "What is Lagrange's Identity in Vectors?",
      "answer": "|a⃗ × b⃗|² + (a⃗ · b⃗)² = |a⃗|² |b⃗|², allowing instant conversion between cross product magnitude and dot product."
    },
    {
      "question": "What is the BAC - CAB formula for Vector Triple Product?",
      "answer": "a⃗ × (b⃗ × c⃗) = (a⃗ · c⃗)b⃗ - (a⃗ · b⃗)c⃗."
    },
    {
      "question": "What is the area of a parallelogram with diagonals d₁⃗ and d₂⃗?",
      "answer": "Area = ½ |d₁⃗ × d₂⃗| (note the factor of ½ for diagonals, whereas adjacent sides use |a⃗ × b⃗| without ½)."
    },
    {
      "question": "How do you check if three vectors are coplanar?",
      "answer": "Three vectors a⃗, b⃗, c⃗ are coplanar if and only if their scalar triple product [a⃗ b⃗ c⃗] = 0."
    },
    {
      "question": "What is the value of [a⃗ + b⃗  b⃗ + c⃗  c⃗ + a⃗]?",
      "answer": "It always equals 2 [a⃗ b⃗ c⃗], whereas [a⃗ - b⃗  b⃗ - c⃗  c⃗ - a⃗] always equals 0."
    },
    {
      "question": "How do you solve r⃗ × a⃗ = b⃗ given r⃗ · c⃗ = d?",
      "answer": "Take cross product with c⃗ on both sides and expand via BAC - CAB to isolate r⃗ = (d·a⃗ + c⃗ × b⃗) / (c⃗ · a⃗)."
    },
    {
      "question": "What is the volume of a tetrahedron with coterminous edges a⃗, b⃗, c⃗?",
      "answer": "Volume = (1/6) | [a⃗ b⃗ c⃗] |."
    },
    {
      "question": "What is |r̂ × î|² + |r̂ × ĵ|² + |r̂ × k̂|² for a unit vector r̂?",
      "answer": "It always equals 2."
    },
    {
      "question": "How can Mentskool help improve my JEE Maths score?",
      "answer": "Mentskool pairs you 1:1 with verified IIT rankers who audit your mock rough sheets weekly and teach fast algebraic/vector shortcuts."
    }
  ],
  "relatedGuides": [
    {
      "label": "3D Geometry 90-Second Shortcuts",
      "href": "/jee-main-3d-geometry-direction-cosines-shortcuts",
      "tag": "3D"
    },
    {
      "label": "Complex Numbers Geometry Approach",
      "href": "/jee-advanced-complex-numbers-geometry-approach",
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
      "label": "NTA JEE Main Official Portal (Information Bulletin & Syllabus)",
      "url": "https://jeemain.nta.nic.in/",
      "note": "Download the official JEE Main bulletin, syllabus PDF, city slip, and admit card directly from NTA."
    },
    {
      "label": "NTA Official Public Notices & Calendars",
      "url": "https://nta.ac.in/",
      "note": "Official exam schedule circulars and updates."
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
