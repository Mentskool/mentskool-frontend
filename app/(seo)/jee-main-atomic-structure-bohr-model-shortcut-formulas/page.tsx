import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-atomic-structure-bohr-model-shortcut-formulas",
  "breadcrumbLabel": "Atomic Structure Bohr Shortcuts",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Atomic Structure",
  "metaDescription": "Solve JEE Main Atomic Structure numericals in 30 seconds. Master Bohr radius/velocity/energy scaling, Rydberg spectral lines n(n-1)/2, de Broglie, and Radial/Angular nodes.",
  "keywords": [
    "JEE Main atomic structure formulas",
    "Bohr model shortcut formulas JEE",
    "number of spectral lines n(n-1)/2",
    "radial angular nodes formula JEE"
  ],
  "h1": "JEE Main Atomic Structure: Bohr Model & Quantum Shortcut Formulas",
  "readTime": "4 min read",
  "quickSummary": "Atomic Structure overlaps heavily with Modern Physics in JEE Main—giving you a massive 2-for-1 return across Physics and Chemistry! Memorizing the exact Z and n scaling laws for Bohr orbits plus node formulas turns multi-line derivations into 15-second mental math.",
  "sections": [
    {
      "heading": "Bohr Model Scaling Laws & Quantum Node Formulas",
      "paragraphs": [
        "Never plug in m_e, e, h, and ε₀ during the exam! Anchor everything to Hydrogen ground state (n = 1, Z = 1) constants."
      ],
      "table": {
        "caption": "Bohr Atom & Quantum Orbital Master Formulas",
        "headers": [
          "Quantity",
          "Exact Scaling Formula",
          "Hydrogen Ground State (n=1, Z=1)"
        ],
        "rows": [
          [
            "Orbit Radius (r_n)",
            "0.529 × (n² / Z) Å",
            "0.529 Å"
          ],
          [
            "Electron Velocity (v_n)",
            "2.18 × 10⁶ × (Z / n) m/s",
            "c / 137"
          ],
          [
            "Total Energy (E_n)",
            "-13.6 × (Z² / n²) eV/atom",
            "-13.6 eV (KE = +13.6, PE = -27.2)"
          ],
          [
            "Time Period (T_n)",
            "∝ n³ / Z²",
            "Frequency f_n ∝ Z² / n³"
          ],
          [
            "Radial & Angular Nodes",
            "Radial = n - l - 1 | Angular = l",
            "Total Nodes = n - 1 (independent of l!)"
          ]
        ]
      },
      "mustRead": {
        "label": "Modern Physics Photoelectric Effect Numericals",
        "href": "/jee-main-modern-physics-photoelectric-effect-numericals"
      }
    },
    {
      "heading": "Spectral Lines & Photoelectric/de Broglie Bridge",
      "paragraphs": [
        "When an electron de-excites from level n₂ to n₁ in a sample of many atoms, maximum distinct spectral lines = Δn(Δn + 1)/2 where Δn = n₂ - n₁. For a SINGLE atom, maximum lines = n₂ - n₁!"
      ],
      "formulaBox": {
        "label": "Rydberg Wavelength Shortcut",
        "formula": "1 / λ = R_H Z² (1/n₁² - 1/n₂²)   where 1/R_H ≈ 91.2 nm (912 Å)",
        "example": "Lyman series limit (n₁=1, n₂=∞) for H has λ = 91.2 nm; Balmer H_α (3→2) has λ = 656 nm."
      },
      "bullets": [
        {
          "lead": "Single Atom vs Sample Trap",
          "text": "Always check if the question says 'a single hydrogen atom' (max = n₂ - n₁) or 'a sample of H atoms' (max = Δn(Δn+1)/2)."
        },
        {
          "lead": "Psi² vs Radial Probability",
          "text": "For 1s orbital, Ψ² is maximum AT the nucleus (r=0), whereas 4πr²Ψ²dr peaks at r = a₀ (0.529 Å)!"
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What is the relation between Kinetic Energy, Potential Energy, and Total Energy in a Bohr orbit?",
      "answer": "TE = -KE = PE / 2 (so if Total Energy is -3.4 eV, KE = +3.4 eV and PE = -6.8 eV)."
    },
    {
      "question": "How many radial and angular nodes does a 3p orbital have?",
      "answer": "n = 3, l = 1 → Radial nodes = 3 - 1 - 1 = 1; Angular nodes = l = 1; Total nodes = 2."
    },
    {
      "question": "How many spectral lines are emitted when 1 single H-atom jumps from n=4 to n=1?",
      "answer": "Maximum 3 lines (4→3→2→1) for a single atom, versus 6 lines for a large sample of atoms."
    },
    {
      "question": "What is the minimum uncertainty in Δx · Δp?",
      "answer": "Δx · Δp ≥ h / (4π)."
    },
    {
      "question": "Does Bohr's model apply to multi-electron atoms like Helium (He)?",
      "answer": "No! Bohr's model applies strictly to single-electron species (H, He⁺, Li²⁺, Be³⁺)."
    },
    {
      "question": "How can Mentskool help with JEE Physics & Physical Chemistry?",
      "answer": "Mentskool IITian mentors audit your mock calculation speed and provide compact formula cards."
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
