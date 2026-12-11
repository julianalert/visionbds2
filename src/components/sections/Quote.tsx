import type { QuoteContent } from "@/content/types";
import { BackdropImage } from "@/components/ui/BackdropImage";
import { Label } from "@/components/ui/Label";
import styles from "./Quote.module.css";

const OVERLAY =
  "linear-gradient(180deg, rgba(7,26,44,0.72) 0%, rgba(7,26,44,0.25) 38%, rgba(7,26,44,0) 60%)";

/** « Le temps retrouvé » : full-bleed illustration with a manifesto quote. */
export function Quote({ content }: { content: QuoteContent }) {
  return (
    <section className={styles.section}>
      <BackdropImage image={content.image} overlay={OVERLAY} />
      <figure className={styles.inner}>
        <blockquote className={styles.quote}>
          <p>{content.quote}</p>
        </blockquote>
        <Label as="figcaption" tone="gold" caps pill className={styles.source}>
          {content.source}
        </Label>
      </figure>
    </section>
  );
}
