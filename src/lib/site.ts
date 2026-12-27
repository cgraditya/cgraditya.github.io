import { getEntry, type CollectionEntry } from 'astro:content';
import type { Bahasa } from './i18n';

type SiteKey =
  | 'settings'
  | 'settingsEn'
  | 'home'
  | 'homeEn'
  | 'about'
  | 'aboutEn'
  | 'contact'
  | 'contactEn'
  | 'notFound'
  | 'notFoundEn'
  | 'halaman'
  | 'halamanEn';

async function ambilData<K extends SiteKey>(
  collection: K,
  id: string,
): Promise<CollectionEntry<K>['data']> {
  const entry = (await getEntry(collection, id)) as CollectionEntry<K> | undefined;
  if (!entry) {
    throw new Error(
      `Data "${collection}/${id}" tidak ditemukan di src/content/site. Pastikan file JSON-nya ada dan valid.`,
    );
  }
  return entry.data;
}

/**
 * Pengaturan situs sesuai bahasa. Versi Inggris memakai identitas yang sama
 * (nama, email, media sosial, dsb.) dan hanya mengganti bagian teksnya.
 */
export async function getSettings(lang: Bahasa = 'id'): Promise<Settings> {
  const dasar = await ambilData('settings', 'settings');
  if (lang === 'id') return dasar;
  const en = await ambilData('settingsEn', 'settings');
  return {
    ...dasar,
    role: en.role,
    seo: en.seo,
    menu: en.menu,
    footer: en.footer,
    ui: en.ui,
  };
}

export type Settings = CollectionEntry<'settings'>['data'];
export type UiLabels = Settings['ui'];

export function getHome(lang: Bahasa = 'id') {
  return ambilData(lang === 'en' ? 'homeEn' : 'home', 'home');
}

export function getAbout(lang: Bahasa = 'id') {
  return ambilData(lang === 'en' ? 'aboutEn' : 'about', 'about');
}

export function getContact(lang: Bahasa = 'id') {
  return ambilData(lang === 'en' ? 'contactEn' : 'contact', 'contact');
}

export function getNotFound(lang: Bahasa = 'id') {
  return ambilData(lang === 'en' ? 'notFoundEn' : 'notFound', 'notfound');
}

export function getHalaman(lang: Bahasa = 'id') {
  return ambilData(lang === 'en' ? 'halamanEn' : 'halaman', 'pages');
}

/** Nama tingkat prestasi sesuai bahasa (mis. Sekolah -> School). */
export function labelLevel(ui: UiLabels, level: string) {
  return (ui.levelLabels as Record<string, string>)[level] ?? level;
}

/** Gabungkan judul halaman dengan template, mis. "%s — cgraditya". */
export function judulHalaman(template: string, judul: string) {
  return template.includes('%s') ? template.replace('%s', judul) : `${judul} — ${template}`;
}

/** Ubah path relatif menjadi URL absolut berdasarkan alamat situs. */
export function urlAbsolut(baseUrl: string, path: string) {
  try {
    return new URL(path, baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`).href;
  } catch {
    return path;
  }
}
