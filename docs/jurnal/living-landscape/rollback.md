# Kembali ke M9

Snapshot praperubahan R3 berada di [D:/_bandarjaya/lumpatan-R3-01a2942b](D:/_bandarjaya/lumpatan-R3-01a2942b). Snapshot itu terpisah dari M0 dan prerevisi. Tidak ada metadata Git. Simpan salinan pekerjaan sekarang di lokasi baru sebelum memulihkan.

1. Buka [perubahan.csv](perubahan.csv). Periksa SHA-256 setiap tujuan dengan Get-FileHash -LiteralPath. Bila hash saat ini berbeda dari AfterSHA256, pisahkan dahulu suntingan setelah R11. Jangan jalankan pemulihan massal.
2. Untuk setiap baris dengan BeforeSHA256 selain NEW, cocokkan file relatif di snapshot R3 dengan hash BeforeSHA256. Salin kembali hanya file tersebut. Ini memulihkan page.tsx, dawn.css, bagian-hero.tsx, arsitektur.tsx, gerak.ts dan e2e/lumpatan-jurnal.spec.ts.
3. Setelah rujukan lama pulih, arsipkan berkas NEW ke lokasi terpisah. Daftarnya mencakup bentang.tsx, bentang.css, e2e/lumpatan-bentang.spec.ts dan public/jurnal/bentang. Pertahankan direktori dokumentasi ini sebagai catatan. Jangan mengganti public/jurnal atau docs/jurnal seluruhnya.
4. Bila masih ada data sesi di tab yang sama, tutup tab lama. Jalankan npm run typecheck, kedua suite M9 lumpatan-jurnal dan lumpatan-retro, lalu periksa localhost dan bandingkan dengan galeri M9. Pemeriksaan hash bisa diulang dari akar proyek.

Contoh pemeriksaan tanpa menulis berkas di PowerShell 7

```powershell
$backup = 'D:/_bandarjaya/lumpatan-R3-01a2942b'
Import-Csv docs/jurnal/living-landscape/perubahan.csv | ForEach-Object {
  $current = (Get-FileHash -LiteralPath $_.Path).Hash
  $prior = if ($_.BeforeSHA256 -eq 'NEW') { 'NEW' } else {
    (Get-FileHash -LiteralPath (Join-Path $backup $_.Path)).Hash
  }
  [PSCustomObject]@{
    File = $_.Path
    CurrentMatches = $current -eq $_.AfterSHA256
    BackupMatches = $prior -eq $_.BeforeSHA256
  }
}
```
