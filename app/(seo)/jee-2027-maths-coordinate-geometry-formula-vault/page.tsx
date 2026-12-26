import React from "react";
import type { Metadata } from "next";
import {
  BookCallPageTemplate,
  BookCallPageConfig,
} from "@/components/seo/BookCallPageTemplate";

export const metadata: Metadata = {
  "title": "JEE 2027 Coordinate Geometry Formula Vault & Conics Guide",
  "description": "Compact JEE 2027 Coordinate Geometry vault covering straight lines, circles, parabola, ellipse, and hyperbola equations with parametric unification rules.",
  "keywords": [
    "jee 2027 coordinate geometry formula vault",
    "conic sections formulas jee advanced",
    "straight lines and circles short notes jee",
    "parametric coordinates tricks conics",
    "coordinate geometry weightage jee main",
    "parabola ellipse hyperbola short notes"
  ],
  "alternates": {
    "canonical": "https://mentskool.com/jee-2027-maths-coordinate-geometry-formula-vault"
  },
  "openGraph": {
    "title": "JEE 2027 Coordinate Geometry Formula Vault & Conics Guide",
    "description": "Compact JEE 2027 Coordinate Geometry vault covering straight lines, circles, parabola, ellipse, and hyperbola equations with parametric unification rules.",
    "url": "https://mentskool.com/jee-2027-maths-coordinate-geometry-formula-vault",
    "siteName": "Mentskool",
    "images": [
      {
        "url": "https://mentskool.com/logo.png",
        "width": 1200,
        "height": 630,
        "alt": "JEE 2027 Coordinate Geometry Formula Vault: Straight Lines, Circles & Conics Deconstructed"
      }
    ]
  }
};

