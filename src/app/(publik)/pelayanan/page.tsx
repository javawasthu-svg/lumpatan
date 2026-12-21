import styles from "@/components/pelayanan/portal-pelayanan.module.css";
import type { Metadata } from "next";
import { PortalPelayanan } from "@/components/pelayanan/portal-pelayanan";

export const metadata: Metadata = {
  title: "Portal Pelayanan Masyarakat",
  description: "Portal pengajuan layanan administrasi dan pelacakan permohonan pribadi warga Desa Lumpatan.",
};

export default function PelayananPage() {
  return <div className={styles.journal}><PortalPelayanan /></div>;
}
