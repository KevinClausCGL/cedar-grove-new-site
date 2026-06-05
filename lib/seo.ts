import { absoluteUrl, siteConfig } from "@/lib/site";
import type { Metadata } from "next";

export type PageMetadataInput = {
  /** Page title without site suffix (template adds "| Cedar Grove Lodging") */
  title: string;
  description: string;
  /** Path including leading slash, e.g. "/cabins" */
  path: string;
  /** Open Graph image path or absolute URL */
  image?: string;
  /** Set true to omit from search indexes */
  noIndex?: boolean;
  /** Override default OG type */
  type?: "website" | "article";
};

function resolveImage(image?: string): string {
  if (!image) return absoluteUrl(siteConfig.ogImage);
  if (image.startsWith("http")) return image;
  return absoluteUrl(image);
}

export function createOpenGraph(
  input: PageMetadataInput
): Metadata["openGraph"] {
  const url = absoluteUrl(input.path);
  const image = resolveImage(input.image);

  return {
    type: input.type ?? "website",
    locale: siteConfig.locale,
    url,
    siteName: siteConfig.name,
    title: input.title,
    description: input.description,
    images: [
      {
        url: image,
        width: 1200,
        height: 630,
        alt: `${input.title} — ${siteConfig.name}`,
      },
    ],
  };
}

export function createTwitterCard(
  input: PageMetadataInput
): Metadata["twitter"] {
  return {
    card: "summary_large_image",
    site: siteConfig.twitterHandle,
    title: input.title,
    description: input.description,
    images: [resolveImage(input.image)],
  };
}

export function createCanonical(path: string): Metadata["alternates"] {
  return {
    canonical: absoluteUrl(path),
  };
}

/** Page-level metadata with Open Graph, Twitter, and canonical URL */
export function createPageMetadata(input: PageMetadataInput): Metadata {
  return {
    title: input.title,
    description: input.description,
    alternates: createCanonical(input.path),
    openGraph: createOpenGraph(input),
    twitter: createTwitterCard(input),
    ...(input.noIndex && {
      robots: { index: false, follow: false },
    }),
  };
}

/** Root layout defaults — pair with metadataBase in app/layout.tsx */
export function getDefaultMetadata(): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: siteConfig.name,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.shortName,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    keywords: [
      "Hocking Hills cabins",
      "Hocking Hills lodging",
      "Cedar Grove Lodging",
      "Old Man's Cave cabins",
      "Hocking Hills weddings",
      "event venue Ohio",
      "pet friendly cabins",
    ],
    alternates: createCanonical("/"),
    openGraph: {
      ...createOpenGraph({
        title: siteConfig.name,
        description: siteConfig.description,
        path: "/",
      }),
      title: siteConfig.name,
    },
    twitter: createTwitterCard({
      title: siteConfig.name,
      description: siteConfig.description,
      path: "/",
    }),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    category: "travel",
  };
}
