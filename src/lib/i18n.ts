/**
 * Dukungan dua bahasa: Indonesia (id, alamat utama) dan Inggris (en, awalan /en/).
 *
 * Halaman Indonesia tetap di alamat lama (mis. /tentang/), sedangkan halaman
 * Inggris memakai alamat /en/... (mis. /en/about/). Semua fungsi di sini
 * membantu memetakan alamat dari satu bahasa ke bahasa lainnya.
 */

export const BAHASA = ['id', 'en'] as const;
export type Bahasa = (typeof BAHASA)[number];

export const RUTE = {
  id: {
    home: '/',
    about: '/tentang/',
    achievements: '/prestasi/',
    certificates: '/sertifikat/',
    courses: '/kursus/',
    projects: '/proyek/',
    blog: '/blog/',
    contact: '/kontak/',
  },
  en: {
    home: '/en/',
    about: '/en/about/',
    achievements: '/en/achievements/',
    certificates: '/en/certificates/',
    courses: '/en/courses/',
    projects: '/en/projects/',
    blog: '/en/blog/',
    contact: '/en/contact/',
  },
} as const;

export type HalamanKey = keyof typeof RUTE.id;

/** Alamat halaman untuk bahasa tertentu, mis. rute('en', 'about') -> /en/about/. */
export function rute(lang: Bahasa, halaman: HalamanKey): string {
  return RUTE[lang][halaman];
}

/** Tentukan bahasa dari alamat halaman (pathname). */
export function bahasaDariPath(pathname: string): Bahasa {
  const p = rapikanPath(pathname);
  return p === '/en/' || p.startsWith('/en/') ? 'en' : 'id';
}

export function bahasaDariUrl(url: URL): Bahasa {
  return bahasaDariPath(url.pathname);
}

/** Kode locale untuk tanggal dan metadata. */
export function localeUntuk(lang: Bahasa): string {
  return lang === 'en' ? 'en-US' : 'id-ID';
}

/** Kode locale Open Graph, mis. id_ID. */
export function ogLocaleUntuk(lang: Bahasa): string {
  return lang === 'en' ? 'en_US' : 'id_ID';
}

/** Rapikan path: selalu diawali "/" dan diakhiri "/" untuk halaman. */
export function rapikanPath(pathname: string): string {
  let p = (pathname || '/').split(/[?#]/)[0] || '/';
  if (!p.startsWith('/')) p = `/${p}`;
  p = p.replace(/\/index\.html$/i, '/');
  if (p !== '/' && !p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return p;
}

const ID_KE_EN: Record<string, string> = {
  '/': '/en/',
  '/tentang/': '/en/about/',
  '/prestasi/': '/en/achievements/',
  '/sertifikat/': '/en/certificates/',
  '/kursus/': '/en/courses/',
  '/proyek/': '/en/projects/',
  '/blog/': '/en/blog/',
  '/kontak/': '/en/contact/',
};

const EN_KE_ID: Record<string, string> = Object.fromEntries(
  Object.entries(ID_KE_EN).map(([id, en]) => [en, id]),
);

/**
 * Alamat padanan di bahasa tujuan untuk path saat ini.
 * Misalnya: /tentang/ -> /en/about/, /en/blog/artikel/ -> /blog/artikel/.
 */
export function rutePadanan(pathname: string, target: Bahasa): string {
  const p = rapikanPath(pathname);
  const sudahEn = p === '/en/' || p.startsWith('/en/');

  if (target === 'en') {
    if (sudahEn) return p;
    if (ID_KE_EN[p]) return ID_KE_EN[p];
    const artikel = p.match(/^\/blog\/([^/]+)\/$/);
    if (artikel) return `/en/blog/${artikel[1]}/`;
    return RUTE.en.home;
  }

  if (!sudahEn) return p;
  if (EN_KE_ID[p]) return EN_KE_ID[p];
  const artikel = p.match(/^\/en\/blog\/([^/]+)\/$/);
  if (artikel) return `/blog/${artikel[1]}/`;
  return RUTE.id.home;
}

/** Pasangan alamat Indonesia & Inggris untuk hreflang. */
export function pasanganRute(pathname: string) {
  return {
    id: rutePadanan(pathname, 'id'),
    en: rutePadanan(pathname, 'en'),
  };
}
