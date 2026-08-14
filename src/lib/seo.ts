import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Metadata helper.
 *
 * Every page must declare its own canonical URL. Without one, the same content
 * reachable at more than one URL (trailing slash, query strings from campaign
 * links, the vercel.app preview domain) competes with itself in search results.
 * `metadataBase` in the root layout makes the relative path resolve correctly.
 *
 * Titles: the root layout applies the template "%s | Mental Help Foundation",
 * which adds 25 characters. Keep the `title` passed here at 34 characters or
 * fewer so the rendered title stays under Google's ~60 character display limit.
 */
export function pageMetadata({
  title,
  description,
  path,
  keywords,
  images,
}: {
  title: string;
  description: string;
  /** Route path, always with a leading slash and no trailing slash. */
  path: string;
  keywords?: string[];
  /** Absolute or root-relative image paths for OG/Twitter cards. */
  images?: string[];
}): Metadata {
  const url = `${site.url}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images } : {}),
    },
  };
}

/** Rendered title length, including the layout's " | Mental Help Foundation". */
export function renderedTitleLength(title: string) {
  return `${title} | ${site.name}`.length;
}
