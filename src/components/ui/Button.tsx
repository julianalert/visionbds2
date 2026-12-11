import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "cream" | "ghost";
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  className?: string;
};

/** Pill-shaped link button. */
export function Button({
  href,
  children,
  variant = "gold",
  size = "md",
  arrow = false,
  className,
}: Props) {
  return (
    <a href={href} className={cx(styles.button, styles[variant], styles[size], className)}>
      {children}
      {arrow ? <span aria-hidden="true">→</span> : null}
    </a>
  );
}
