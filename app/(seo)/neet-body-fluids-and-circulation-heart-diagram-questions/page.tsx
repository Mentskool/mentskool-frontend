import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-body-fluids-and-circulation-heart-diagram-questions",
  "breadcrumbLabel": "Heart Diagram & Circulation NEET",
  "examFocus": "NEET",
  "metaTitle": "NEET Body Fluids & Circulation",
  "metaDescription": "Master NEET Body Fluids & Circulation (8–12 marks). Covers WBC % table, ABO/Rh compatibility, Cardiac Cycle 0.8s, ECG P-QRS-T waves, and Double Circulation.",
  "keywords": [
    "NEET body fluids and circulation heart diagram",
    "ECG P QRS T waves NEET",
    "WBC percentage neutrophil eosinophil basophil",
    "erythroblastosis fetalis Rh NEET",
    "cardiac cycle 0.8 seconds NEET"
  ],
  "h1": "NEET Body Fluids & Circulation: Heart Diagram, ECG & Blood Groups",
  "readTime": "5 min read",
  "quickSummary": "Body Fluids and Circulation consistently delivers 2 to 3 Zoology questions (8 to 12 marks) in NEET. Nearly every question tests four exact NCERT visuals and tables: Formed Elements (WBC % & functions), ABO/Rh Donor Compatibility, the 0.8-second Cardiac Cycle, and P-QRS-T ECG wave events.",
  "sections": [
    {
      "heading": "WBCs & Blood Formed Elements: The Exact Percentage Table",
      "paragraphs": [
        "NTA frequently asks you to arrange Leucocytes (WBCs) in descending order of abundance or match each cell to its exact immune function.",
        "Use the classic descending mnemonic 'Never Let Monkeys Eat Bananas': Neutrophils (60–65%) > Lymphocytes (20–25%) > Monocytes (6–8%) > Eosinophils (2–3%) > Basophils (0.5–1%)."
      ],
      "table": {
        "caption": "Formed Elements & WBC Functions (NCERT Exact)",
        "headers": [
          "Cell Type",
          "% of Total WBCs / Count",
          "Key Function Tested in NEET"
        ],
        "rows": [
          [
            "Erythrocytes (RBCs)",
            "5 – 5.5 million / mm³",
            "Biconcave, enucleated in mammals; 120-day lifespan; destroyed in Spleen (graveyard)"
          ],
          [
            "Neutrophils",
            "60 – 65%",
            "Most abundant WBC; Phagocytic defense"
          ],
          [
            "Lymphocytes (B & T)",
            "20 – 25%",
            "Responsible for immune responses of the body"
          ],
          [
            "Monocytes",
            "6 – 8%",
            "Phagocytic cells that destroy foreign organisms"
          ],
          [
            "Eosinophils",
            "2 – 3%",
            "Resist infections & associated with ALLERGIC reactions"
          ],
          [
            "Basophils",
            "0.5 – 1% (Least)",
            "Secrete Histamine, Serotonin, Heparin (inflammatory reactions)"
          ],
          [
            "Platelets (Thrombocytes)",
            "1.5 – 3.5 lakh / mm³",
            "Produced by Megakaryocytes in bone marrow; essential for clotting"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Human Physiology Most Important Topics (Mark-Wise)",
        "href": "/neet-human-physiology-most-important-topics-mark-wise"
      }
    },
    {
      "heading": "ABO & Rh Incompatibility (Erythroblastosis Fetalis)",
      "paragraphs": [
        "Remember: Blood Group O lacks both A and B antigens on RBCs (Universal Donor), while Blood Group AB lacks both anti-A and anti-B antibodies in plasma (Universal Recipient).",
        "In Rh incompatibility (Erythroblastosis fetalis): an Rh-NEGATIVE mother carrying an Rh-POSITIVE fetus is usually safe during the 1st pregnancy, because maternal and fetal blood are separated by the placenta. At delivery, fetal Rh+ blood can sensitize the mother to form anti-Rh antibodies, threatening the 2nd Rh+ pregnancy unless treated with anti-Rh antibodies right after the 1st birth!"
      ]
    },
    {
      "heading": "Heart Conducting System & Cardiac Cycle (0.8 Seconds)",
      "paragraphs": [
        "Human heart is myogenic (auto-excitable). The nodal pathway runs strictly in order: SA Node (pacemaker, 70–75 action potentials/min) → AV Node → AV Bundle (Bundle of His) → Left & Right Bundle Branches → Purkinje Fibres.",
        "During each 0.8-second Cardiac Cycle, every ventricle pumps ~70 mL (Stroke Volume)."
      ],
      "formulaBox": {
        "label": "Cardiac Output Formula",
        "formula": "Cardiac Output = Stroke Volume × Heart Rate",
        "example": "70 mL × 72 beats/min = 5,040 mL/min (~5 Liters/minute). Athletes have higher stroke volume, so resting heart rate is lower!"
      },
      "bullets": [
        {
          "lead": "First Heart Sound (LUB)",
          "text": "Closure of Tricuspid and Bicuspid (Mitral) valves at start of ventricular systole."
        },
        {
          "lead": "Second Heart Sound (DUB)",
          "text": "Closure of Semilunar valves (Pulmonary & Aortic) at start of ventricular diastole."
        }
      ]
    },
    {
      "heading": "Decoding the Standard ECG (P, QRS, T Waves)",
      "paragraphs": [
        "An Electrocardiograph records electrical activity of the heart using 3 standard leads (left wrist, right wrist, left ankle). Never confuse electrical depolarization with mechanical contraction!"
      ],
      "table": {
        "caption": "ECG Wave Components & Clinical Meaning",
        "headers": [
          "ECG Wave",
          "Electrical Event",
          "Mechanical Link"
        ],
        "rows": [
          [
            "P-wave",
            "Depolarization (excitation) of Atria",
            "Leads to contraction of both atria"
          ],
          [
            "QRS Complex",
            "Depolarization of Ventricles",
            "Initiates ventricular contraction (marks systole start; counting QRS gives Heart Rate)"
          ],
          [
            "T-wave",
            "Repolarization of Ventricles",
            "Return from excited to normal state; end of T-wave marks end of systole"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Excretory System & Nephron Diagram Guide",
        "href": "/neet-excretory-system-nephron-diagram-based-scoring"
      }
    }
  ],
  "faqs": [
    {
      "question": "Which WBC is most abundant and which is least abundant?",
      "answer": "Neutrophils (60–65%) are the most abundant WBCs, whereas Basophils (0.5–1%) are the least abundant."
    },
    {
      "question": "What does the T-wave in an ECG represent?",
      "answer": "The T-wave represents ventricular repolarization (return of ventricles from excited to normal state); the end of the T-wave marks the end of ventricular systole."
    },
    {
      "question": "Which heart valve closure produces the 'LUB' sound?",
      "answer": "Closure of the Tricuspid and Bicuspid (Mitral) valves produces the first heart sound (LUB)."
    },
    {
      "question": "Why is Erythroblastosis fetalis dangerous mainly in the second pregnancy?",
      "answer": "During the 1st delivery of an Rh+ baby to an Rh- mother, fetal blood can enter maternal circulation, causing the mother to build anti-Rh antibodies that attack a subsequent Rh+ fetus."
    },
    {
      "question": "What is the role of Basophils vs Eosinophils?",
      "answer": "Basophils secrete histamine, serotonin, and heparin (inflammatory reactions). Eosinophils resist infections and are associated with allergic reactions."
    },
    {
      "question": "What is the Cardiac Output of a normal human?",
      "answer": "Approximately 5,000 mL (5 Liters) per minute (70 mL stroke volume × 72 beats/min)."
    },
    {
      "question": "Which protein in plasma is needed for blood clotting?",
      "answer": "Fibrinogen (converted into insoluble Fibrin threads by Thrombin in the presence of Ca²⁺ ions)."
    },
    {
      "question": "What is the difference between Blood Plasma and Serum?",
      "answer": "Serum is simply Blood Plasma minus clotting factors."
    },
    {
      "question": "Where is the SA Node (Pacemaker) located?",
      "answer": "In the right upper corner of the right atrium."
    },
    {
      "question": "How can Mentskool help me score 350+ in NEET Biology?",
      "answer": "Mentskool AIIMS/GMC mentors walk you through NCERT Physiology diagrams and weekly mock error audits 1-on-1."
    }
  ],
  "relatedGuides": [
    {
      "label": "Human Physiology Mark-Wise Guide",
      "href": "/neet-human-physiology-most-important-topics-mark-wise",
      "tag": "Zoology"
    },
    {
      "label": "Excretory System & Nephron",
      "href": "/neet-excretory-system-nephron-diagram-based-scoring",
      "tag": "Physiology"
    },
    {
      "label": "Breathing & Spirometry Data",
      "href": "/neet-breathing-and-exchange-of-gases-spirometry-data",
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
