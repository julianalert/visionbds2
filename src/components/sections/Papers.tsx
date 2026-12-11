import type { PapersContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { FramedImage } from "@/components/ui/FramedImage";
import { Label } from "@/components/ui/Label";
import styles from "./Papers.module.css";

/** « L'IA fait la paperasse. Vos équipes font leur métier. » and the three principles. */
export function Papers({ content }: { content: PapersContent }) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.media}>
          <FramedImage
            image={content.image}
            ratio="4 / 3"
            sizes="(max-width: 1000px) 100vw, 740px"
          />
        </div>
        <div className={styles.text}>
          <AccentHeading tone="dark" content={content.title} className={styles.title} />
          {content.paragraphs.map((paragraph) => (
            <p key={paragraph} className={styles.paragraph}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
      <ul className={styles.principles}>
        {content.principles.map((principle) => (
          <li key={principle.title} className={styles.principle}>
            <Label as="h3" tone="gold">
              {principle.title}
            </Label>
            <p className={styles.principleBody}>{principle.body}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
