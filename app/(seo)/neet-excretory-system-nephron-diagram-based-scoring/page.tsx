import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-excretory-system-nephron-diagram-based-scoring",
  "breadcrumbLabel": "Nephron Diagram & Excretion NEET",
  "examFocus": "NEET",
  "metaTitle": "NEET Excretory System: Nephron Diagram, Loop of Henle ",
  "metaDescription": "Score 100% in NEET Excretory Products & Elimination. Master Cortical vs Juxtamedullary nephrons, PCT/Loop permeability, Counter-Current 300–1200 mOsmol/L, and RAAS vs ANF.",
  "keywords": [
    "NEET excretory system nephron diagram",
    "Loop of Henle permeability NEET",
    "counter current mechanism 300 1200 mOsmol",
    "RAAS vs ANF regulation NEET",
    "GFR 125 mL min NEET"
  ],
  "h1": "NEET Excretory System: Nephron Diagram & Counter-Current Scoring Guide",
  "readTime": "5 min read",
  "quickSummary": "Excretory Products and their Elimination yields 2 to 3 Zoology questions (8 to 12 marks) every year. Mastering the exact permeability of each nephron segment, the 300 → 1200 mOsmol/L Counter-Current gradient, and the tug-of-war between RAAS/ADH and ANF guarantees 100% accuracy.",
  "sections": [
    {
      "heading": "Nitrogenous Wastes: Ammonotelism vs Ureotelism vs Uricotelism",
      "paragraphs": [
        "Match-the-Following questions on excretory waste toxicity and water requirements appear frequently in NEET."
      ],
      "table": {
        "caption": "Excretory Products & NCERT Animal Examples",
        "headers": [
          "Mode",
          "Water Needed & Toxicity",
          "Exact NCERT Examples"
        ],
        "rows": [
          [
            "Ammonotelic (NH₃)",
            "Maximum water, Most toxic",
            "Many bony fishes, aquatic amphibians, aquatic insects"
          ],
          [
            "Ureotelic (Urea)",
            "Moderate water, Moderate",
            "Mammals, many terrestrial amphibians, marine fishes"
          ],
          [
            "Uricotelic (Uric Acid)",
            "Minimum water (pellet/paste), Least toxic",
            "Reptiles, birds, land snails, insects"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Human Physiology Most Important Topics (Mark-Wise)",
        "href": "/neet-human-physiology-most-important-topics-mark-wise"
      }
    },
    {
      "heading": "Glomerular Filtration Rate (GFR) & JGA Autoregulation",
      "paragraphs": [
        "On average, 1,100–1,200 mL of blood is filtered by the kidneys per minute (~1/5th of cardiac output). Podocytes in Bowman's capsule form filtration slits leaving virtually all plasma constituents EXCEPT proteins to pass into the lumen."
      ],
      "formulaBox": {
        "label": "Daily Filtration vs Urine Output",
        "formula": "GFR = 125 mL / min = 180 Liters / day   →   Actual Urine = ~1.5 Liters / day",
        "example": "Nearly 99% of the 180 L filtrate is reabsorbed by the renal tubules—meaning 70%–80% of electrolytes and water are reclaimed in PCT alone!"
      }
    },
    {
      "heading": "Nephron Segment Permeability & Counter-Current Mechanism",
      "paragraphs": [
        "The #1 diagram trap in NEET is swapping the permeability of the Descending Limb vs Ascending Limb of the Loop of Henle."
      ],
      "table": {
        "caption": "Nephron Segment Roles & Permeability Matrix",
        "headers": [
          "Segment",
          "Water Permeability",
          "Electrolyte Transport",
          "Key NCERT Function"
        ],
        "rows": [
          [
            "PCT (Brush border cuboidal)",
            "Permeable",
            "Active & Passive",
            "Reabsorbs 70–80% electrolytes/water; maintains pH via H⁺/NH₃ secretion"
          ],
          [
            "Descending Limb (Loop)",
            "PERMEABLE to H₂O",
            "Almost IMPERMEABLE",
            "Concentrates filtrate as it descends into 1200 mOsmol/L medulla"
          ],
          [
            "Ascending Limb (Loop)",
            "IMPERMEABLE to H₂O",
            "Permeable (NaCl out)",
            "Dilutes filtrate as NaCl moves out (passed to vasa recta)"
          ],
          [
            "DCT",
            "Conditional (ADH)",
            "Conditional (Aldosterone)",
            "Conditional Na⁺ & water reabsorption + K⁺/H⁺ secretion"
          ],
          [
            "Collecting Duct",
            "Permeable (ADH)",
            "Small Urea out",
            "Concentrates urine; returns small urea to medullary interstitium"
          ]
        ]
      }
    },
    {
      "heading": "RAAS, ADH (Vasopressin) vs ANF Regulation",
      "paragraphs": [
        "When blood volume or GFR drops, the Juxtaglomerular Apparatus (JGA) releases Renin: Angiotensinogen → Angiotensin I → Angiotensin II (powerful vasoconstrictor + stimulates Adrenal Cortex to release Aldosterone → Na⁺ & water reabsorption at DCT).",
        "In direct opposition, high blood flow to the heart atria triggers ANF (Atrial Natriuretic Factor), which causes vasodilation and LOWERS blood pressure—acting as a natural check on RAAS!"
      ],
      "mustRead": {
        "label": "Body Fluids & Circulation: Heart Diagram & ECG Waves",
        "href": "/neet-body-fluids-and-circulation-heart-diagram-questions"
      }
    }
  ],
  "faqs": [
    {
      "question": "What is the normal Glomerular Filtration Rate (GFR) in a healthy adult?",
      "answer": "About 125 mL per minute, which equals 180 liters per day."
    },
    {
      "question": "Which limb of the Loop of Henle is impermeable to water?",
      "answer": "The Ascending Limb is impermeable to water but allows transport of electrolytes actively or passively."
    },
    {
      "question": "What maintains the 300 to 1200 mOsmol/L medullary osmolarity gradient?",
      "answer": "The Counter-Current mechanism between the Loop of Henle and Vasa Recta, driven primarily by NaCl and Urea."
    },
    {
      "question": "How does ANF oppose the RAAS mechanism?",
      "answer": "ANF (released by heart atria) causes vasodilation and decreases blood pressure, acting as a negative check on RAAS."
    },
    {
      "question": "What is the difference between Cortical and Juxtamedullary nephrons?",
      "answer": "Cortical nephrons (~85%) have short Loops of Henle and almost no Vasa Recta. Juxtamedullary nephrons (~15%) have very long Loops of Henle plunging deep into the medulla with well-developed Vasa Recta."
    },
    {
      "question": "What is Uremia vs Renal Calculi vs Glomerulonephritis?",
      "answer": "Uremia = accumulation of urea in blood; Renal calculi = insoluble crystal stones (oxalates) in kidney; Glomerulonephritis = inflammation of glomeruli."
    },
    {
      "question": "Which epithelium lines the PCT?",
      "answer": "Simple cuboidal brush-border epithelium, which increases surface area for reabsorption."
    },
    {
      "question": "What is the excretory structure in Platyhelminthes vs Crustaceans?",
      "answer": "Platyhelminthes (Planaria) use Flame cells (protonephridia); Crustaceans (prawns) use Antennal glands / Green glands."
    },
    {
      "question": "What triggers ADH release from the neurohypophysis?",
      "answer": "Excessive loss of fluid from the body activates osmoreceptors, stimulating the hypothalamus to release ADH (Vasopressin) from the neurohypophysis."
    },
    {
      "question": "How can Mentskool help me master NEET Zoology?",
      "answer": "Mentskool AIIMS/GMC mentors walk you through NCERT Physiology diagrams and weekly mock error audits 1-on-1."
    }
  ],
  "relatedGuides": [
    {
      "label": "Body Fluids & ECG Guide",
      "href": "/neet-body-fluids-and-circulation-heart-diagram-questions",
      "tag": "Physiology"
    },
    {
      "label": "Neural Control & Brain Diagram",
      "href": "/neet-neural-control-and-coordination-brain-diagram",
      "tag": "Physiology"
    },
    {
      "label": "Human Physiology Mark-Wise",
      "href": "/neet-human-physiology-most-important-topics-mark-wise",
      "tag": "Zoology"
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