const config: BookCallPageConfig = {
  "slug": "jee-2027-maths-coordinate-geometry-formula-vault",
  "breadcrumbLabel": "Coordinate Geometry Formula Vault",
  "examFocus": "JEE",
  "metaTitle": "JEE 2027 Coordinate Geometry Formula Vault & Conics Guide",
  "metaDescription": "Compact JEE 2027 Coordinate Geometry vault covering straight lines, circles, parabola, ellipse, and hyperbola equations with parametric unification rules.",
  "keywords": [
    "jee 2027 coordinate geometry formula vault",
    "conic sections formulas jee advanced",
    "straight lines and circles short notes jee",
    "parametric coordinates tricks conics",
    "coordinate geometry weightage jee main",
    "parabola ellipse hyperbola short notes"
  ],
  "badgeText": "Mathematics Mastery • Conics & Lines",
  "h1Prefix": "JEE 2027 Coordinate Geometry Formula Vault:",
  "h1Highlight": "Straight Lines, Circles & Conics Deconstructed",
  "heroDescription": "Coordinate Geometry contributes 25% to 30% of Class 11 Mathematics marks in JEE. Memorizing 80 tangent and normal equations without geometric intuition causes severe calculation errors. Learn the parametric unification method that simplifies all conic sections.",
  "serviceTitle": "1:1 Coordinate Geometry Problem Deconstruction Session",
  "serviceDescription": "Solve tough tangent, chord of contact, and normal problems live with an IITian mentor using parametric coordinates and homothety shortcuts.",
  "quickStats": [
    {
      "label": "Shift Yield",
      "value": "3–4 Qs",
      "hint": "Recurring JEE Main range"
    },
    {
      "label": "Core Curves",
      "value": "4 Conics",
      "hint": "Circle, Parabola, Ellipse, Hyperbola"
    },
    {
      "label": "Spine",
      "value": "Parametric",
      "hint": "Replaces messy x-y systems"
    },
    {
      "label": "Top Traps",
      "value": "Sign + e",
      "hint": "Check eccentricity & shifted centre"
    }
  ],
  "overviewHeading": "Compressing Coordinate Geometry Around One Parametric Spine",
  "overviewIntro": "Instead of cramming 80 scattered formulas, organize lines by perpendicular projection, circles by centre-radius geometry, and conics by focus-directrix eccentricity (PS = e·PM)—putting the entire chapter on two reconstructible sheets.",
  "overviewPoints": [
    {
      "title": "Line Essentials",
      "detail": "Distance, parallel gap, foot/image projection, and pencil L₁ + λL₂ = 0 solve most triangle stems."
    },
    {
      "title": "Circle Core",
      "detail": "Centre (−g,−f), radius √(g²+f²−c), orthogonality 2g₁g₂+2f₁f₂ = c₁+c₂, radical axis S₁−S₂ = 0."
    },
    {
      "title": "Eccentricity Scale",
      "detail": "Circle e=0, Parabola e=1, Ellipse 0<e<1, Hyperbola e>1, Rectangular e=√2."
    },
    {
      "title": "Syllabus Note",
      "detail": "Dedicated tangent/normal items were trimmed for Mains; verify jeemain.nta.nic.in and keep for Advanced."
    }
  ],
  "timelinePhases": [],
  "comparisonTitle": "",
  "comparisonSubtitle": "",
  "comparisonRows": [],
  "sections": [
    {
      "heading": "Lines & Circles: Projection, Family & Orthogonality",
      "subheading": "Zero-error core formulas without heavy expansion",
      "paragraphs": [
        "For Ax+By+C=0 and point (x₁, y₁): perpendicular distance equals |Ax₁ + By₁ + C| ÷ √(A² + B²); parallel gap equals |C₁ − C₂| ÷ √(A² + B²) after equalizing A and B coefficients; foot (k = 1) and mirror image (k = 2) follow (x − x₁)/A = (y − y₁)/B = −k(Ax₁ + By₁ + C) ÷ (A² + B²). Worked check: foot of (2, 3) on x + y − 1 = 0 puts k = 1 → (x − 2)/1 = (y − 3)/1 = −4/2 = −2 → (0, 1).",
        "Circle x² + y² + 2gx + 2fy + c = 0 gives centre (−g, −f), radius √(g² + f² − c) (requiring positive radicand for real circles), and parametric point (h + r cos θ, k + r sin θ). Normalize leading x² and y² coefficients to 1 first; common chord or radical axis equals S₁ − S₂ = 0, and orthogonality requires 2g₁g₂ + 2f₁f₂ = c₁ + c₂."
      ],
      "keyTakeaways": [
        {
          "title": "Bisector Sign Check",
          "detail": "Force C₁,C₂>0; a₁a₂+b₁b₂>0 tags the obtuse bisector '+' branch."
        },
        {
          "title": "Tangency Shortcut",
          "detail": "Set perpendicular distance d=r instead of expanding quadratic discriminants."
        }
      ]
    },
    {
      "heading": "Conics Side by Side: Parabola, Ellipse & Hyperbola",
      "subheading": "Standard equations, latus rectum, and parametric forms",
      "paragraphs": [
        "Parabola y²=4ax: focus (a,0), directrix x=−a, LR=4a, point (at²,2at), focal distance a(1+t²), focal chord t₁t₂=−1 with length a(t+1/t)² ≥ 4a and 1/SP+1/SQ=1/a.",
        "Ellipse x²/a²+y²/b²=1 (a>b): b²=a²(1−e²), foci (±ae,0), LR=2b²/a, (a·cosθ, b·sinθ), PS+PS′=2a. Hyperbola x²/a²−y²/b²=1: b²=a²(e²−1), LR=2b²/a, (a·secθ, b·tanθ), |PS−PS′|=2a, conjugate 1/e₁²+1/e₂²=1."
      ],
      "keyTakeaways": [
        {
          "title": "Shifted Origin",
          "detail": "Complete squares into X,Y first, solve cleanly, shift back solely if asking coordinates."
        },
        {
          "title": "Δ=0 Backup",
          "detail": "Substituting y=mx+c and setting Δ=0 derives tangency fast for Advanced crossover."
        }
      ]
    },
    {
      "heading": "Four Costly Mistakes & Sunday Table Drills",
      "subheading": "Converting formula recall into clean 3-minute solves",
      "paragraphs": [
        "Watch four classic slips: vertical ellipse (b>a swaps LR to 2a²/b), non-unit x² coefficient in circles, missing factor 2 in 2gx+2fy, and mixing raw versus eccentric ellipse angles. Always sketch a 1-inch figure first.",
        "Rebuild this 4-curve × 7-row sheet cold every Sunday for four weeks, then solve 10 recent 2024–2026 PYQs in 25 minutes."
      ],
      "keyTakeaways": [
        {
          "title": "Check Denominators",
          "detail": "Spot whether y² holds the bigger denominator before applying e or LR."
        },
        {
          "title": "Divide Leading 2",
          "detail": "Normalize 2x²+2y² to x²+y² immediately before reading g and f."
        }
      ]
    }
  ],
  "bookingSteps": [],
  "faqs": [
    {
      "question": "Which conic yields the most JEE Main questions recently?",
      "answer": "Circles paired with Straight Lines plus standard Parabola/Ellipse properties (eccentricity, LR, focal chords, area/locus) supply 3–4 items across shifts."
    },
    {
      "question": "Are tangents and normals removed from JEE Main 2027?",
      "answer": "Dedicated conic tangent/normal bullets were trimmed post-2024; verify jeemain.nta.nic.in. Keep d=r circle tangency and Advanced tangent geometry ready."
    },
    {
      "question": "Are director and auxiliary circle equations still useful?",
      "answer": "Auxiliary circle (x²+y²=a²) aids ellipse intuition constantly; director circle (x²+y²=a²+b² for ellipse) stays useful for Advanced sanity checks."
    },
    {
      "question": "How do I remember 1/e₁²+1/e₂²=1 effortlessly?",
      "answer": "Since e₁²=1+b²/a² and e₂²=1+a²/b², reciprocals sum over common denominator a²+b² directly to 1."
    }
  ],
  "relatedLinks": [
    {
      "label": "Book 1:1 Video Call Directory",
      "href": "/book-call"
    },
    {
      "label": "Free Mentorship Diagnostic Session",
      "href": "/free-mentorship-session"
    },
    {
      "label": "Verified IIT & Medical Mentors",
      "href": "/mentors"
    },
    {
      "label": "JEE & NEET Study Hour Calculator",
      "href": "/tools/jee-neet-daily-study-hour-calculator"
    }
  ]
};

export default function Page() {
  return <BookCallPageTemplate config={config} />;
}
