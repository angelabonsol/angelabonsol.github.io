import { Arrow } from "@/components/ui/Arrow";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { JumpLink } from "@/components/ui/JumpLink";
import { portfolio } from "@/content/portfolio";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container className={styles.row}>
        <p>
          © <CurrentYear buildYear={new Date().getFullYear()} /> {portfolio.name}
        </p>
        <JumpLink href="/#home" className={styles.top}>
          Back to top
          <Arrow direction="up" />
        </JumpLink>
      </Container>
    </footer>
  );
}
