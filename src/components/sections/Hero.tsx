import type { HeroContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { BackdropImage } from "@/components/ui/BackdropImage";
import { Button } from "@/components/ui/Button";
import styles from "./Hero.module.css";

// Top: legibility of the centred wordmark. Centre: soft night halo behind the text.
// Bottom: blends into the next section.
const OVERLAY = [
  "radial-gradient(ellipse 62% 42% at 50% 54%, rgba(7,26,44,0.6) 0%, rgba(7,26,44,0.25) 60%, rgba(7,26,44,0) 100%)",
  "linear-gradient(180deg, rgba(7,26,44,0.5) 0%, rgba(7,26,44,0) 22%, rgba(7,26,44,0) 62%, rgba(7,26,44,0.85) 100%)",
].join(", ");

export function Hero({ content }: { content: HeroContent }) {
  return (
    <section className={styles.hero}>
      <BackdropImage image={content.image} overlay={OVERLAY} priority drift />
      <div className={styles.content}>
        <AccentHeading as="h1" tone="dark" content={content.title} className={styles.title} />
        <p className={styles.lead}>{content.lead}</p>
        <div className={styles.ctas}>
          <Button href={content.primaryCta.href} arrow>
            {content.primaryCta.label}
          </Button>
          <Button href={content.secondaryCta.href} variant="ghost">
            {content.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
