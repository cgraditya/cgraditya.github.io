/**
 * Nilai pilihan yang dipakai bersama oleh validasi konten (content.config.ts)
 * dan konfigurasi Pages CMS (.pages.yml). Jangan ubah sembarangan agar
 * nilai di CMS dan website tetap cocok.
 */

export const LEVEL_PRESTASI = [
  'Sekolah',
  'Kota/Kabupaten',
  'Provinsi',
  'Nasional',
  'Internasional',
] as const;

export const STATUS_KURSUS = ['ongoing', 'completed'] as const;

export const IKON_SOSIAL = ['instagram', 'tiktok', 'github', 'mail', 'link'] as const;
