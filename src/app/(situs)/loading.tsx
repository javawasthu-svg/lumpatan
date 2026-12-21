export default function Loading() {
  return (
    <main className="village-state container" aria-busy="true">
      <p role="status">Memuat informasi desa…</p>
      <div className="r-skeleton" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
    </main>
  );
}
