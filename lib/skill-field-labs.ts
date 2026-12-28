type FieldLab = {
  title: { id: string; en: string };
  task: { id: string; en: string };
  evidence: { id: string; en: string };
};

export const FIELD_LABS: Record<string, FieldLab> = {
  "mcp-workspace": {
    title: { id: "Latihan lintas aplikasi", en: "Cross-app exercise" },
    task: { id: "Salin draf ke akun uji yang dipilih. Ganti akun sebelum menempel dan periksa ulang tujuan.", en: "Copy a draft to the selected test account. Switch accounts before pasting and check the destination again." },
    evidence: { id: "Catat akun aktif dan satu tanda terima penyimpanan.", en: "Record the active account and one save receipt." },
  },
  "ai-llm-engineering": {
    title: { id: "Latihan revisi rencana", en: "Plan revision exercise" },
    task: { id: "Ubah tujuan saat hasil lama masih tertunda. Tolak hasil yang memakai revisi lama.", en: "Change the goal while an old result is pending. Reject results from the old revision." },
    evidence: { id: "Simpan revisi aktif, keputusan dan bukti hasil akhir.", en: "Record the active revision, decision and final evidence." },
  },
  "application-security": {
    title: { id: "Latihan batas tenant", en: "Tenant boundary exercise" },
    task: { id: "Uji pembacaan record dari dua tenant sintetis dengan izin berbeda.", en: "Test record reads across two synthetic tenants with different permissions." },
    evidence: { id: "Pastikan server menolak akses lintas tenant dan tidak mengembalikan record.", en: "Verify that the server denies cross-tenant access and returns no record." },
  },
  "mcp-server-development": {
    title: { id: "Latihan interoperabilitas", en: "Interoperability exercise" },
    task: { id: "Jalankan matriks klien dan server Python serta TypeScript pada stdio lokal.", en: "Run the Python and TypeScript client/server matrix over local stdio." },
    evidence: { id: "Catat versi SDK, discovery, baca yang diizinkan dan penolakan tenant.", en: "Record SDK versions, discovery, allowed reads and tenant denial." },
  },
  "software-testing": {
    title: { id: "Latihan batas retry", en: "Retry boundary exercise" },
    task: { id: "Uji timeout berulang dan exception lain. Hapus batas retry pada salinan sementara.", en: "Test repeated timeouts and other exceptions. Remove the retry bound in a temporary copy." },
    evidence: { id: "Periksa jumlah panggilan dan pastikan mutasi terdeteksi.", en: "Check the call count and verify the mutation is detected." },
  },
  "deep-research-council": {
    title: { id: "Latihan asal bukti", en: "Evidence origin exercise" },
    task: { id: "Telusuri dua artikel yang mengutip laporan sama ke data asalnya.", en: "Trace two articles citing the same report back to the original data." },
    evidence: { id: "Catat lokasi klaim, asal data dan bukti yang belum tersedia.", en: "Record the claim location, data origin and missing evidence." },
  },
  "codebase-memory": {
    title: { id: "Latihan pemulihan memori", en: "Memory recovery exercise" },
    task: { id: "Ubah berkas sumber catatan lalu pindah cabang. Periksa kembali catatan sebelum digunakan.", en: "Change a note's source file and switch branches. Recheck the note before using it." },
    evidence: { id: "Catat digest sumber dan tandai kesimpulan yang perlu diperiksa ulang.", en: "Record the source digest and mark conclusions requiring revalidation." },
  },
};
