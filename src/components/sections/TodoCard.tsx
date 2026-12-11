"use client";

import { useEffect, useRef, useState } from "react";
import { Label } from "@/components/ui/Label";
import { cx } from "@/lib/cx";
import styles from "./TodoCard.module.css";

type Props = {
  label: string;
  tasks: string[];
  remaining: string;
};

const STRIKE_INTERVAL_S = 0.6;

/** « À faire, lundi matin » : the lines strike through one by one once the card is on screen. */
export function TodoCard({ label, tasks, remaining }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cx(styles.card, visible && styles.visible)}>
      <Label tone="muted" size="sm" caps className={styles.label}>
        {label}
      </Label>
      <ul className={styles.list}>
        {tasks.map((task, i) => (
          <li key={task} className={styles.line}>
            <span
              className={styles.task}
              style={{ animationDelay: `${(i + 1) * STRIKE_INTERVAL_S}s` }}
            >
              {task}
            </span>
          </li>
        ))}
        <li className={cx(styles.line, styles.remaining)}>
          <span className={styles.highlight}>{remaining}</span>
        </li>
      </ul>
    </div>
  );
}
