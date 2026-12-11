import type { DisappearContent } from "@/content/types";
import { AccentHeading } from "@/components/ui/AccentHeading";
import { Label } from "@/components/ui/Label";
import { TodoCard } from "./TodoCard";
import styles from "./Disappear.module.css";

export function Disappear({ content }: { content: DisappearContent }) {
  return (
    <section id={content.id} className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <Label tone="ink" caps>
            {content.eyebrow}
          </Label>
          <AccentHeading tone="light" content={content.title} className={styles.title} />
          <p className={styles.body}>{content.body}</p>
        </div>
        <TodoCard {...content.todo} />
      </div>
    </section>
  );
}
