// @ts-check
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Alamat situs diambil dari src/content/site/settings.json (field "url").
 * Jadi Anda cukup mengganti alamat domain di satu tempat, lalu build ulang.
 */
function bacaUrlSitus() {
  const cadangan = 'https://cgraditya.vercel.app';
  try {
    const file = new URL('./src/content/site/settings.json', import.meta.url);
    const data = JSON.parse(readFileSync(file, 'utf8'));
    if (typeof data.url === 'string' && /^https?:\/\//.test(data.url)) {
      return data.url.replace(/\/+$/, '');
    }
  } catch {
    // Pakai alamat cadangan bila file pengaturan belum ada.
  }
  return cadangan;
}

export default defineConfig({
  site: bacaUrlSitus(),
  output: 'static',
  integrations: [
    sitemap({
      // Halaman 404 tidak perlu masuk sitemap.
      filter: (halaman) => !/\/404\/?$/.test(halaman),
    }),
  ],
  image: {
    // Gaya bawaan agar gambar responsif tidak melebar keluar kontainer.
    responsiveStyles: true,
  },
  // Hapus spasi berlebih di HTML hasil build agar file lebih ringan.
  compressHTML: true,
});
