import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-3d-geometry-direction-cosines-shortcuts",
  "breadcrumbLabel": "3D Geometry 90-Second Shortcuts",
  "examFocus": "JEE",
  "metaTitle": "JEE Main 3D Geometry: Direction Cosines, Shortest Distance ",
  "metaDescription": "Solve JEE Main 3D Geometry questions (8–12 marks) in under 90 seconds. Master shortest distance between skew lines, foot of perpendicular, and image of a point formulas.",
  "keywords": [
    "JEE Main 3D geometry shortcuts",
    "shortest distance skew lines formula JEE",
    "foot of perpendicular 3D line JEE",
    "direction cosines direction ratios JEE",
    "3D geometry 90 seconds"
  ],
  "h1": "JEE Main 3D Geometry: Direction Cosines & 90-Second Shortcuts",
  "readTime": "7 min read",
  "quickSummary": "Vectors and 3D Geometry together carry 12 to 16 marks in every single JEE Main shift—making them the #1 highest-scoring unit in JEE Maths! With planes trimmed in the rationalized JEE Main syllabus, NTA concentrates heavily on Skew Lines Shortest Distance, Foot of Perpendicular, Image of a Point, and Direction Cosines.",
  "sections": [
    {
      "heading": "Why 3D Geometry Is Guaranteed Easy Marks in JEE Main 2027",
      "paragraphs": [
        "Unlike Calculus or P&C where unseen twists can stall you, 3D Geometry questions in JEE Main follow 4 rigid numerical templates.",
        "Even better, after NTA trimmed Equation of a Plane from JEE Main, questions focus almost exclusively on Lines, Angles, Shortest Distance, and Projections—which take under 90 seconds with clean vector formulas."
      ],
      "table": {
        "caption": "Top 4 Most Repeated 3D Geometry Models in JEE Main",
        "headers": [
          "Question Model",
          "Frequency",
          "Avg Solve Time"
        ],
        "rows": [
          [
            "Shortest Distance Between Skew Lines",
            "Every Session (Multiple Shifts)",
            "60–75 Seconds"
          ],
          [
            "Foot of Perpendicular & Image of Point in Line",
            "Very High",
            "75–90 Seconds"
          ],
          [
            "Direction Cosines / Angle With Axes",
            "High",
            "30–45 Seconds"
          ],
          [
            "Intersection / Coplanarity of Two Lines",
            "Moderate",
            "45–60 Seconds"
          ]
        ]
      },
      "mustRead": {
        "label": "Vector Algebra Cross Product Applications in JEE Main",
        "href": "/jee-main-vector-algebra-cross-product-applications"
      }
    },
    {
      "heading": "Direction Cosines (l, m, n) vs Direction Ratios (a, b, c)",
      "paragraphs": [
        "Direction Cosines (l = cosα, m = cosβ, n = cosγ) are simply the components of the UNIT vector along a line. They always satisfy l² + m² + n² = 1.",
        "Never confuse Direction Ratios (any proportional numbers a, b, c) with Direction Cosines! To convert DRs to DCs, divide by √(a² + b² + c²)."
      ],
      "formulaBox": {
        "label": "Identity for sin²α + sin²β + sin²γ",
        "formula": "cos²α + cos²β + cos²γ = 1   ⇒   sin²α + sin²β + sin²γ = 2",
        "example": "If a line makes equal angles with all three coordinate axes, l = m = n = ±1/√3, and sin²α + sin²β + sin²γ = 2 immediately!"
      },
      "bullets": [
        {
          "lead": "Projection of Segment AB",
          "text": "Projection of AB on a line with DCs (l, m, n) is simply |l(x₂-x₁) + m(y₂-y₁) + n(z₂-z₁)|."
        },
        {
          "lead": "Check Unit Vector First",
          "text": "Always normalize DRs before computing projections."
        }
      ]
    },
    {
      "heading": "Shortest Distance Between Skew Lines vs Parallel Lines",
      "paragraphs": [
        "Roughly half of all 3D Geometry problems in recent JEE Main shifts ask for the shortest distance between two lines r = a₁ + λb₁ and r = a₂ + μb₂.",
        "CRITICAL TRAP: Always check whether b₁ and b₂ are parallel (b₁ = k·b₂) BEFORE applying the skew-line formula! If they are parallel, b₁ × b₂ = 0, giving 0/0!"
      ],
      "formulaBox": {
        "label": "Skew Lines vs Parallel Lines Distance",
        "formula": "Skew: d = | (a₂ - a₁) · (b₁ × b₂) | / |b₁ × b₂|   |   Parallel: d = | (a₂ - a₁) × b | / |b|",
        "example": "Notice that if the numerator (a₂ - a₁) · (b₁ × b₂) equals 0 (and lines aren't parallel), the two lines INTERSECT (distance = 0) and are Coplanar!"
      }
    },
    {
      "heading": "Foot of Perpendicular & Image of a Point in a Line (λ-Method)",
      "paragraphs": [
        "To find the foot of perpendicular M and mirror image P' of point P(x₁, y₁, z₁) in a line (x - x₀)/a = (y - y₀)/b = (z - z₀)/c = λ, follow this clean 3-step λ-method:"
      ],
      "bullets": [
        {
          "lead": "Step 1 — General Point M",
          "text": "Write M = (x₀ + aλ, y₀ + bλ, z₀ + cλ) in terms of a single parameter λ."
        },
        {
          "lead": "Step 2 — Dot Product = 0",
          "text": "Since PM is perpendicular to direction vector b⃗ = (a, b, c), set PM⃗ · b⃗ = 0 to solve for λ in one linear equation."
        },
        {
          "lead": "Step 3 — Midpoint for Image",
          "text": "Plug λ into M for the foot of perpendicular; for the mirror image P', use P' = 2M - P!"
        }
      ],
      "table": {
        "caption": "3D Geometry Mistake Prevention Table",
        "headers": [
          "Step",
          "Common Error",
          "Safe Verification"
        ],
        "rows": [
          [
            "Reading Line Equation",
            "Reads (2x - 4)/3 as DR = 3, point x₀ = 4",
            "Rewrite strictly as (x - 2)/(3/2) so coefficient of x, y, z is +1!"
          ],
          [
            "Parallel vs Skew Check",
            "Uses (a₂-a₁)·(b₁×b₂)/|b₁×b₂| on parallel lines",
            "Check ratio a₁/a₂ = b₁/b₂ = c₁/c₂ first"
          ],
          [
            "Image of Point",
            "Stops at Foot M instead of Image P'",
            "Always double M and subtract P: P' = 2M - P"
          ]
        ]
      }
    },
    {
      "heading": "Symmetric Line Normalization Trap (The 2x - 3 Trick)",
      "paragraphs": [
        "NTA loves hiding non-unit coefficients inside Cartesian line equations, such as (2x - 1)/3 = (3y + 2)/4 = (1 - z)/2.",
        "If you blindly read the direction ratios as (3, 4, 2), every single downstream calculation fails! Always rewrite every numerator so x, y, and z have coefficient +1: (x - ½)/(3/2) = (y + ⅔)/(4/3) = (z - 1)/(-2)."
      ],
      "mustRead": {
        "label": "JEE Main Conic Sections: Ellipse & Hyperbola Shortcuts",
        "href": "/jee-main-conic-sections-ellipse-hyperbola-shortcuts"
      }
    },
    {
      "heading": "3-Day Action Plan for 100% Accuracy in 3D Geometry",
      "paragraphs": [
        "3D Geometry is pure mechanical execution once your signs and line-normalization habits are clean. Practice 30 recent 2023–2026 JEE Main PYQs with a 90-second timer per question.",
        "Want an IITian mentor to audit your Maths mock speed and rough-sheet accuracy? Claim your free 1:1 strategy call on Mentskool today."
      ],
      "table": {
        "caption": "3-Day 3D Geometry Mastery Plan",
        "headers": [
          "Day",
          "Topic Focus",
          "Drill Goal"
        ],
        "rows": [
          [
            "Day 1",
            "DCs, DRs, Angle & Line Normalization",
            "15 problems with non-standard (2x-1) forms"
          ],
          [
            "Day 2",
            "Foot of Perpendicular, Image & Shortest Distance",
            "15 mixed skew + parallel distance PYQs"
          ],
          [
            "Day 3",
            "Mixed Vector-3D Timed Sprint",
            "20 PYQs in 28 minutes (95%+ accuracy)"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "How many questions come from 3D Geometry in JEE Main?",
      "answer": "Together with Vector Algebra, 3D Geometry contributes 3 to 4 questions (12 to 16 marks) in nearly every JEE Main shift."
    },
    {
      "question": "Is Equation of a Plane in the JEE Main 2027 syllabus?",
      "answer": "Plane equations were trimmed in NTA's rationalized JEE Main syllabus, shifting heavy emphasis onto 3D Lines, Shortest Distance, and Direction Cosines (though Planes remain in JEE Advanced)."
    },
    {
      "question": "What is the shortest distance between two skew lines?",
      "answer": "d = | (a₂ - a₁) · (b₁ × b₂) | / |b₁ × b₂|, where a₁, a₂ are points on the lines and b₁, b₂ are their direction vectors."
    },
    {
      "question": "What if two lines in 3D are parallel?",
      "answer": "Do not use the skew-line formula (which gives 0/0). Instead, use d = | (a₂ - a₁) × b | / |b|."
    },
    {
      "question": "How do you find the mirror image of a point in a 3D line?",
      "answer": "First find the foot of perpendicular M using the λ-parameter and PM⃗ · b⃗ = 0, then apply P' = 2M - P."
    },
    {
      "question": "What is the relation between direction cosines l, m, n?",
      "answer": "l² + m² + n² = 1, which also implies sin²α + sin²β + sin²γ = 2."
    },
    {
      "question": "What is the biggest trap when reading a Cartesian 3D line?",
      "answer": "Forgetting to normalize non-unit coefficients on x, y, or z (like 1 - z or 2x - 3) to +1 before reading the point and direction ratios."
    },
    {
      "question": "When are two 3D lines coplanar?",
      "answer": "Two lines are coplanar if they are either parallel OR they intersect (meaning (a₂ - a₁) · (b₁ × b₂) = 0)."
    },
    {
      "question": "Can I solve 3D Geometry problems using Vector Algebra?",
      "answer": "Yes! Writing points and lines in vector form (r = a + λb) makes dot and cross products much cleaner and less error-prone."
    },
    {
      "question": "How can Mentskool help improve my JEE Main Maths percentile?",
      "answer": "Mentskool IITian mentors conduct weekly 1:1 mock audits to fix arithmetic slips and help you lock high-yield chapters like Vectors & 3D."
    }
  ],
  "relatedGuides": [
    {
      "label": "Vector Cross Product Applications",
      "href": "/jee-main-vector-algebra-cross-product-applications",
      "tag": "Vectors"
    },
    {
      "label": "Conic Sections Shortcuts",
      "href": "/jee-main-conic-sections-ellipse-hyperbola-shortcuts",
      "tag": "Geometry"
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
