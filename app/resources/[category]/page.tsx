import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RESOURCE_HUBS, getResourceHub } from "@/lib/seo/resources-data";
import { ResourcesHubPage } from "@/components/seo/ResourcesHubPage";

export function generateStaticParams() {
  return RESOURCE_HUBS.map((hub) => ({ category: hub.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { category: string };
}): Metadata {
  const hub = getResourceHub(params.category);
  if (!hub) return {};
  return {
    title: hub.metaTitle,
    description: hub.metaDescription,
    alternates: {
      canonical: `https://mentskool.com/resources/${hub.slug}`,
    },
    openGraph: {
      title: hub.metaTitle,
      description: hub.metaDescription,
      url: `https://mentskool.com/resources/${hub.slug}`,
      siteName: "Mentskool",
      images: [
        {
          url: "https://mentskool.com/logo.png",
          width: 1200,
          height: 630,
          alt: hub.title,
        },
      ],
    },
  };
}

export default function ResourceCategoryPage({
  params,
}: {
  params: { category: string };
}) {
  const hub = getResourceHub(params.category);
  if (!hub) notFound();
  return <ResourcesHubPage hub={hub} />;
}
