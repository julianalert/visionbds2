import type { CandidatesContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import styles from "./Candidates.module.css";

/** « Si quelqu'un le refait chaque semaine, c'est un candidat. » */
export function Candidates({ content }: { content: CandidatesContent }) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <AccentHeading tone="dark" content={content.title} className={styles.title} />
        <ul className={styles.chips}>
          {content.chips.map((chip) => (
            <li key={chip} className={styles.chip}>
              {chip}
            </li>
          ))}
        </ul>
        <p className={styles.sectors}>{content.sectors}</p>
      </div>
    </section>
  );
}
