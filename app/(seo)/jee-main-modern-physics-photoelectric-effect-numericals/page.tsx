import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-modern-physics-photoelectric-effect-numericals",
  "breadcrumbLabel": "Modern Physics Photoelectric Numericals",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Modern Physics",
  "metaDescription": "Solve JEE Main Photoelectric Effect numericals in 30 seconds using hc = 1240 eV·nm. Master stopping potential V_s graphs, saturation current, and radiation pressure.",
  "keywords": [
    "JEE Main photoelectric effect numericals",
    "hc 1240 eV nm shortcut JEE",
    "stopping potential graph slope JEE",
    "saturation current vs intensity",
    "modern physics JEE Main"
  ],
  "h1": "JEE Main Modern Physics: Photoelectric Effect Numericals & Shortcuts",
  "readTime": "5 min read",
  "quickSummary": "Modern Physics delivers 12 to 20 marks in nearly every JEE Main shift—and the Photoelectric Effect is its easiest +4 mark anchor. Using the single shortcut hc ≈ 1240 eV·nm (or 1242 eV·nm) eliminates all 10⁻³⁴ Planck constant arithmetic and solves stopping potential numericals in 20 seconds.",
  "sections": [
    {
      "heading": "The hc = 1240 eV·nm Shortcut (Zero 10⁻³⁴ Arithmetic)",
      "paragraphs": [
        "The #1 reason students waste time on Photoelectric Effect numericals is multiplying h = 6.63 × 10⁻³⁴ by c = 3 × 10⁸ and dividing by 1.6 × 10⁻¹⁹.",
        "Instead, memorize E (in eV) = 1240 / λ (in nm) (or 12400 / λ in Å)! Check if the question explicitly specifies 'Take hc = 1242 eV·nm' for clean integer division."
      ],
      "formulaBox": {
        "label": "Einstein's Photoelectric Equation (in eV)",
        "formula": "K_max = e V_s = (1240 / λ_nm) - φ_0   (Work Function in eV)",
        "example": "If light of λ = 310 nm hits a metal with work function φ₀ = 2.0 eV, photon energy = 1240 / 310 = 4.0 eV. Thus K_max = 4.0 - 2.0 = 2.0 eV, and Stopping Potential V_s = 2.0 V in 10 seconds!"
      },
      "mustRead": {
        "label": "JEE Main Physics Chapter-Wise Weightage (Last 3 Years)",
        "href": "/jee-main-physics-chapter-wise-weightage-last-3-years"
      }
    },
    {
      "heading": "Intensity vs Frequency: The Classic 4-Graph Trap",
      "paragraphs": [
        "NTA loves testing conceptual graphs comparing Photocurrent vs Collector Voltage across changing Intensity (I) and Frequency (ν)."
      ],
      "table": {
        "caption": "Effect of Changing Intensity vs Frequency (Above Threshold ν > ν₀)",
        "headers": [
          "Parameter Changed",
          "Saturation Photocurrent",
          "Stopping Potential (V_s) & K_max"
        ],
        "rows": [
          [
            "Increase Intensity (fixed ν)",
            "INCREASES linearly (more photons/sec)",
            "UNCHANGED (same energy per photon)"
          ],
          [
            "Increase Frequency (fixed power P)",
            "DECREASES slightly (fewer photons per Joule!)",
            "INCREASES linearly (slope = h/e)"
          ],
          [
            "Increase Frequency (fixed photon flux)",
            "UNCHANGED",
            "INCREASES linearly (V_s = (h/e)ν - φ₀/e)"
          ],
          [
            "Increase Collector Distance (point source)",
            "DECREASES as 1/d²",
            "UNCHANGED"
          ]
        ]
      },
      "bullets": [
        {
          "lead": "Universal V_s vs ν Slope",
          "text": "Every metal produces a parallel straight line with the EXACT SAME slope = h/e! Only the x-intercept (ν₀) and y-intercept (-φ₀/e) change."
        },
        {
          "lead": "Fixed Power Trap",
          "text": "Watch out! At constant Power P, higher frequency means fewer photons per second (N = P/hν), so saturation current actually DROPS!"
        }
      ]
    },
    {
      "heading": "Radiation Pressure & Photon Momentum Numericals",
      "paragraphs": [
        "Photoelectric questions frequently pair with Photon Force / Radiation Pressure on absorbing vs reflecting surfaces."
      ],
      "formulaBox": {
        "label": "Radiation Force at Normal Incidence",
        "formula": "Absorbing (a=1): F = P / c   |   Perfectly Reflecting (r=1): F = 2P / c",
        "example": "A 60 mW laser beam reflecting 100% off a mirror exerts F = 2(60 × 10⁻³) / (3 × 10⁸) = 4 × 10⁻¹⁰ N."
      }
    },
    {
      "heading": "de Broglie Wavelength of Photoelectrons",
      "paragraphs": [
        "Once you find K_max (in eV) from Einstein's equation, JEE Main often asks for the minimum de Broglie wavelength of the emitted electrons. Use the electron-specific shortcut: λ_min (in Å) = 12.27 / √(K_max in eV)."
      ],
      "mustRead": {
        "label": "JEE Main Semiconductor Devices Scoring Strategy",
        "href": "/jee-main-semiconductor-devices-scoring-strategy"
      }
    },
    {
      "heading": "2-Day Practice Plan for 100% Accuracy",
      "paragraphs": [
        "Modern Physics is the fastest scoring unit in JEE Physics. Book a free 1:1 strategy call on Mentskool to audit your Physics mock accuracy."
      ],
      "table": {
        "caption": "2-Day Photoelectric & Modern Physics Sprint",
        "headers": [
          "Day",
          "Focus",
          "Goal"
        ],
        "rows": [
          [
            "Day 1",
            "1240/λ numericals, de Broglie & Radiation Force",
            "20 JEE Main PYQs in 20 mins"
          ],
          [
            "Day 2",
            "Stopping potential graphs & threshold shifts",
            "15 conceptual & multi-statement PYQs"
          ]
        ]
      }
    }
  ],
  "faqs": [
    {
      "question": "What is the hc shortcut value for JEE Main Photoelectric Effect?",
      "answer": "Use hc ≈ 1240 eV·nm (or 12,400 eV·Å), unless the problem explicitly tells you to take 1242 eV·nm."
    },
    {
      "question": "Does increasing light intensity increase the kinetic energy of photoelectrons?",
      "answer": "No! Increasing intensity increases the number of photons (raising saturation current), while maximum kinetic energy depends strictly on frequency and work function."
    },
    {
      "question": "What is the slope of the Stopping Potential (V_s) vs Frequency (ν) graph?",
      "answer": "The slope is h/e, which is a universal constant identical for all metals."
    },
    {
      "question": "What happens to saturation current if frequency increases at constant beam power?",
      "answer": "Since N = P / (hν), increasing frequency at fixed power reduces the number of photons per second, slightly decreasing saturation current."
    },
    {
      "question": "What is the radiation force of a laser of power P on a perfectly reflecting mirror?",
      "answer": "F = 2P / c at normal incidence (and F = P / c for a perfectly absorbing black surface)."
    },
    {
      "question": "What is the de Broglie wavelength shortcut for an electron accelerated through V volts?",
      "answer": "λ (in Å) ≈ 12.27 / √V."
    },
    {
      "question": "Is Photoelectric Effect a classical wave phenomenon?",
      "answer": "No, classical wave theory failed to explain threshold frequency, instantaneous emission, and intensity-independent K_max."
    },
    {
      "question": "What is the minimum frequency needed for photoemission?",
      "answer": "Threshold frequency ν₀ = φ₀ / h, where φ₀ is the metal's work function."
    },
    {
      "question": "Can a single electron absorb two photons simultaneously in standard JEE problems?",
      "answer": "No, Einstein's photoelectric model assumes a one-to-one interaction between one photon and one electron."
    },
    {
      "question": "How can Mentskool help boost my JEE Physics score?",
      "answer": "Mentskool IITian mentors audit your calculation mistakes and help you lock high-ROI units like Modern Physics & Semiconductors."
    }
  ],
  "relatedGuides": [
    {
      "label": "Semiconductor Devices Strategy",
      "href": "/jee-main-semiconductor-devices-scoring-strategy",
      "tag": "Physics"
    },
    {
      "label": "JEE Main Physics Weightage",
      "href": "/jee-main-physics-chapter-wise-weightage-last-3-years",
      "tag": "Weightage"
    },
    {
      "label": "EMI Formula List JEE Main",
      "href": "/jee-main-electromagnetic-induction-formula-list",
      "tag": "Formulas"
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
