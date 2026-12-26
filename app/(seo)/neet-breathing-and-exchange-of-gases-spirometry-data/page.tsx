import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-breathing-and-exchange-of-gases-spirometry-data",
  "breadcrumbLabel": "Spirometry & Breathing Data NEET",
  "examFocus": "NEET",
  "metaTitle": "NEET Breathing & Exchange of Gases",
  "metaDescription": "Master NEET Breathing & Exchange of Gases (8–12 marks). Memorize TV/IRV/ERV/RV values, Capacity formulas (VC, FRC, TLC), Partial Pressures, and Hb-O₂ dissociation curve shifts.",
  "keywords": [
    "NEET breathing and exchange of gases spirometry",
    "respiratory volumes capacities formulas NEET",
    "oxygen hemoglobin dissociation curve Bohr shift",
    "partial pressure pO2 pCO2 table NCERT",
    "NEET zoology breathing"
  ],
  "h1": "NEET Breathing & Exchange of Gases: Spirometry Data & Gas Exchange",
  "readTime": "5 min read",
  "quickSummary": "Breathing and Exchange of Gases consistently yields 2 to 3 Zoology questions (8 to 12 marks) in NEET. Every year, NTA tests three exact anchors: Spirometry Lung Volumes & Capacities, the pO₂/pCO₂ mmHg Partial Pressure table, and right/left shifts of the Oxygen-Hemoglobin dissociation curve.",
  "sections": [
    {
      "heading": "Respiratory Volumes & Capacities (Complete Spirometry Table)",
      "paragraphs": [
        "Remember that Residual Volume (RV) CANNOT be measured directly by a simple spirometer—meaning Functional Residual Capacity (FRC) and Total Lung Capacity (TLC) also cannot be measured by simple spirometry!"
      ],
      "table": {
        "caption": "NCERT Respiratory Volumes & Capacities (Must-Know Numbers)",
        "headers": [
          "Volume / Capacity",
          "Exact NCERT Value",
          "Formula / Definition"
        ],
        "rows": [
          [
            "Tidal Volume (TV)",
            "500 mL",
            "Normal quiet breath (~6,000–8,000 mL/min)"
          ],
          [
            "Inspiratory Reserve Volume (IRV)",
            "2,500 – 3,000 mL",
            "Additional forcible inspiration beyond TV"
          ],
          [
            "Expiratory Reserve Volume (ERV)",
            "1,000 – 1,100 mL",
            "Additional forcible expiration beyond TV"
          ],
          [
            "Residual Volume (RV)",
            "1,100 – 1,200 mL",
            "Air remaining even after forcible expiration"
          ],
          [
            "Inspiratory Capacity (IC)",
            "~3,000 – 3,500 mL",
            "TV + IRV"
          ],
          [
            "Expiratory Capacity (EC)",
            "~1,500 – 1,600 mL",
            "TV + ERV"
          ],
          [
            "Functional Residual Capacity (FRC)",
            "~2,100 – 2,300 mL",
            "ERV + RV"
          ],
          [
            "Vital Capacity (VC)",
            "~4,000 – 4,600 mL",
            "ERV + TV + IRV"
          ],
          [
            "Total Lung Capacity (TLC)",
            "~5,100 – 5,800 mL",
            "RV + ERV + TV + IRV (or VC + RV)"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Human Physiology Most Important Topics (Mark-Wise)",
        "href": "/neet-human-physiology-most-important-topics-mark-wise"
      }
    },
    {
      "heading": "Partial Pressures (mm Hg) & Diffusion Membrane",
      "paragraphs": [
        "Gases diffuse strictly from high partial pressure to low partial pressure. Notice CO₂ solubility is 20–25 times higher than O₂, making CO₂ diffuse vastly faster per mm Hg difference."
      ],
      "table": {
        "caption": "Partial Pressure Table (in mm Hg) — NCERT Exact",
        "headers": [
          "Gas",
          "Atmospheric Air",
          "Alveoli",
          "Deoxygenated Blood",
          "Oxygenated Blood",
          "Tissues"
        ],
        "rows": [
          [
            "pO₂",
            "159",
            "104",
            "40",
            "95",
            "40"
          ],
          [
            "pCO₂",
            "0.3",
            "40",
            "45",
            "40",
            "45"
          ]
        ]
      }
    },
    {
      "heading": "Oxygen-Hemoglobin Dissociation Curve & CO₂ Transport",
      "paragraphs": [
        "O₂ transport: 97% via RBC Oxyhemoglobin (each Hb carries max 4 O₂ molecules), 3% dissolved in plasma. CO₂ transport: ~70% as Bicarbonate (HCO₃⁻ via Carbonic Anhydrase inside RBCs!), 20–25% as Carbamino-hemoglobin, and 7% dissolved in plasma."
      ],
      "bullets": [
        {
          "lead": "Right Shift (Unloading at Tissues)",
          "text": "Triggered by LOW pO₂, HIGH pCO₂, HIGH H⁺ (low pH), HIGH Temperature."
        },
        {
          "lead": "Left Shift (Loading at Alveoli)",
          "text": "Triggered by HIGH pO₂, LOW pCO₂, LOW H⁺ (high pH), LOW Temperature."
        },
        {
          "lead": "Pneumotaxic Center (Pons)",
          "text": "Moderates Respiratory Rhythm Center in Medulla by reducing duration of inspiration."
        }
      ]
    },
    {
      "heading": "Quick Summary: Everything You Need to Remember About Spirometry & Breathing Data NEET",
      "paragraphs": [
        "Keep your preparation simple and consistent. Focus on understanding the core rules in Spirometry & Breathing Data NEET, testing yourself under timed conditions, and fixing small calculation or reading slips early.",
        "Whenever you feel stuck or unsure about your next step, talk directly to a verified senior on Mentskool for free — 15 minutes of honest clarity can save months of wasted effort."
      ],
      "bullets": [
        {
          "lead": "Focus on Active Recall",
          "text": "Testing beats re-reading every time."
        },
        {
          "lead": "Protect Accuracy",
          "text": "Eliminating -1 negative marks is the fastest way to jump 20–40 marks."
        },
        {
          "lead": "Stay Consistent",
          "text": "Small daily progress compounds into top-1% ranks."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which respiratory volume cannot be measured using a simple spirometer?",
      "answer": "Residual Volume (RV = 1100–1200 mL), and consequently FRC and TLC, cannot be measured by simple spirometry."
    },
    {
      "question": "What is the formula for Vital Capacity (VC)?",
      "answer": "VC = ERV + TV + IRV (or TLC - RV)."
    },
    {
      "question": "How much CO₂ is transported as Bicarbonate?",
      "answer": "Approximately 70% of CO₂ is transported in the form of bicarbonate (HCO₃⁻) ions."
    },
    {
      "question": "What are the pO₂ and pCO₂ values in Alveoli vs Deoxygenated blood?",
      "answer": "In Alveoli: pO₂ = 104 mm Hg, pCO₂ = 40 mm Hg. In Deoxygenated blood: pO₂ = 40 mm Hg, pCO₂ = 45 mm Hg."
    },
    {
      "question": "What shifts the Oxygen-Hemoglobin dissociation curve to the right?",
      "answer": "High pCO₂, high H⁺ (low pH), and high temperature (promoting oxygen release at tissues)."
    },
    {
      "question": "Where is the Respiratory Rhythm Center located?",
      "answer": "In the Medulla region of the brain (moderated by the Pneumotaxic center in the Pons)."
    },
    {
      "question": "What are the three layers of the diffusion membrane?",
      "answer": "Thin squamous epithelium of alveoli, endothelium of alveolar capillaries, and the basement substance between them (total thickness < 1 mm)."
    },
    {
      "question": "What is Emphysema and its primary cause?",
      "answer": "A chronic disorder where alveolar walls are damaged, decreasing respiratory surface; cigarette smoking is a major cause."
    },
    {
      "question": "How much O₂ does 100 mL of oxygenated blood deliver to tissues under normal conditions?",
      "answer": "Every 100 mL of oxygenated blood delivers around 5 mL of O₂ to tissues under normal physiological conditions."
    },
    {
      "question": "How can Mentskool help me master NEET Zoology?",
      "answer": "Mentskool AIIMS/GMC mentors walk you through NCERT Physiology tables and weekly mock audits 1-on-1."
    }
  ],
  "relatedGuides": [
    {
      "label": "Body Fluids & ECG Guide",
      "href": "/neet-body-fluids-and-circulation-heart-diagram-questions",
      "tag": "Physiology"
    },
    {
      "label": "Human Physiology Mark-Wise",
      "href": "/neet-human-physiology-most-important-topics-mark-wise",
      "tag": "Zoology"
    },
    {
      "label": "Excretory System & Nephron",
      "href": "/neet-excretory-system-nephron-diagram-based-scoring",
      "tag": "Physiology"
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
