import { Fragment } from "react";
import type { SiteContent } from "@/content/types";
import styles from "./SiteFooter.module.css";

export function SiteFooter({ site }: { site: SiteContent }) {
  return (
    <footer className={styles.footer}>
      <span>{site.footer.left}</span>
      <span>
        {site.footer.items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 ? " · " : null}
            {item.href ? (
              <a href={item.href} className={styles.link}>
                {item.label}
              </a>
            ) : (
              item.label
            )}
          </Fragment>
        ))}
      </span>
    </footer>
  );
}
