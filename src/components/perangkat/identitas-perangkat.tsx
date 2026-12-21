import Image from "next/image";
import styles from "./identitas-perangkat.module.css";

export function IdentitasPerangkat({ ringkas = false }: { ringkas?: boolean }) {
  return (
    <span className={styles.identity} data-perangkat-brand={ringkas ? "ringkas" : "utama"}>
      <Image
        className={styles.emblem}
        src="/themes/lumpatan-retro/lencana-muba.webp"
        alt=""
        width={256}
        height={310}
        unoptimized
      />
      <span className={styles.wordmark}>
        <span className={styles.caption}>Pemerintah Desa</span>
        <strong>Lumpatan</strong>
      </span>
    </span>
  );
}
