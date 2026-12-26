import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-physics-wave-optics-interference-diffraction",
  "breadcrumbLabel": "Wave Optics YDSE & Diffraction",
  "examFocus": "NEET",
  "metaTitle": "NEET Physics Wave Optics: YDSE, Interference & Diffraction",
  "metaDescription": "Master YDSE fringe width, intensity ratio Imax/Imin, single-slit diffraction, and Malus law polarization for NEET Physics.",
  "keywords": [
    "NEET wave optics",
    "YDSE formula NEET",
    "diffraction vs interference"
  ],
  "h1": "NEET Physics Wave Optics: YDSE, Interference & Diffraction",
  "readTime": "3 min read",
  "quickSummary": "Wave Optics questions in NEET follow predictable patterns: YDSE fringe width in water or with a glass slab, intensity ratio Imax/Imin, and single-slit central maximum width.",
  "sections": [
    {
      "heading": "1. YDSE Interference vs Single-Slit Diffraction",
      "paragraphs": [
        "Always distinguish Young's Double Slit Experiment (equal-width bright/dark fringes) from Single-Slit Diffraction (central bright fringe is twice as wide as secondary maxima).",
        "Also watch the condition for minima vs maxima carefully—they are swapped between interference and diffraction!"
      ],
      "table": {
        "headers": [
          "Concept",
          "Exact Formula",
          "Key NEET Exam Point"
        ],
        "rows": [
          [
            "Resultant Intensity",
            "I = I1 + I2 + 2*sqrt(I1*I2)*cos(phi)",
            "For equal I0: I = 4*I0*cos^2(phi/2)"
          ],
          [
            "Imax / Imin Ratio",
            "(sqrt(I1)+sqrt(I2))^2 / (sqrt(I1)-sqrt(I2))^2",
            "Same as (a1+a2)^2 / (a1-a2)^2"
          ],
          [
            "YDSE Fringe Width (beta)",
            "beta = lambda * D / d",
            "In medium n: beta' = beta / n"
          ],
          [
            "Single-Slit 1st Minimum",
            "a * sin(theta) = lambda",
            "Central max angular width = 2*lambda / a"
          ],
          [
            "Malus Law & Brewster",
            "I = I0 * cos^2(theta) | tan(i_p) = n",
            "Unpolarized through 1st polaroid -> I0/2"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Physics Attempt Strategy",
        "href": "/neet-physics-attempt-strategy-skip-or-guess"
      }
    },
    {
      "heading": "2. Glass Slab Shift & White Light YDSE",
      "paragraphs": [
        "Inserting a thin glass slab of thickness t and refractive index n in front of one slit shifts the entire fringe pattern by Delta_y = (n - 1)*t * D / d toward that slit, without changing fringe width.",
        "With white light in YDSE, the central fringe is white, followed by violet closest and red farthest."
      ],
      "formulaBox": {
        "label": "Intensity & Slit Width Relation",
        "formula": "I proportional to (Slit Width w) proportional to (Amplitude a)^2",
        "example": "If slit widths are in ratio 1:9, amplitude ratio is 1:3, so Imax/Imin = (3+1)^2 / (3-1)^2 = 16/4 = 4:1."
      },
      "bullets": [
        {
          "lead": "Coherent Sources",
          "text": "Must have constant phase difference and identical frequency; two independent bulbs are never coherent."
        },
        {
          "lead": "Refractive Index Effect",
          "text": "Submerging YDSE apparatus in water (n = 4/3) shrinks fringe width beta to 3/4 of its air value."
        },
        {
          "lead": "Diffraction vs Interference",
          "text": "In diffraction, path difference a*sin(theta) = n*lambda gives MINIMA, whereas in YDSE d*sin(theta) = n*lambda gives MAXIMA."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What happens to YDSE fringe width if the apparatus is dipped in water?",
      "answer": "Wavelength decreases by factor n, so fringe width beta decreases to beta/n."
    },
    {
      "question": "How wide is the central maximum in single-slit diffraction?",
      "answer": "Linear width of the central maximum is 2*lambda*D/a, which is double the width of any secondary maximum."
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
      "href": "/mentors"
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
