import React from "react";
import type { Metadata } from "next";
import {
  BookCallPageTemplate,
  BookCallPageConfig,
} from "@/components/seo/BookCallPageTemplate";

export const metadata: Metadata = {
  "title": "Organic Chemistry Named Reactions",
  "description": "Connect Aldol, Cannizzaro, Grignard, Diazotization, and Hoffmann bromamide into clear one-page reaction trees for guaranteed organic chemistry marks.",
  "keywords": [
    "organic chemistry named reactions",
    "organic chemistry reagent flowcharts",
    "jee organic conversion roadmaps",
    "neet organic chemistry cheat sheet",
    "aldehydes ketones carboxylic reactions"
  ],
  "alternates": {
    "canonical": "https://mentskool.com/organic-chemistry-named-reactions-reagent-flowcharts"
  },
  "openGraph": {
    "title": "Organic Chemistry Named Reactions",
    "description": "Connect Aldol, Cannizzaro, Grignard, Diazotization, and Hoffmann bromamide into clear one-page reaction trees for guaranteed organic chemistry marks.",
    "url": "https://mentskool.com/organic-chemistry-named-reactions-reagent-flowcharts",
    "siteName": "Mentskool",
    "images": [
      {
        "url": "https://mentskool.com/logo.png",
        "width": 1200,
        "height": 630,
        "alt": "Organic Chemistry Named Reactions: Complete Reagent Flowcharts & Conversions for JEE & NEET"
      }
    ]
  }
};

