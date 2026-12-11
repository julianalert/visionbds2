import type { ReactNode } from "react";
import type { ContactContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { BackdropImage } from "@/components/ui/BackdropImage";
import { Button } from "@/components/ui/Button";
import styles from "./Contact.module.css";

const OVERLAY =
  "linear-gradient(180deg, rgba(7,26,44,0.78) 0%, rgba(7,26,44,0.5) 32%, rgba(7,26,44,0.12) 58%, rgba(7,26,44,0.92) 100%)";

/** « Quelle tâche on raye en premier ? » : closing call to action, footer sits on the same image. */
export function Contact({ content, footer }: { content: ContactContent; footer: ReactNode }) {
  return (
    <section id={content.id} className={styles.section}>
      <BackdropImage image={content.image} overlay={OVERLAY} />
      <div className={styles.inner}>
        <AccentHeading tone="dark" content={content.title} className={styles.title} />
        <p className={styles.body}>{content.body}</p>
        <Button href={content.cta.href} size="lg" arrow>
          {content.cta.label}
        </Button>
      </div>
      {footer}
    </section>
  );
}
