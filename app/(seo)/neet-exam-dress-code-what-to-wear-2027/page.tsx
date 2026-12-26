import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "neet-exam-dress-code-what-to-wear-2027",
  "breadcrumbLabel": "NEET 2027 Dress Code Guide",
  "examFocus": "NEET",
  "metaTitle": "NEET 2027 Dress Code: What to Wear & Strictly Prohibited",
  "metaDescription": "Complete NTA NEET UG 2027 dress code checklist for boys and girls: sleeve length, footwear, religious/customary attire reporting, and banned items.",
  "keywords": [
    "NEET 2027 dress code boys and girls",
    "what to wear for NEET exam",
    "customary dress reporting time NEET"
  ],
  "h1": "NEET 2027 Dress Code: What to Wear & Strictly Prohibited Items (Boys & Girls)",
  "readTime": "3 min read",
  "quickSummary": "NTA enforces India's strictest exam-hall dress code at NEET centers—every May, students wearing full-sleeve shirts, heavy jeans pockets, metal hairpins, or thick-soled sneakers face scissor-cuts or stressful delays at security gates. Wear a simple 30-second-clearance outfit instead.",
  "sections": [
    {
      "heading": "1. Complete NEET 2027 Dress Code Checklist (Boys & Girls)",
      "paragraphs": [
        "Stick to light-colored, half-sleeve cotton clothes with minimal pockets and zero metallic buttons, zippers, or brooches—comfort in May summer heat is an added bonus!",
        "Candidates wearing customary/cultural dress (such as hijab, turban, burqa, kara/kirpan) ARE permitted—provided they tick the customary dress option (or arrive at least 60–90 minutes early before 12:30 PM for extra frisking!)."
      ],
      "table": {
        "headers": [
          "Item",
          "SAFE to Wear (Instant Gate Clearance)",
          "AVOID / BANNED at Gate"
        ],
        "rows": [
          [
            "Top / Shirt / Kurti",
            "Plain half-sleeve cotton T-shirt, shirt, or simple kurti",
            "Full sleeves, big metallic buttons, hoodies, brooches, badges"
          ],
          [
            "Bottoms",
            "Simple light cotton trousers, track pants, or salwar/leggings",
            "Heavy multi-pocket cargos, metallic zippers/belts"
          ],
          [
            "Footwear",
            "Open flat slippers (chappals) or simple low-heel sandals",
            "Closed shoes, sneakers, boots, socks/thick soles!"
          ],
          [
            "Accessories / Hair",
            "Simple plastic/rubber hairband",
            "Watches (analog/smart), rings, earrings, chains, metallic clips, goggles"
          ]
        ]
      },
      "mustRead": {
        "label": "NEET Exam-Day Checklist & What to Carry",
        "href": "/neet-exam-day-checklist-what-to-carry-and-rules"
      }
    },
    {
      "heading": "2. Customary & Medical-Device Rules (Important!)",
      "paragraphs": [
        "NTA guidelines explicitly respect religious/customary attire when candidates report early by the specified customary-dress time (usually ~12:30 PM) for thorough screening.",
        "Diabetic students carrying sugar tablets/fruits or medical devices (like CGM/insulin pumps) must check the exact NTA bulletin permission procedure beforehand."
      ],
      "formulaBox": {
        "label": "The 30-Second Security Kit",
        "formula": "Plain Half-Sleeve T-Shirt + Cotton Lower + Open Slippers + Zero Metal = Instant Center Entry",
        "example": "Don't wear lucky chains, rings, or wristwatches—leave all valuables safely with parents outside."
      },
      "bullets": [
        {
          "lead": "Check Admit Card Fine Print",
          "text": "Read the exact dress-code box on your 2027 NEET Admit Card 3 days before exam Sunday."
        },
        {
          "lead": "Pack Transparent Bottle Only",
          "text": "Peel off plastic label stickers from your transparent water bottle."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Are shoes or socks allowed in the NEET 2027 exam hall?",
      "answer": "No—NTA strictly advises wearing open slippers or sandals with low heels; closed shoes and thick soles are disallowed at center security checks."
    },
    {
      "question": "Can girls wear hair clips or earrings in NEET?",
      "answer": "Avoid all metallic hairpins, earrings, nose pins, chains, rings, and bracelets—use a simple plain rubber band or cloth scrunchy to clear security without stress."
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
  ],
  "officialResources": [
    {
      "label": "NTA NEET-UG Official Portal (Bulletin & Admit Card)",
      "url": "https://neet.nta.nic.in/",
      "note": "Official NEET-UG information bulletin, application portal, and scorecards."
    },
    {
      "label": "National Medical Commission (NMC) Official Website",
      "url": "https://www.nmc.org.in/",
      "note": "Official NEET-UG syllabus notifications and medical college rules."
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
