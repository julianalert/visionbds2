import styles from "./Logo.module.css";

/** The Vision wordmark. */
export function Logo({ name, href = "#" }: { name: string; href?: string }) {
  return (
    <a href={href} className={styles.logo}>
      {name}
    </a>
  );
}
