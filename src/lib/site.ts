import { getEntry, type CollectionEntry } from 'astro:content';

type SiteKey = 'settings' | 'home' | 'about' | 'contact' | 'notFound' | 'halaman';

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

export function getSettings() {
  return ambilData('settings', 'settings');
}

export type Settings = Awaited<ReturnType<typeof getSettings>>;
export type UiLabels = Settings['ui'];

export function getHome() {
  return ambilData('home', 'home');
}

export function getAbout() {
  return ambilData('about', 'about');
}

export function getContact() {
  return ambilData('contact', 'contact');
}

export function getNotFound() {
  return ambilData('notFound', 'notfound');
}

export function getHalaman() {
  return ambilData('halaman', 'pages');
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
