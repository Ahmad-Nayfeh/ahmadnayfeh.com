/** Structured data for search engines (schema.org). Nothing visible. */
export default function JsonLd({ graph }: { graph: object[] }) {
  // "<" is escaped so no text can close the script element.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
