import { FloralVinyl } from "@/components/mixer/FloralVinyl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact } from "@/content/contact";
import { getSection } from "@/content/sections";
import styles from "./Contact.module.css";

export function Contact() {
  const { id, title } = getSection("contact");
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.contact}>
      <Container className={styles.columns}>
        <div className={styles.copy}>
          <SectionHeading id={headingId} title={title} />
          <p className={styles.introduction}>{contact.introduction}</p>
          <Button href={`mailto:${contact.email}`} arrow="up-right">
            Email me
          </Button>
          <ul className={styles.links}>
            {contact.links.map(({ label, href }) => (
              <li key={label}>
                <Button href={href} variant="text" arrow="up-right" external>
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <FloralVinyl className={styles.vinyl} />
      </Container>
    </section>
  );
}
