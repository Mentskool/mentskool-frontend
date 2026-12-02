import React from "react";
import type { Metadata } from "next";
import BookCallDetailClient from "./BookCallDetailClient";
import { Mentor1on1Card, CATEGORY_LABELS, MentorCategory } from "@/lib/types";
import { getMentorTrackLabel } from "@/lib/mentor-utils";

interface PageProps {
  params: {
    id: string;
  };
}

const API_BASE_URL =
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://mentskool-backend.onrender.com/api/v1";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mentskool.com";

async function fetchMentor1on1(identifier: string): Promise<Mentor1on1Card | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/sessions/mentors/${encodeURIComponent(identifier)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Failed to prefetch mentor 1-on-1 detail for SEO:", err);
    return null;
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const mentor = await fetchMentor1on1(params.id);

  if (!mentor) {
    return {
      title: "Book 1-on-1 Call | Mentskool",
      description:
        "Book a private 30-minute 1-on-1 video mentorship session with verified IIT and NEET rankers on Mentskool.",
    };
  }

  const trackInfo = getMentorTrackLabel(mentor);
  const collegePart = mentor.college ? `${mentor.college} | ` : "";
  const title = `Book 1-on-1 with ${mentor.name} (${collegePart}${trackInfo.categoryLabel}) | Mentskool`;
  const cleanBio = (mentor.bio || "").replace(/\s+/g, " ").trim();
  const description =
    cleanBio.length > 155 ? `${cleanBio.slice(0, 152)}...` : cleanBio;
  const canonicalUrl = `${SITE_URL}/book-call/${mentor.slug || mentor.mentor_id}`;

  const keywords = [
    mentor.name,
    mentor.college,
    mentor.exam_rank,
    trackInfo.categoryLabel,
    "1-on-1 mentorship session",
    "private mentorship call",
    trackInfo.isNeet ? "NEET strategy call" : "IIT JEE mentor call",
    trackInfo.isNeet ? "AIIMS MBBS mentor" : "IITian mentor",
    "Mentskool",
  ].filter(Boolean) as string[];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Mentskool",
      type: "profile",
      images: mentor.avatar_url
        ? [
            {
              url: mentor.avatar_url,
              width: 800,
              height: 800,
              alt: `${mentor.name} 1-on-1 Mentorship Profile`,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: mentor.avatar_url ? [mentor.avatar_url] : [],
    },
  };
}

export default async function BookCallMentorPage({ params }: PageProps) {
  const mentor = await fetchMentor1on1(params.id);
  const trackInfo = getMentorTrackLabel(mentor);

  const callUrl = mentor
    ? `${SITE_URL}/book-call/${mentor.slug || mentor.mentor_id}`
    : null;

  const jsonLd =
    mentor && callUrl
      ? {
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": `${callUrl}#person`,
              name: mentor.name,
              description: mentor.bio,
              image: mentor.avatar_url || undefined,
              jobTitle: trackInfo.headline,
              alumniOf: mentor.college
                ? {
                    "@type": "CollegeOrUniversity",
                    name: mentor.college,
                  }
                : undefined,
              url: callUrl,
            },
            {
              "@type": "Service",
              "@id": `${callUrl}#service`,
              name: `1:1 Strategy Call with ${mentor.name}`,
              serviceType: "1-on-1 Academic Mentorship Video Consultation",
              description: mentor.bio,
              url: callUrl,
              areaServed: "IN",
              provider: {
                "@id": `${callUrl}#person`,
              },
              aggregateRating:
                mentor.rating &&
                mentor.total_reviews &&
                mentor.total_reviews > 0
                  ? {
                      "@type": "AggregateRating",
                      ratingValue: Number(mentor.rating).toFixed(1),
                      reviewCount: mentor.total_reviews,
                      bestRating: "5",
                      worstRating: "1",
                    }
                  : undefined,
              offers: {
                "@type": "Offer",
                price: Number(mentor.one_on_one_price) || 0,
                priceCurrency: "INR",
                availability: "https://schema.org/InStock",
              },
            },
          ],
        }
      : null;

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      <BookCallDetailClient
        mentorId={params.id}
        initialMentor={mentor || undefined}
      />
    </>
  );
}
