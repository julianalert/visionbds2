import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { cx } from "@/lib/cx";
import styles from "./FramedImage.module.css";

type Props = {
  image: ImageAsset;
  /** CSS aspect-ratio, e.g. "4 / 3". */
  ratio: string;
  /** Responsive `sizes` hint for next/image. */
  sizes: string;
  className?: string;
};

/** Inline illustration with rounded corners and a fixed ratio. */
export function FramedImage({ image, ratio, sizes, className }: Props) {
  return (
    <div className={cx(styles.frame, className)} style={{ aspectRatio: ratio }}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        className={styles.image}
        style={{ objectPosition: image.position ?? "50% 50%" }}
      />
    </div>
  );
}
