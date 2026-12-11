import type { AccentText } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./AccentHeading.module.css";

type Props = {
  as?: "h1" | "h2" | "h3" | "p";
  content: AccentText | string;
  /** Background the heading sits on: gold text on dark, gold highlighter on light. */
  tone: "dark" | "light";
  className?: string;
};

/** Display heading whose last phrase takes the accent colour. */
export function AccentHeading({ as: Tag = "h2", content, tone, className }: Props) {
  const { text, accent } =
    typeof content === "string" ? { text: content, accent: undefined } : content;

  return (
    <Tag className={cx(styles.heading, styles[tone], className)}>
      {text}
      {accent ? (
        <>
          {" "}
          <span className={styles.accent}>{accent}</span>
        </>
      ) : null}
    </Tag>
  );
}
