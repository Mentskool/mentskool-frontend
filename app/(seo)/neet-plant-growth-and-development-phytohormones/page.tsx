import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-plant-growth-and-development-phytohormones",
  "breadcrumbLabel": "Phytohormones Cheat Sheet",
  "examFocus": "NEET",
  "metaTitle": "NEET Plant Growth & Development: Phytohormones Master Table",
  "metaDescription": "Complete NEET Biology guide to Auxin, Gibberellin, Cytokinin, Ethylene, and ABA—discovery, bioassays, and physiological roles.",
  "keywords": [
    "NEET phytohormones",
    "plant growth regulators NEET",
    "auxin gibberellin cytokinin"
  ],
  "h1": "NEET Plant Growth & Development: Phytohormones Master Table",
  "readTime": "3 min read",
  "quickSummary": "Memorize all 5 Plant Growth Regulators (PGRs)—their discovery scientists, chemical nature, bioassays, and exact NCERT physiological functions—using one clean comparison table.",
  "sections": [
    {
      "heading": "1. Five PGRs: Chemical Nature, Discovery & Key NCERT Functions",
      "paragraphs": [
        "NTA tests Plant Growth and Development by mixing up discovery scientists (F.W. Went, E. Kurosawa, Skoog & Miller, Cousins) and contrasting hormone pairs like Auxin vs Cytokinin or Gibberellin vs ABA.",
        "Always separate the three growth promoters (Auxin, Gibberellin, Cytokinin) from the inhibitor (ABA) and the gaseous dual regulator (Ethylene)."
      ],
      "table": {
        "headers": [
          "Hormone",
          "Chemical Nature",
          "Key Scientist / Bioassay",
          "Top NCERT Functions"
        ],
        "rows": [
          [
            "Auxin (IAA, IBA, NAA)",
            "Indole compound",
            "F.W. Went (Avena curvature)",
            "Apical dominance, rooting in stem cuttings, xylem differentiation"
          ],
          [
            "Gibberellin (GA3)",
            "Terpene",
            "E. Kurosawa (Bakanae disease)",
            "Bolting in rosette plants, malting in brewing, increases sugarcane yield"
          ],
          [
            "Cytokinin (Kinetin, Zeatin)",
            "Adenine derivative",
            "Skoog & Miller (Tobacco callus)",
            "Overcomes apical dominance, delays senescence (Richmond-Lang)"
          ],
          [
            "Ethylene (C2H4)",
            "Gaseous hydrocarbon",
            "H.H. Cousins (Ripened oranges)",
            "Fruit ripening, triple response, female flowers in cucumber, sprouting"
          ],
          [
            "Abscisic Acid (ABA)",
            "Carotenoid derivative",
            "Stress hormone (3 inhibitors)",
            "Stomatal closure, seed dormancy, antagonizes GA"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Assertion-Reason Technique",
        "href": "/neet-assertion-reason-questions-solving-technique"
      }
    },
    {
      "heading": "2. High-Frequency NCERT Traps in PGRs",
      "paragraphs": [
        "Notice that 2,4-D is a synthetic auxin used to kill dicot weeds without harming monocot grass lawns.",
        "Ethylene promotes senescence and abscission, whereas Cytokinin delays leaf senescence by mobilizing nutrients."
      ],
      "formulaBox": {
        "label": "Apical Dominance Balance Rule",
        "formula": "High Auxin / Cytokinin Ratio -> Root initiation | Low Ratio -> Shoot proliferation",
        "example": "In tissue culture, high auxin promotes rooting while high cytokinin promotes lateral shoot growth and overcomes apical dominance."
      },
      "bullets": [
        {
          "lead": "Parthenocarpy",
          "text": "Auxin induces parthenocarpy in tomatoes; Gibberellin increases apple fruit length and grape stalk length."
        },
        {
          "lead": "GA vs ABA Antagonism",
          "text": "Gibberellins promote seed germination and alpha-amylase synthesis; ABA enforces dormancy."
        },
        {
          "lead": "Deleted Topics Check",
          "text": "Verify the latest NMC syllabus: Photoperiodism and Vernalisation status—still review core definitions quickly."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Which hormone is both a promoter and an inhibitor?",
      "answer": "Ethylene is classified under both groups in NCERT, though it largely acts as a growth inhibitor and ripening hormone."
    },
    {
      "question": "Which PGR is used to speed up malting in the brewing industry?",
      "answer": "Gibberellic acid (GA3) speeds up the malting process."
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
