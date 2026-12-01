/**
 * Renders a schema.org JSON-LD block.
 *
 * `<` is escaped to its unicode form so a stray HTML tag inside any string
 * can't break out of the script element (per the Next.js JSON-LD guide).
 */
export default function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c'),
      }}
    />
  )
}
