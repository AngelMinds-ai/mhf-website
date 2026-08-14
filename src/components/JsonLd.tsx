import { serialize, type JsonLdNode } from "@/lib/schema";

/**
 * Renders one `@graph` document as a JSON-LD script tag.
 *
 * A native `<script>` is correct here rather than `next/script`: JSON-LD is
 * data, not executable code, and every page on this site is statically
 * prerendered, so the markup is present in the HTML a crawler receives without
 * any JavaScript running.
 */
export function JsonLd({ graph }: { graph: JsonLdNode }) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: serialize(graph) }}
    />
  );
}
