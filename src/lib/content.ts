import { getCollection, type CollectionEntry } from 'astro:content';
import { LEVEL_PRESTASI } from './constants';

export type Achievement = CollectionEntry<'achievements'>;
export type Certificate = CollectionEntry<'certificates'>;
export type Course = CollectionEntry<'courses'>;
export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'>;

/**
 * Saat `npm run dev`, draft ikut tampil (dengan tanda DRAFT) supaya mudah
 * dipratinjau. Saat build produksi, draft selalu disembunyikan.
 */
const modePengembangan = import.meta.env.DEV;

export async function getAchievements() {
  const items = await getCollection('achievements', ({ data }) => modePengembangan || !data.draft);
  return items.sort((a, b) => b.data.year - a.data.year || a.data.title.localeCompare(b.data.title, 'id'));
}

export async function getCertificates() {
  const items = await getCollection('certificates', ({ data }) => modePengembangan || !data.draft);
  return items.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getCourses() {
  const items = await getCollection('courses', ({ data }) => modePengembangan || !data.draft);
  // Kursus yang sedang diikuti tampil paling atas, lalu yang terbaru.
  return items.sort((a, b) => {
    if (a.data.status !== b.data.status) return a.data.status === 'ongoing' ? -1 : 1;
    return b.data.startDate.getTime() - a.data.startDate.getTime();
  });
}

export async function getProjects() {
  const items = await getCollection('projects', ({ data }) => modePengembangan || !data.draft);
  return items.sort((a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.year - a.data.year);
}

type OpsiPost = { includeDrafts?: boolean };

export async function getBlogPosts({ includeDrafts = modePengembangan }: OpsiPost = {}) {
  const items = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);
  return items.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/* -------------------------------------------------------------------------- */
/*  Format tanggal & waktu baca                                                */
/* -------------------------------------------------------------------------- */

const formatterTanggal = new Intl.DateTimeFormat('id-ID', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const formatterBulanTahun = new Intl.DateTimeFormat('id-ID', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatTanggal(date: Date) {
  return formatterTanggal.format(date);
}

export function formatBulanTahun(date: Date) {
  return formatterBulanTahun.format(date);
}

/** Ubah Markdown menjadi teks biasa (untuk pencarian dan hitung kata). */
export function teksPolos(body = '') {
  return body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^\s{0,3}(?:#{1,6}|>|[-*+]|\d+\.)\s+/gm, ' ')
    .replace(/[#>*_~|`-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Estimasi waktu baca dari isi Markdown, dibulatkan ke atas (200 kata/menit). */
export function hitungWaktuBaca(body = '') {
  const jumlahKata = teksPolos(body).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(jumlahKata / 200));
}

/* -------------------------------------------------------------------------- */
/*  Utilitas kecil                                                             */
/* -------------------------------------------------------------------------- */

export function indeksLevel(level: (typeof LEVEL_PRESTASI)[number]) {
  return LEVEL_PRESTASI.indexOf(level);
}

/** Hanya izinkan tautan http/https untuk tautan eksternal dari konten. */
export function isHttpUrl(url?: string): url is string {
  return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
}

/** Format tanggal opsional (mis. tanggal selesai kursus). */
export function formatTanggalOpsional(date?: Date) {
  return date ? formatTanggal(date) : '';
}

/** Ganti placeholder {tampil} dan {total} pada teks dari pengaturan. */
export function isiTemplate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}
