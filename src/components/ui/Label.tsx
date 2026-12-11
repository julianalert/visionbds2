import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Label.module.css";

type Props = {
  children: ReactNode;
  tone?: "gold" | "ink" | "muted";
  /** Uppercase with wide tracking (eyebrows / surtitres). */
  caps?: boolean;
  size?: "sm" | "md";
  /** Dark translucent pill: keeps the label readable over an illustration. */
  pill?: boolean;
  as?: "p" | "span" | "h3" | "figcaption";
  className?: string;
};

/** Geist Mono label: eyebrows, step markers, roles. */
export function Label({
  children,
  tone = "gold",
  caps = false,
  size = "md",
  pill = false,
  as: Tag = "p",
  className,
}: Props) {
  return (
    <Tag
      className={cx(
        styles.label,
        styles[tone],
        caps && styles.caps,
        size === "sm" && styles.sm,
        pill && styles.pill,
        className,
      )}
    >
      {children}
    </Tag>
  );
}
