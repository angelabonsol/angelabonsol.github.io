import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ResponsiveImage } from "@/components/ui/ResponsiveImage";
import { portfolio } from "@/content/portfolio";
import styles from "./Hero.module.css";

export function Hero() {
  const { availability, headline, introduction, image } = portfolio.hero;

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-heading">
      <Container>
        <div className={styles.columns}>
          <ResponsiveImage
            image={image}
            sizes="(min-width: 768px) 38vw, 100vw"
            priority
            className={styles.photo}
          />
          <div className={styles.copy}>
            <p className={`label ${styles.status}`}>{availability}</p>
            <h1 id="hero-heading" className={styles.heading}>
              {headline.map((word, index) => (
                <span key={word} className={styles.word}>
                  {word}
                  {index < headline.length - 1 ? " " : <span className="stop">.</span>}
                </span>
              ))}
            </h1>
            <p className={styles.introduction}>{introduction}</p>
            <div className={styles.actions}>
              <Button href="/#journey" arrow="down">
                View work
              </Button>
              <Button href="/#contact" variant="text" arrow="up-right">
                Get in touch
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
