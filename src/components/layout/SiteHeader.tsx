"use client";

import { useSyncExternalStore } from "react";
import type { SiteContent } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { Logo } from "./Logo";
import styles from "./SiteHeader.module.css";

/** Pixels scrolled before the full navbar appears. */
const SCROLL_THRESHOLD = 24;

function subscribe(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

const getScrolled = () => window.scrollY > SCROLL_THRESHOLD;
const getServerScrolled = () => false;

/**
 * Fixed header. At the top of the page only the centred wordmark shows;
 * once the visitor scrolls, it becomes a full navbar on a night backdrop.
 * Keyboard focus inside the header also reveals the navbar.
 */
export function SiteHeader({ site }: { site: SiteContent }) {
  const scrolled = useSyncExternalStore(subscribe, getScrolled, getServerScrolled);

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.bar}>
        <div className={styles.logo}>
          <Logo name={site.name} />
        </div>
        <nav aria-label="Navigation principale" className={styles.nav}>
          {site.nav.map((item) =>
            item.primary ? (
              <Button key={item.href} href={item.href} variant="cream" size="sm">
                {item.label}
              </Button>
            ) : (
              <a key={item.href} href={item.href} className={styles.link}>
                {item.label}
              </a>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
