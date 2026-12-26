import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-biodiversity-and-conservation-hotspots-data",
  "breadcrumbLabel": "NEET Biodiversity & Hotspots Data",
  "examFocus": "NEET",
  "metaTitle": "NEET Biodiversity & Conservation",
  "metaDescription": "Memorize every exact number in NEET Biodiversity & Conservation: 34 global hotspots, 3 Indian hotspots, Species-Area Z values, In-situ vs Ex-situ conservation, and IUCN stats.",
  "keywords": [
    "NEET biodiversity and conservation hotspots data",
    "biodiversity hotspots in India NEET",
    "species area relationship Z value NEET",
    "in situ vs ex situ conservation NEET",
    "evil quartet biodiversity NEET"
  ],
  "h1": "NEET Biodiversity & Conservation: Hotspots, Data & NCERT Tables",
  "readTime": "6 min read",
  "quickSummary": "Biodiversity and Conservation delivers 2 to 3 effortless Botany questions (8 to 12 marks) in every NEET exam. Almost every question tests exact NCERT numbers—like 34 global hotspots, 3 Indian hotspots, India's 8.1% global diversity share, and Species-Area Z slopes.",
  "sections": [
    {
      "heading": "Why Biodiversity Data Questions Are Guaranteed Free Marks",
      "paragraphs": [
        "Unlike Genetics or Plant Physiology, Biodiversity & Conservation has zero complex cycles or calculations.",
        "NTA lifts exact numbers, scientist names (Edward Wilson, Robert May, Alexander von Humboldt, Paul Ehrlich), and In-situ vs Ex-situ examples straight from NCERT."
      ],
      "table": {
        "caption": "Must-Know NCERT Global & Indian Biodiversity Numbers",
        "headers": [
          "Metric (NCERT Exact)",
          "Verified Figure",
          "Common Exam Trap"
        ],
        "rows": [
          [
            "Robert May's Global Species Estimate",
            "~7 Million",
            "Do NOT pick 20–50 million extreme guesses"
          ],
          [
            "Animals Share of Recorded Species",
            "> 70% (70% of animals = Insects)",
            "Plants (algae, fungi, bryo, gymno, angio) = ~22%"
          ],
          [
            "India's Land Area vs Species Share",
            "2.4% Land | 8.1% Diversity",
            "Makes India 1 of the 12 mega-diversity countries"
          ],
          [
            "Global Biodiversity Hotspots",
            "34 Hotspots (< 2% land area)",
            "Initially 25, later 9 added = 34 total"
          ],
          [
            "Hotspots Covering India",
            "3 Hotspots",
            "Western Ghats & Sri Lanka, Indo-Burma, Himalaya"
          ],
          [
            "India's Protected Areas (NCERT)",
            "14 Biosphere, 90 Nat. Parks, 448 Sanctuaries",
            "Remember these exact textbook numbers"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Ecology & Environment Last-Minute Revision (24–32 Marks)",
        "href": "/neet-ecology-and-environment-last-minute-revision"
      }
    },
    {
      "heading": "Species-Area Relationship (Alexander von Humboldt)",
      "paragraphs": [
        "Humboldt observed across South American jungles that species richness increases with explored area—but only up to a limit. On a normal plot, this forms a Rectangular Hyperbola; on a log-log scale, it becomes a Straight Line."
      ],
      "formulaBox": {
        "label": "Species-Area Log Equation",
        "formula": "log S = log C + Z log A   (where S = C A^Z)",
        "example": "For small regions, regression slope Z = 0.1 to 0.2 regardless of group. Across entire continents, Z jumps to 0.6–1.2 (and 1.15 for frugivorous birds & mammals in tropical forests)!"
      }
    },
    {
      "heading": "The Evil Quartet & Recent Extinctions",
      "paragraphs": [
        "Four major causes drive accelerated species extinctions—known as The Evil Quartet:"
      ],
      "bullets": [
        {
          "lead": "1. Habitat Loss & Fragmentation (#1 Cause)",
          "text": "Tropical rainforests once covered 14% of Earth's land; now they cover under 6% (Amazon rainforest = 'Lungs of the Planet' cleared for soya/cattle)."
        },
        {
          "lead": "2. Over-Exploitation",
          "text": "Steller's sea cow (Russia) and Passenger pigeon extinct in last 500 years due to human over-exploitation."
        },
        {
          "lead": "3. Alien Species Invasions",
          "text": "Nile perch in Lake Victoria wiped out 200+ Cichlid fish species; Carrot grass (Parthenium), Lantana, Water hyacinth (Eichhornia), and African catfish (Clarias gariepinus)."
        },
        {
          "lead": "4. Co-Extinctions",
          "text": "When a host fish goes extinct, its unique parasites go extinct; Obligatory plant-pollinator mutualism collapses together."
        }
      ]
    },
    {
      "heading": "In-Situ vs Ex-Situ Conservation (Zero Confusion Table)",
      "paragraphs": [
        "NTA tests In-situ (on-site) vs Ex-situ (off-site) conservation in almost every alternate NEET exam. Remember that Sacred Groves belong to IN-SITU, while Cryopreservation and Seed Banks belong to EX-SITU!"
      ],
      "table": {
        "caption": "In-Situ vs Ex-Situ Conservation Examples (NCERT)",
        "headers": [
          "Method Type",
          "Definition",
          "Exact NCERT Examples"
        ],
        "rows": [
          [
            "In-Situ (On-Site)",
            "Protecting the entire ecosystem & natural habitat",
            "National Parks, Wildlife Sanctuaries, Biosphere Reserves, Hotspots, Sacred Groves (Khasi/Jaintia, Aravalli, Western Ghats, Sarguja/Chanda/Bastar)"
          ],
          [
            "Ex-Situ (Off-Site)",
            "Removing threatened species to special care settings",
            "Zoological Parks, Botanical Gardens, Wildlife Safari Parks, Cryopreservation (-196°C liquid N₂), Seed Banks, Tissue Culture"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Biology Chapter-Wise Weightage (2024–2026)",
        "href": "/neet-biology-chapter-wise-weightage-2024-2025-2026"
      }
    }
  ],
  "faqs": [
    {
      "question": "How many biodiversity hotspots exist globally and in India?",
      "answer": "There are 34 biodiversity hotspots globally (covering <2% of Earth's land), of which 3 cover India: Western Ghats & Sri Lanka, Indo-Burma, and Himalaya."
    },
    {
      "question": "What is the value of Z in the Species-Area relationship?",
      "answer": "Z lies between 0.1 and 0.2 for small regions, and rises to 0.6–1.2 across entire continents (1.15 for frugivorous birds and mammals)."
    },
    {
      "question": "What is the #1 cause of biodiversity loss?",
      "answer": "Habitat loss and fragmentation."
    },
    {
      "question": "Are Sacred Groves in-situ or ex-situ conservation?",
      "answer": "In-situ! Key NCERT examples include Khasi & Jaintia Hills (Meghalaya), Aravalli Hills (Rajasthan), and Sarguja, Chanda & Bastar (MP)."
    },
    {
      "question": "What did David Tilman's outdoor plot experiments prove?",
      "answer": "Plots with more species showed less year-to-year variation in total biomass and higher productivity."
    },
    {
      "question": "What is Paul Ehrlich's Rivet Popper Hypothesis?",
      "answer": "It compares an ecosystem to an airplane and species to rivets; losing wing rivets (key species) threatens flight safety far more than losing seat rivets."
    },
    {
      "question": "Which alien fish threatens native Indian river catfishes?",
      "answer": "The African catfish (Clarias gariepinus) illegally introduced for aquaculture."
    },
    {
      "question": "When and where was the Earth Summit vs World Summit held?",
      "answer": "The Earth Summit was held in Rio de Janeiro (1992); the World Summit on Sustainable Development was held in Johannesburg (2002)."
    },
    {
      "question": "How many species of fungi vs angiosperms are recorded globally?",
      "answer": "Global fungi species exceed the combined total of fishes, amphibians, reptiles, and mammals!"
    },
    {
      "question": "How can Mentskool help me score 350+ in NEET Biology?",
      "answer": "Mentskool AIIMS/GMC mentors give you active-recall NCERT tables and weekly mock audits 1-on-1."
    }
  ],
  "relatedGuides": [
    {
      "label": "NEET Ecology Quick Revision",
      "href": "/neet-ecology-and-environment-last-minute-revision",
      "tag": "Botany"
    },
    {
      "label": "NEET Biology Weightage 2027",
      "href": "/neet-biology-chapter-wise-weightage-2024-2025-2026",
      "tag": "Weightage"
    },
    {
      "label": "Microbes in Human Welfare",
      "href": "/neet-microbes-in-human-welfare-easy-marks-chapter",
      "tag": "Easy Marks"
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
