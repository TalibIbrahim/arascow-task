/**
 * Renders Schema.org JSON-LD. `<` is escaped so a value can never close the
 * script tag (the XSS caveat in the Next.js JSON-LD guide).
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Array<Record<string, unknown>> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
