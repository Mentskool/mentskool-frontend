import React from "react";
import type { Metadata } from "next";
import {
  EditorialGuideTemplate,
  EditorialGuideConfig,
} from "@/components/seo/EditorialGuideTemplate";

const config: EditorialGuideConfig = {
  "slug": "jee-preparation-diet-and-nutrition-for-peak-focus",
  "breadcrumbLabel": "JEE Diet & Nutrition Guide",
  "examFocus": "JEE",
  "metaTitle": "JEE Preparation Diet & Nutrition for Peak Focus (No 2 PM",
  "metaDescription": "Practical Indian student diet plan for JEE aspirants: stabilizing blood sugar, avoiding afternoon food comas, smart hydration, and hostel-friendly brain foods.",
  "keywords": [
    "JEE diet plan",
    "brain food for JEE students",
    "nutrition for exam focus India"
  ],
  "h1": "JEE Preparation Diet & Nutrition for Peak Focus (No 2 PM Crash)",
  "readTime": "3 min read",
  "quickSummary": "Heavy refined-carb lunches and sugary tea spikes cause the classic 2:30 PM brain fog that ruins afternoon Physics mocks. Simple swaps using everyday Indian home or hostel food keep your energy steady for 10 hours.",
  "sections": [
    {
      "heading": "Daily Focus-Friendly Indian Meal Blueprint",
      "paragraphs": [
        "You don't need expensive imported supplements—balanced protein, slow-release carbs, and proper hydration prevent 90% of afternoon drowsiness."
      ],
      "table": {
        "caption": "Brain-Friendly Daily Meal Structure",
        "headers": [
          "Meal Slot",
          "Smart Choice",
          "Avoid Before Study",
          "Cognitive Benefit"
        ],
        "rows": [
          [
            "Breakfast (8 AM)",
            "Poha/Upma/Idli + 2 eggs or paneer/curd + nuts",
            "Sugary biscuits or skipping breakfast",
            "Steady morning glucose for Maths"
          ],
          [
            "Lunch (1 PM)",
            "2 rotis + small rice + dal/sabzi + curd/salad",
            "Huge plate of white rice + fried snacks",
            "Prevents 2–4 PM post-lunch coma"
          ],
          [
            "Evening Snack",
            "Roasted chana, peanuts, fruit, or sprouts",
            "Maggi, samosa, or energy drinks",
            "Clean 5 PM recharge without crash"
          ],
          [
            "Dinner (8 PM)",
            "Light dal-roti-sabzi + warm milk if desired",
            "Heavy spicy takeout at 11 PM",
            "Deeper restorative night sleep"
          ]
        ]
      },
      "mustRead": {
        "label": "Exercise & Physical Fitness During JEE",
        "href": "/exercise-and-physical-fitness-during-jee-preparation"
      }
    },
    {
      "heading": "Hydration, Caffeine & Exam-Day Food Rules",
      "paragraphs": [
        "Mild dehydration drops calculation speed by 15%—keep a 1L water bottle on your desk. Limit chai/coffee to 1–2 cups before 3 PM so deep sleep isn't wrecked."
      ],
      "formulaBox": {
        "label": "The 80% Full Lunch Rule",
        "formula": "Stop Eating at 80% Fullness + 10-Min Walk = Zero 2 PM Sluggishness",
        "example": "Lighter lunches keep blood flow in your prefrontal cortex instead of your stomach during afternoon mocks."
      },
      "bullets": [
        {
          "lead": "Check Iron & Vitamin D/B12",
          "text": "Chronic fatigue during JEE prep is often simple Vitamin D or B12 deficiency—get a routine check if tired despite sleeping 8 hours."
        },
        {
          "lead": "Zero New Foods on Exam Day",
          "text": "Eat a familiar light breakfast and lunch before JEE Shift 1 or Shift 2."
        }
      ]
    }
  ],
  "faqs": [
    {
      "question": "What should I eat before a 3-hour JEE mock test?",
      "answer": "Eat a light balanced meal 60–90 minutes prior (2 rotis, dal/paneer, or oats/fruit) and avoid heavy fried food or excess sugar."
    },
    {
      "question": "Does coffee help during JEE preparation?",
      "answer": "One cup of tea or coffee in the morning or early afternoon helps alertness, but avoid caffeine after 4 PM to protect night sleep."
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
