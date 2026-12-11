import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./BackdropImage.module.css";

type Props = {
  image: ImageAsset;
  /** Night gradient laid over the image for text legibility. */
  overlay: string;
  /** Hero / LCP image: preload it with high priority. */
  priority?: boolean;
  /** Slow zoom-out on load. */
  drift?: boolean;
};

/** Full-bleed illustration behind a section. The parent must be `position: relative`. */
export function BackdropImage({ image, overlay, priority = false, drift = false }: Props) {
  return (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="100vw"
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        className={cx(styles.image, drift && styles.drift)}
        style={{ objectPosition: image.position ?? "50% 50%" }}
      />
      <div aria-hidden="true" className={styles.overlay} style={{ background: overlay }} />
    </>
  );
}
