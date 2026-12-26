import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-main-photo-signature-specification-and-rejection-fix",
  "breadcrumbLabel": "JEE Photo & Signature Spec Fix",
  "examFocus": "JEE",
  "metaTitle": "JEE Main Photo & Signature Specifications",
  "metaDescription": "Prevent JEE Main 2027 form rejection or admit-card discrepancies: exact JPG pixel/KB size, white background, 80% face rules, and blurry upload fixes.",
  "keywords": [
    "JEE Main photo size format 2027",
    "JEE Main signature specification",
    "photo discrepancy fix JEE Main"
  ],
  "h1": "JEE Main Photo & Signature Specifications: Size, Format & Rejection Fix (2027)",
  "readTime": "3 min read",
  "quickSummary": "A dark selfie, sunglasses, cropped forehead, or tiny 4 KB signature can trigger an NTA 'Photo Discrepancy' hold on your Admit Card right before exam week. Follow these exact clean JPG specifications so your application sails through without rejection.",
  "sections": [
    {
      "heading": "Exact Photo & Signature Upload Requirements (Verify 2027 Bulletin)",
      "paragraphs": [
        "Never photograph a printed photo with your phone under yellow bulb light—get a crisp digital studio softcopy (white background) directly on WhatsApp/email!"
      ],
      "table": {
        "caption": "JEE Main Photo & Signature Standards",
        "headers": [
          "Upload Item",
          "Standard NTA Spec (Confirm 2027 PDF)",
          "Common Rejection Trap"
        ],
        "rows": [
          [
            "Passport Photograph",
            "JPG/JPEG, ~10 KB – 200 KB (or 300 KB check); recent color photo",
            "Old school photo, dark shadow, cap/goggles, cropped ears"
          ],
          [
            "Background & Framing",
            "Plain WHITE background; 80% face visible without mask",
            "Blue/red studio backgrounds or busy room walls"
          ],
          [
            "Candidate Signature",
            "JPG/JPEG, ~4 KB – 30 KB (or 50 KB); black ink on plain white paper",
            "Signing in ALL CAPITAL LETTERS or on lined notebook paper!"
          ],
          [
            "Category / PwD PDFs",
            "Clear color PDF (often 50 KB – 300 KB)",
            "Cut-off edges or unreadable revenue stamps"
          ]
        ]
      },
      "mustRead": {
        "label": "JEE Correction Window: What Can Be Changed",
        "href": "/jee-main-correction-window-what-can-be-changed"
      }
    },
    {
      "heading": "How to Resize Cleanly Without Turning Text Blurry",
      "paragraphs": [
        "Avoid spammy ad websites that crush images to 40x40 pixels—use simple built-in Paint / Preview / clean JPG quality sliders so your face and signature stay razor-sharp inside the KB range."
      ],
      "formulaBox": {
        "label": "Signature Safety Rule",
        "formula": "Black Pen + Blank White Unruled A4 Paper + Running-Hand Signature (NOT ALL CAPS!)",
        "example": "Keep 6 identical printed copies of that exact uploaded photo for exam day & JoSAA!"
      },
      "bullets": [
        {
          "lead": "Save Digital Master File",
          "text": "Store the exact uploaded JPG in Google Drive—you'll need matching prints for Session 1, 2, Adv & JoSAA."
        },
        {
          "lead": "Fix Discrepancy Email Fast",
          "text": "If NTA SMS/emails a 'Photo/Signature Discrepancy', re-upload within 24 hours."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "Can I upload a signature written in capital letters for JEE Main?",
      "answer": "No—NTA explicitly instructs candidates NOT to sign in capital/block letters; use your normal running-hand signature with black ink on plain white paper."
    },
    {
      "question": "What happens if my photo has a blue background instead of white?",
      "answer": "NTA strongly specifies a white background with 80% face visibility—non-white backgrounds risk discrepancy holds or biometric verification issues at the exam center."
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
