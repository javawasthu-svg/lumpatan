import { createClient } from "@/lib/supabase/server";

const statistikRpc = "get_public_population_statistics";

export type StatistikKategori = {
  label: string;
  jumlah: number;
};

export type StatistikPendudukRT = {
  dusun: string;
  rt: string;
  jumlah_penduduk: number;
};

export type StatistikDemografiDesa = {
  jumlah_penduduk: number;
  luas_wilayah_ha: number | null;
  jumlah_dusun: number;
  jumlah_rt: number;
  jumlah_rw: number;
  jenis_kelamin: StatistikKategori[];
  pekerjaan: StatistikKategori[];
  pendidikan: StatistikKategori[];
  penduduk_per_rt: StatistikPendudukRT[];
  kelompok_usia: StatistikKategori[];
  status_perkawinan?: StatistikKategori[];
  diperbarui_pada: string | null;
};

export async function getStatistikDemografiDesa(): Promise<StatistikDemografiDesa | null> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.rpc(statistikRpc);

    if (error) {
      console.error(
        "Gagal mengambil statistik demografi publik:",
        statistikRpc,
        error.code,
      );
      return null;
    }

    return (data as StatistikDemografiDesa | null) ?? null;
  } catch (error) {
    console.error("Gagal menyiapkan statistik demografi publik:", error);
    return null;
  }
}
