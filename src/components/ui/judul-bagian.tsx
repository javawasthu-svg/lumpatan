import { Icon } from "@/components/publik/retro-icon";
import type { ReactNode } from "react";

type JudulBagianProps = {
  label?: string;
  judul: string;
  deskripsi?: string;
  sisiKanan?: ReactNode;
  rataTengah?: boolean;
};

export function JudulBagian({
  label,
  judul,
  deskripsi,
  sisiKanan,
  rataTengah = false,
}: JudulBagianProps) {
  return (
    <div
      className={`section-heading ${rataTengah ? "section-heading--center" : ""}`}
    >
      <div className="section-heading__copy">
        {label && (
          <span className="eyebrow">
            <Icon name="sprig" size={23} mono />
            {label}
          </span>
        )}
        <h2>{judul}</h2>
        {deskripsi ? <p>{deskripsi}</p> : null}
      </div>
      {sisiKanan ? (
        <div className="section-heading__aside">{sisiKanan}</div>
      ) : null}
    </div>
  );
}
