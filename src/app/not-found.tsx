import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = { title: "Page not found" };

/** Exported as 404.html, which GitHub Pages shows for any unknown address. */
export default function NotFound() {
  return (
    <main id="main" tabIndex={-1}>
      <Section id="not-found" title="Page not found" headingLevel={1}>
        <p>The address may have changed, or it may contain a typo.</p>
        <p>
          <Button href="/">Go to the homepage</Button>
        </p>
      </Section>
    </main>
  );
}
