import type { PartnersContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Label } from "@/components/ui/Label";
import styles from "./Partners.module.css";

/** « Trois associés. Aucun commercial. » and the link to the first vertical. */
export function Partners({ content }: { content: PartnersContent }) {
  return (
    <section id={content.id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <AccentHeading tone="light" content={content.title} className={styles.title} />
          <p className={styles.intro}>{content.intro}</p>
        </div>
        <ul className={styles.cards}>
          {content.partners.map((partner) => (
            <li key={partner.name} className={styles.card}>
              <h3 className={styles.name}>{partner.name}</h3>
              <Label tone="ink" size="sm">
                {partner.role}
              </Label>
              <p className={styles.bio}>{partner.bio}</p>
            </li>
          ))}
        </ul>
        <a href={content.vertical.href} className={styles.vertical}>
          <span className={styles.verticalLabel}>{content.vertical.label}</span>
          <span className={styles.verticalLink}>{content.vertical.linkLabel}</span>
        </a>
      </div>
    </section>
  );
}
