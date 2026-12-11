import type { MethodContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { FramedImage } from "@/components/ui/FramedImage";
import { Label } from "@/components/ui/Label";
import styles from "./Method.module.css";

/** « Trois semaines » : illustration and the Jour 1 → Ensuite timeline. */
export function Method({ content }: { content: MethodContent }) {
  return (
    <section id={content.id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <AccentHeading tone="light" content={content.title} className={styles.title} />
          <p className={styles.intro}>{content.intro}</p>
        </div>
        <FramedImage
          image={content.image}
          ratio="16 / 7"
          sizes="(max-width: 1440px) 100vw, 1328px"
        />
        <ol className={styles.steps}>
          {content.steps.map((step) => (
            <li key={step.when} className={styles.step}>
              <Label tone="ink">{step.when}</Label>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepBody}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
