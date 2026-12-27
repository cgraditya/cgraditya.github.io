import { getCollection, type CollectionEntry } from 'astro:content';
import { LEVEL_PRESTASI } from './constants';
import type { Bahasa } from './i18n';

export type Achievement = CollectionEntry<'achievements'>;
export type Certificate = CollectionEntry<'certificates'>;
export type Course = CollectionEntry<'courses'>;
export type Project = CollectionEntry<'projects'>;
export type Post = CollectionEntry<'blog'> | CollectionEntry<'blogEn'>;

/**
 * Saat `npm run dev`, draft ikut tampil (dengan tanda DRAFT) supaya mudah
 * dipratinjau. Saat build produksi, draft selalu disembunyikan.
 */
const modePengembangan = import.meta.env.DEV;

/**
 * Untuk bahasa Inggris, kolom di dalam objek "en" pada tiap entri menimpa
 * kolom Indonesia. Kolom yang kosong/tidak diisi tetap memakai teks Indonesia.
 */
function terjemahkanData<T extends object>(data: T, lang: Bahasa): T {
  if (lang !== 'en') return data;
  const en = (data as { en?: Record<string, unknown> }).en;
  if (!en) return data;
  const hasil: Record<string, unknown> = { ...(data as Record<string, unknown>) };
  for (const [kunci, nilai] of Object.entries(en)) {
    if (nilai === undefined || nilai === null) continue;
    if (typeof nilai === 'string' && nilai.trim() === '') continue;
    if (Array.isArray(nilai) && nilai.length === 0) continue;
    hasil[kunci] = nilai;
  }
  return hasil as T;
}

function urutkanJudul(lang: Bahasa) {
  return lang === 'en' ? 'en' : 'id';
}

export async function getAchievements(lang: Bahasa = 'id'): Promise<Achievement[]> {
  const items = await getCollection('achievements', ({ data }) => modePengembangan || !data.draft);
  return items
    .map((item) => ({ ...item, data: terjemahkanData(item.data, lang) }))
    .sort(
      (a, b) =>
        b.data.year - a.data.year || a.data.title.localeCompare(b.data.title, urutkanJudul(lang)),
    );
}

export async function getCertificates(lang: Bahasa = 'id'): Promise<Certificate[]> {
  const items = await getCollection('certificates', ({ data }) => modePengembangan || !data.draft);
  return items
    .map((item) => ({ ...item, data: terjemahkanData(item.data, lang) }))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getCourses(lang: Bahasa = 'id'): Promise<Course[]> {
  const items = await getCollection('courses', ({ data }) => modePengembangan || !data.draft);
  // Kursus yang sedang diikuti tampil paling atas, lalu yang terbaru.
  return items
    .map((item) => ({ ...item, data: terjemahkanData(item.data, lang) }))
    .sort((a, b) => {
      if (a.data.status !== b.data.status) return a.data.status === 'ongoing' ? -1 : 1;
      return b.data.startDate.getTime() - a.data.startDate.getTime();
    });
}

export async function getProjects(lang: Bahasa = 'id'): Promise<Project[]> {
  const items = await getCollection('projects', ({ data }) => modePengembangan || !data.draft);
  return items
    .map((item) => ({ ...item, data: terjemahkanData(item.data, lang) }))
    .sort(
      (a, b) => Number(b.data.featured) - Number(a.data.featured) || b.data.year - a.data.year,
    );
}

type OpsiPost = { includeDrafts?: boolean; lang?: Bahasa };

export async function getBlogPosts({
  includeDrafts = modePengembangan,
  lang = 'id',
}: OpsiPost = {}): Promise<Post[]> {
  const itemsId = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);
  let items: Post[] = itemsId;

  if (lang === 'en') {
    // Artikel Inggris memakai file pasangan di src/content/blog-en/ dengan nama
    // yang sama. Bila terjemahannya belum ada (atau masih draft saat build
    // produksi), artikel Indonesia dipakai agar tautan bahasa tidak rusak.
    const itemsEn = await getCollection('blogEn');
    const peta = new Map(itemsEn.map((post) => [post.id, post]));
    items = itemsId.flatMap((postId): Post[] => {
      const en = peta.get(postId.id);
      if (!en) return [postId];
      if (!includeDrafts && en.data.draft) return [postId];
      return [en];
    });
  }

  return items.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** Ambil satu artikel berdasarkan slug sesuai bahasa (Inggris bila ada). */
export async function getBlogPost(
  slug: string,
  lang: Bahasa = 'id',
): Promise<Post | undefined> {
  const postsId = await getCollection('blog');
  const idPost = postsId.find((post) => post.id === slug);
  if (!idPost) return undefined;
  if (lang === 'en') {
    const postsEn = await getCollection('blogEn');
    const enPost = postsEn.find((post) => post.id === slug);
    if (enPost && (modePengembangan || !enPost.data.draft)) return enPost;
  }
  return idPost;
}

/* -------------------------------------------------------------------------- */
/*  Format tanggal & waktu baca                                                */
/* -------------------------------------------------------------------------- */

const formatterTanggal: Record<Bahasa, Intl.DateTimeFormat> = {
  id: new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  en: new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
};

const formatterBulanTahun: Record<Bahasa, Intl.DateTimeFormat> = {
  id: new Intl.DateTimeFormat('id-ID', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
  en: new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }),
};

export function formatTanggal(date: Date, lang: Bahasa = 'id') {
  return formatterTanggal[lang].format(date);
}

export function formatBulanTahun(date: Date, lang: Bahasa = 'id') {
  return formatterBulanTahun[lang].format(date);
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
export function formatTanggalOpsional(date?: Date, lang: Bahasa = 'id') {
  return date ? formatTanggal(date, lang) : '';
}

/** Ganti placeholder {tampil} dan {total} pada teks dari pengaturan. */
export function isiTemplate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ''));
}
