import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/**
 * Crawler policy: allow everything, and say so explicitly.
 *
 * The named AI crawlers are listed even though `*` already allows them, because
 * an explicit allow is a deliberate statement rather than an oversight — and
 * the reasoning here is specific to this organisation:
 *
 * "Mental Help Foundation" is one edit away from "Mental Health Foundation"
 * (UK) and "Mental Health America", both of which have enormous citation
 * footprints. Blocking a model's crawler does not make it silent about this
 * Foundation — it makes the model answer from a prior in which only those other
 * organisations exist, and confidently attribute their facts to this one.
 * Retrieval access is therefore a CORRECTNESS control here, not a marketing
 * channel, and the site has 22 public pages and nothing confidential.
 *
 * Preview deployments are excluded from indexing entirely so staging URLs never
 * compete with the production domain.
 */
export default function robots(): MetadataRoute.Robots {
  const isPreview =
    process.env.VERCEL_ENV === "preview" ||
    process.env.VERCEL_ENV === "development";

  if (isPreview) {
    return { rules: [{ userAgent: "*", disallow: "/" }] };
  }

  const allowAll = { allow: "/" };

  return {
    rules: [
      { userAgent: "*", ...allowAll },
      // Search
      { userAgent: "Googlebot", ...allowAll },
      { userAgent: "Bingbot", ...allowAll },
      // Answer engines and assistants
      { userAgent: "Google-Extended", ...allowAll },
      { userAgent: "GPTBot", ...allowAll },
      { userAgent: "OAI-SearchBot", ...allowAll },
      { userAgent: "ChatGPT-User", ...allowAll },
      { userAgent: "ClaudeBot", ...allowAll },
      { userAgent: "Claude-User", ...allowAll },
      { userAgent: "PerplexityBot", ...allowAll },
      { userAgent: "Perplexity-User", ...allowAll },
      { userAgent: "Applebot", ...allowAll },
      { userAgent: "Applebot-Extended", ...allowAll },
      { userAgent: "CCBot", ...allowAll },
      { userAgent: "meta-externalagent", ...allowAll },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
