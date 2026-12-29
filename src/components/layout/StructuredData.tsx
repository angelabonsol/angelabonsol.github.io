import { structuredData } from "@/content/seo";

/** Invisible to visitors; read by search engines. */
export function StructuredData() {
  // Escaping "<" stops any text from closing the script element early.
  const json = JSON.stringify(structuredData).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
