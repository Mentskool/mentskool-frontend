import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-chemistry-coordination-compounds-isomerism-types",
  "breadcrumbLabel": "Coordination Compounds Isomerism",
  "examFocus": "NEET",
  "metaTitle": "NEET Chemistry Coordination Compounds: Isomerism & CFT Guide",
  "metaDescription": "Master structural and stereoisomerism in coordination compounds, IUPAC naming, VBT hybridization, and CFT splitting for NEET.",
  "keywords": [
    "NEET coordination compounds",
    "coordination isomerism NEET",
    "CFT splitting NEET"
  ],
  "h1": "NEET Chemistry Coordination Compounds: Isomerism & CFT Guide",
  "readTime": "3 min read",
  "quickSummary": "Coordination Compounds is the highest-weightage Inorganic Chemistry chapter in NEET (2 to 3 questions). Master structural isomerism, cis-trans/optical counts, and Crystal Field Theory cleanly.",
  "sections": [
    {
      "heading": "1. Structural & Stereoisomerism Quick Reference",
      "paragraphs": [
        "In NEET Chemistry, isomerism questions test whether you can spot linkage (ambidentate ligands like NO2-, SCN-, CN-), ionization, hydrate/solvate, and coordination isomerism.",
        "For stereoisomerism, square planar [Ma2b2] shows 2 geometrical isomers (cis and trans) and NO optical isomerism because of the molecular plane of symmetry."
      ],
      "table": {
        "headers": [
          "Complex Type",
          "Geometrical Isomers",
          "Optical Isomers",
          "Total Stereoisomers"
        ],
        "rows": [
          [
            "[Ma4b2] or [Ma2b4]",
            "2 (cis, trans)",
            "0",
            "2"
          ],
          [
            "[Ma3b3] (Octahedral)",
            "2 (fac, mer)",
            "0",
            "2"
          ],
          [
            "[M(AA)2 a2]",
            "2 (cis, trans)",
            "cis is optically active (2)",
            "3"
          ],
          [
            "[M(AA)3]",
            "0",
            "2 (d and l)",
            "2"
          ],
          [
            "[Mabcd] (Square planar)",
            "3",
            "0 (plane of symmetry)",
            "3"
          ]
        ]
      },
      "mustRead": {
        "label": "NCERT Line-by-Line Habit for NEET",
        "href": "/how-to-build-ncert-line-by-line-reading-habit-neet"
      }
    },
    {
      "heading": "2. VBT Hybridization & CFT Spectrochemical Series",
      "paragraphs": [
        "Strong field ligands (CO, CN-, en, NH3) pair electrons in 3d orbitals, forming inner-orbital d2sp3 (octahedral) or dsp2 (square planar) low-spin complexes.",
        "Remember the spectrochemical series order: I- < Br- < SCN- < Cl- < F- < OH- < C2O4^2- < H2O < NCS- < edta^4- < NH3 < en < CN- < CO."
      ],
      "formulaBox": {
        "label": "Spin-Only Magnetic Moment Formula",
        "formula": "mu = sqrt(n * (n + 2)) BM  (n = number of unpaired electrons)",
        "example": "If n = 4 unpaired electrons (high-spin d6 like [Fe(H2O)6]2+), mu = sqrt(4*6) = sqrt(24) = 4.90 BM."
      },
      "bullets": [
        {
          "lead": "Ambidentate Ligands",
          "text": "NO2- (N or O), SCN- (S or N), CN- (C or N) produce linkage isomerism."
        },
        {
          "lead": "Tetrahedral Splitting",
          "text": "Delta_t = (4/9) * Delta_o; tetrahedral complexes are almost always high spin."
        },
        {
          "lead": "EDTA4- Denticity",
          "text": "Hexadentate ligand (2 N + 4 O donors), forms stable 5-membered chelate rings."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Why do square planar complexes not show optical isomerism?",
      "answer": "All four ligands and the central metal lie in a single plane, giving a plane of symmetry that makes the molecule achiral."
    },
    {
      "question": "Which isomer of [Co(en)2Cl2]+ is optically active?",
      "answer": "Only the cis isomer is optically active (exists as d and l forms); the trans isomer has a plane of symmetry."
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
