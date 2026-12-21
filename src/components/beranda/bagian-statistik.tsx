import { Counter } from "@/components/publik/public-theme";
import { Icon } from "@/components/publik/retro-icon";
import type { StatistikDemografiDesa } from "@/lib/statistik-desa";

import { KaruselStatistik } from "./karusel-statistik";

type Props = {
  backgroundUrl?: string;
  demographic: StatistikDemografiDesa | null;
};

const formatNumber = (value: number | null | undefined) =>
  new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(
    value ?? 0,
  );

function formatCategoryLabel(value: string) {
  if (value === "laki_laki") return "Laki-laki";
  if (value === "perempuan") return "Perempuan";
  return value;
}

export function BagianStatistik({ demographic, backgroundUrl }: Props) {
  const summary = demographic;
  const population = summary?.jumlah_penduduk ?? null;
  const area = summary?.luas_wilayah_ha ?? null;
  const lastUpdated = summary?.diperbarui_pada
    ? new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(summary.diperbarui_pada))
    : null;

  const cards = [
    {
      label: "Jumlah Penduduk",
      value: population === null ? "—" : formatNumber(population),
      note: "Penduduk dengan status aktif",
      icon: "population" as const,
    },
    {
      label: "Luas Wilayah",
      value: area === null ? "—" : `${formatNumber(area)} Ha`,
      note: "Luas wilayah administratif",
      icon: "territory" as const,
    },
    {
      label: "Dusun",
      value: summary ? formatNumber(summary.jumlah_dusun) : "—",
      note: "Wilayah administratif aktif",
      icon: "traditional" as const,
    },
    {
      label: "RT / RW",
      value: summary
        ? `${formatNumber(summary.jumlah_rt)} / ${summary.jumlah_rw > 0 ? formatNumber(summary.jumlah_rw) : "—"}`
        : "—",
      note: !summary
        ? "Data wilayah belum tersedia"
        : summary.jumlah_rw
          ? "RT dan RW yang terdata"
          : "RW belum tercatat pada data penduduk",
      icon: "statistics" as const,
    },
  ];
  const charts = [
    {
      title: "Jenis kelamin",
      data: (summary?.jenis_kelamin ?? []).map((item) => ({
        ...item,
        label: formatCategoryLabel(item.label),
      })),
    },
    { title: "Pekerjaan", data: summary?.pekerjaan ?? [] },
    { title: "Pendidikan", data: summary?.pendidikan ?? [] },
    {
      title: "Penduduk per RT",
      data: (summary?.penduduk_per_rt ?? []).map((item) => ({
        label: item.dusun + " / " + item.rt,
        jumlah: item.jumlah_penduduk,
      })),
    },
    { title: "Kelompok usia", data: summary?.kelompok_usia ?? [] },
    { title: "Status perkawinan", data: summary?.status_perkawinan ?? [] },
  ];

  return (
    <section className="statistics-section" aria-labelledby="statistik-desa">
      <div className="container">
        <div className="statistics-wrap">
          <div className="statistics-intro">
            <h2 id="statistik-desa">Statistik Kependudukan</h2>
            <p>
              Ringkasan dan komposisi penduduk berdasarkan database
              kependudukan. Halaman ini hanya menampilkan angka agregat, tanpa
              identitas pribadi.
            </p>
            {lastUpdated && (
              <small className="statistics-intro__updated">
                Data penduduk diperbarui {lastUpdated}
              </small>
            )}
          </div>

          <div className="statistics-grid">
            {cards.map((item) => {
              return (
                <article className="statistics-card" key={item.label}>
                  <span className="statistics-card__icon">
                    <Icon name={item.icon} size={42} />
                  </span>
                  <strong>
                    <Counter value={item.value} />
                  </strong>
                  <span>{item.label}</span>
                  <small>{item.note}</small>
                </article>
              );
            })}
          </div>
        </div>

        <KaruselStatistik slides={charts} backgroundUrl={backgroundUrl} />
      </div>
    </section>
  );
}