const config: BookCallPageConfig = {
  "slug": "organic-chemistry-named-reactions-reagent-flowcharts",
  "breadcrumbLabel": "Organic Named Reactions & Reagent Flowcharts",
  "examFocus": "JEE",
  "metaTitle": "Organic Chemistry Named Reactions",
  "metaDescription": "Connect Aldol, Cannizzaro, Grignard, Diazotization, and Hoffmann bromamide into clear one-page reaction trees for guaranteed organic chemistry marks.",
  "keywords": [
    "organic chemistry named reactions",
    "organic chemistry reagent flowcharts",
    "jee organic conversion roadmaps",
    "neet organic chemistry cheat sheet",
    "aldehydes ketones carboxylic reactions"
  ],
  "badgeText": "Organic Chemistry • Visual Roadmaps",
  "h1Prefix": "Organic Chemistry Named Reactions:",
  "h1Highlight": "Complete Reagent Flowcharts & Conversions for JEE & NEET",
  "heroDescription": "Stop rote memorization. Connect Aldol, Cannizzaro, Grignard, Diazotization, and Hoffmann bromamide into clear one-page reaction trees.",
  "serviceTitle": "1:1 Organic Chemistry Mechanism & Roadmaps Strategy Call",
  "serviceDescription": "Build a personalized organic conversion chart with a senior mentor to master multi-step synthesis questions.",
  "quickStats": [
    {
      "label": "Exam Coverage",
      "value": "JEE + NEET Core",
      "hint": "Multi-step conversion logic"
    },
    {
      "label": "Decision Gates",
      "value": "SN1/SN2/E1/E2",
      "hint": "Substrate + base + solvent + Δ"
    },
    {
      "label": "Key Selectivity Set",
      "value": "6 Reagent Pairs",
      "hint": "LiAlH₄ vs NaBH₄, PCC vs Jones"
    },
    {
      "label": "Master Hub Node",
      "value": "Diazonium + Aldol",
      "hint": "Branches into 10+ products"
    }
  ],
  "overviewHeading": "Building One-Page Reagent Decision Trees for Multi-Step JEE & NEET Conversions",
  "overviewIntro": "In both JEE Main (especially statement/multi-step sequence questions like A → B → C) and NEET, the real hurdle is rarely a single isolated reaction—it is choosing the RIGHT reagent when two functional groups sit on the exact same molecule. Instead of memorising isolated arrows, anchor your prep on four master decision trees: chemoselective reductions, controlled oxidations, SN/E competition, and the aromatic diazonium/carbonyl hub.",
  "overviewPoints": [
    {
      "title": "Chemoselective Reduction Ladder",
      "detail": "NaBH₄ hits aldehydes/ketones/acid chlorides (leaves esters, acids, nitro, C=C intact); LiAlH₄ reduces all carbonyls including acids & esters (leaves isolated C=C alone)."
    },
    {
      "title": "Controlled Oxidation Stops",
      "detail": "PCC/CH₂Cl₂ stops 1° alcohols cleanly at aldehyde; Jones (CrO₃/H₂SO₄) or KMnO₄ pushes straight to carboxylic acid; MnO₂ selectively hits allylic/benzylic −OH."
    },
    {
      "title": "Ambident Nucleophile Flip",
      "detail": "Ionic KCN attaches at Carbon (→ nitrile R-CN); covalent AgCN attaches at Nitrogen (→ isocyanide R-NC). Same split for KNO₂ (R-ONO) vs AgNO₂ (R-NO₂)."
    },
    {
      "title": "SN/E Four-Gate Matrix",
      "detail": "Strong bulky base (t-BuOK) or heat (Δ) forces E2 Hofmann/Zaitsev; polar protic + 3° prefers SN1/E1; polar aprotic (DMSO/DMF) + 1° drives SN2."
    }
  ],
  "timelinePhases": [],
  "comparisonTitle": "",
  "comparisonSubtitle": "",
  "comparisonRows": [],
  "sections": [
    {
      "heading": "Master Hub 1 & 2: Oxidation–Reduction Selectivity & SN/E Competition Matrix",
      "subheading": "Picking the exact right arrow when two groups compete on one carbon chain",
      "paragraphs": [
        "Draw one horizontal Reduction Matrix before tackling JEE Main sequence chains: put R-CHO/R₂CO, R-COOH, R-COOR', R-CN, R-NO₂, and C=C along the top. Down the side: NaBH₄ (mild — ONLY CHO, CO, COCl!), LiAlH₄ (strong — converts acids, esters, amides → amines, nitriles → 1° amines, leaving non-conjugated C=C untouched!), DIBAL-H at −78°C (stops esters and nitriles precisely at aldehyde!), and H₂/Ni or Pd (saturates C=C/C≡C easily, reduces nitro/nitriles). For controlled oxidation: PCC or Collins stops 1° alcohol at aldehyde (preventing over-oxidation by excluding water!), Cu at 573 K dehydrogenates 1°→aldehyde, 2°→ketone, and DEHYDRATES 3°→alkene (classic trap!).",
        "Now fix SN1/SN2/E1/E2 competition in four crisp rules: (1) Methyl and 1° halides + strong nucleophile in polar aprotic solvent (acetone, DMSO, DMF) → clean SN2 (Walden inversion!). (2) Bulky base (KOtBu) or high temperature + alc. KOH → E2 elimination (note bulky base gives less-substituted HOFMANN alkene, small base EtO⁻ gives more-substituted ZAITSEV alkene!). (3) 3° halides + aq. KOH / polar protic (H₂O, EtOH) at low temperature → SN1 (racemic mixture via carbocation; watch for rearrangements!). (4) Remember the classic halogen-exchange trap: vinyl and aryl halides undergo NEITHER SN1 nor SN2 under normal conditions due to partial double-bond character from lone-pair resonance!"
      ],
      "keyTakeaways": [
        {
          "title": "Cu / 573 K 3° exception",
          "detail": "Passing 3° alcohol vapours over hot Cu does NOT give a ketone—it eliminates water to form an alkene."
        },
        {
          "title": "Aq. vs Alc. KOH toggle",
          "detail": "Aqueous KOH substitutes (−OH via SN); alcoholic KOH eliminates (C=C via E2)."
        },
        {
          "title": "DIBAL-H double utility",
          "detail": "Esters or nitriles treated with DIBAL-H followed by H₃O⁺ drop neatly to aldehydes without reducing all the way to alcohol."
        }
      ]
    },
    {
      "heading": "Master Hub 3 & 4: Grignard, Carbonyl & Aromatic Diazonium Branching Trees",
      "subheading": "Connecting aliphatic and aromatic synthesis chains in 10 seconds flat",
      "paragraphs": [
        "Think of Grignard (R-MgX in dry ether) as a 'masked carbanion' R⁻: give it ANY acidic proton (H₂O, ROH, RCOOH, terminal alkyne, NH₃) and it wastes away into an alkane RH! Exclude protic solvents, and R-MgX builds alcohols with pinpoint carbon-count control: HCHO → 1° alcohol; any other aldehyde → 2° alcohol; ketone or ester (2 eq) → 3° alcohol; CO₂ → carboxylic acid (+1 C); epoxide → 1° alcohol (+2 C!). Pair Grignard with Aldol/Cannizzaro/Haloform at the carbonyl hub to step smoothly up or down any synthesis chain.",
        "On the aromatic side, make Benzenediazonium Chloride (Ph-N₂⁺Cl⁻) the center of a radial wheel: CuCl/HCl → chlorobenzene; CuBr/HBr → bromobenzene; CuCN → benzonitrile (branching to benzoic acid via H₃O⁺ or benzylamine via LiAlH₄!); KI → iodobenzene; HBF₄/Δ → fluorobenzene; warm H₂O → phenol; H₃PO₂ or ethanol → benzene (erase −NH₂ from the ring!). Remember why nitro-group timing matters in JEE multi-step problems: attaching −NO₂ before Friedel-Crafts blocks the ring, and oxidising −CH₃ to −COOH with KMnO₄ flips an o/p-director into a meta-director!"
      ],
      "keyTakeaways": [
        {
          "title": "Grignard acid-H trap",
          "detail": "Always scan for free −OH, −SH, −COOH, or −NH₂ groups before reacting Grignard—it undergoes acid-base quenching before carbonyl attack!"
        },
        {
          "title": "Carbon-count audit",
          "detail": "Count carbons in reactant and final product FIRST: +1 C points to KCN/Grignard-CO₂/HCHO; −1 C points to Hoffmann/decarboxylation/haloform."
        },
        {
          "title": "Meta-erase trick",
          "detail": "Use diazotisation + H₃PO₂ to delete an activating −NH₂ group AFTER it has directed another substituent to the desired position."
        }
      ]
    }
  ],
  "bookingSteps": [],
  "faqs": [
    {
      "question": "Does LiAlH₄ reduce an isolated carbon-carbon double bond like in cinnamaldehyde?",
      "answer": "Generally LiAlH₄ does NOT reduce isolated alkenes, though conjugated aryl alkenes like cinnamaldehyde can reduce under LiAlH₄ in specific conditions—whereas NaBH₄ strictly stops at cinnamyl alcohol keeping C=C intact. Check exact NCERT selectivity for JEE Main!"
    },
    {
      "question": "Why does potassium tert-butoxide give Hofmann alkene instead of Zaitsev alkene?",
      "answer": "Steric bulk stops the tert-butoxide ion from easily reaching the more crowded internal β-hydrogen, so it abstracts the more accessible terminal β-hydrogen, yielding the less substituted alkene as the major product."
    },
    {
      "question": "What distinguishes Sandmeyer from Gattermann reaction in exam prompts?",
      "answer": "Both swap −N₂⁺Cl⁻ for −Cl or −Br (plus −CN in Sandmeyer), but Sandmeyer uses cuprous salts (Cu₂Cl₂/HCl, Cu₂Br₂/HBr) while Gattermann uses copper POWDER + HCl/HBr."
    },
    {
      "question": "How do I solve 'Identify A → B → C → D' JEE questions without dropping a step?",
      "answer": "Track molecular formula changes (degrees of unsaturation, C/N/O counts) at every arrow and test functional-group clues from step D backwards—often the final Tollens/Iodoform clue narrows down B and C faster than working forward."
    }
  ],
  "relatedLinks": [
    {
      "label": "Repeated Chemistry PYQ Models",
      "href": "/most-repeated-pyq-models-in-jee-main-chemistry"
    },
    {
      "label": "GOC Retention for Class 12",
      "href": "/goc-and-hydrocarbons-retention-for-class-12-organic"
    },
    {
      "label": "Free 1:1 Strategy Session",
      "href": "/free-mentorship-session"
    }
  ],
  "officialResources": [
    {
      "label": "NCERT Official Textbooks (Free Chapter-Wise PDFs)",
      "url": "https://ncert.nic.in/textbook.php",
      "note": "Download authentic Class 11 & 12 Physics, Chemistry, Maths & Biology PDFs directly from NCERT."
    }
  ]
};

export default function Page() {
  return <BookCallPageTemplate config={config} />;
}
