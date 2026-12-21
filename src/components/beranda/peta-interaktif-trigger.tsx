"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Icon } from "@/components/publik/retro-icon";
import { Art } from "@/components/publik/ornament";
const PublicPopulationMap = dynamic(
  () => import("@/components/perangkat/public-population-map").then((m) => m.PublicPopulationMap),
  { ssr: false },
);

export function MapTicket({ url }: { url?: string }) {
  return (
    <a className="r-ticket" href={url || "#kontak"} target={url ? "_blank" : undefined} rel="noreferrer">
      <span data-magnet>
        <Icon name={url ? "map" : "location"} size={50} />
      </span>
      <span>
        <strong>{url ? "Peta Desa" : "Lokasi Desa"}</strong>
        <small>{url ? "Lihat lokasi kantor" : "Alamat dan kontak"}</small>
      </span>
      <Icon name="external" mono size={17} />
    </a>
  );
}

export function PetaInteraktifTrigger() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="r-btn" onClick={() => setOpen(true)}>
        <span data-magnet>
          <Icon name="map" />
        </span>
        <Art name="geometry" />
        Peta Interaktif
      </button>
      {open && <PublicPopulationMap onClose={() => setOpen(false)} />}
    </>
  );
}
