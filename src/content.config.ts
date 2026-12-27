import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import type { SchemaContext } from 'astro/content/config';
import { IKON_SOSIAL, LEVEL_PRESTASI, STATUS_KURSUS } from './lib/constants';

/* -------------------------------------------------------------------------- */
/*  DATA SITUS (JSON di src/content/site/)                                     */
/* -------------------------------------------------------------------------- */

const tautan = z.object({
  label: z.string(),
  href: z.string(),
});

// Tanggal opsional yang tetap aman bila CMS menyimpan string kosong.
const tanggalOpsional = z.preprocess(
  (nilai) => (nilai === '' || nilai === null ? undefined : nilai),
  z.coerce.date().optional(),
);

/* --- Potongan skema yang dipakai versi Indonesia & Inggris ---------------- */

const seoSchema = z.object({
  titleTemplate: z.string(),
  defaultTitle: z.string(),
  description: z.string(),
  ogImage: z.string(),
  twitterHandle: z.string(),
});

const footerSchema = z.object({
  tagline: z.string(),
  navTitle: z.string(),
  socialTitle: z.string(),
  credit: z.string(),
  sourceLabel: z.string(),
});

const levelLabelsSchema = z.object({
  Sekolah: z.string(),
  'Kota/Kabupaten': z.string(),
  Provinsi: z.string(),
  Nasional: z.string(),
  Internasional: z.string(),
});

const uiSchema = z.object({
  skipToContent: z.string(),
  mainNav: z.string(),
  mobileNav: z.string(),
  footerNav: z.string(),
  socialLinks: z.string(),
  openMenu: z.string(),
  closeMenu: z.string(),
  emptyImage: z.string(),
  themeToDark: z.string(),
  themeToLight: z.string(),
  languageLabel: z.string(),
  languageId: z.string(),
  languageEn: z.string(),
  levelLabels: levelLabelsSchema,
  readMore: z.string(),
  backToBlog: z.string(),
  backToHome: z.string(),
  minRead: z.string(),
  featured: z.string(),
  draft: z.string(),
  newTab: z.string(),
  emptyDefault: z.string(),
  all: z.string(),
  filterYear: z.string(),
  filterLevel: z.string(),
  showingAchievements: z.string(),
  noFilterResult: z.string(),
  resetFilter: z.string(),
  year: z.string(),
  level: z.string(),
  rank: z.string(),
  organizer: z.string(),
  issuer: z.string(),
  certificateDate: z.string(),
  credentialId: z.string(),
  verifyCertificate: z.string(),
  openCertificate: z.string(),
  closeDialog: z.string(),
  openImage: z.string(),
  courseOngoing: z.string(),
  courseCompleted: z.string(),
  platform: z.string(),
  period: z.string(),
  skills: z.string(),
  visitCourse: z.string(),
  present: z.string(),
  projectVisit: z.string(),
  projectRepo: z.string(),
  projectTags: z.string(),
  postTags: z.string(),
  updated: z.string(),
  draftNote: z.string(),
  searchLabel: z.string(),
  searchPlaceholder: z.string(),
  filterTag: z.string(),
  showingPosts: z.string(),
  noSearchResult: z.string(),
  resetSearch: z.string(),
});

const settings = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'settings.json' }),
  schema: z.object({
    name: z.string().min(1),
    monogram: z.string(),
    handle: z.string(),
    role: z.string(),
    url: z.string(),
    email: z.string(),
    repoUrl: z.string(),
    seo: seoSchema,
    menu: z.array(tautan),
    socials: z.array(
      z.object({
        label: z.string(),
        url: z.string(),
        icon: z.enum(IKON_SOSIAL),
        handle: z.string(),
      }),
    ),
    footer: footerSchema,
    ui: uiSchema,
  }),
});

// Versi Inggris hanya berisi bagian yang diterjemahkan; identitas (nama, email,
// media sosial, dsb.) otomatis diambil dari settings.json Indonesia.
const settingsEn = defineCollection({
  loader: glob({ base: './src/content/site/en', pattern: 'settings.json' }),
  schema: z.object({
    role: z.string(),
    seo: seoSchema,
    menu: z.array(tautan),
    footer: footerSchema,
    ui: uiSchema,
  }),
});

const skemaHome = ({ image }: SchemaContext) =>
  z.object({
    hero: z.object({
      eyebrow: z.string(),
      greeting: z.string(),
      headline: z.string(),
      intro: z.string(),
      tagline: z.string(),
      photo: image().optional(),
      photoAlt: z.string(),
      primaryCta: tautan,
      secondaryCta: tautan,
      statusLabel: z.string(),
      statusValue: z.string(),
      factsTitle: z.string(),
      factLabels: z.object({
        achievements: z.string(),
        projects: z.string(),
        posts: z.string(),
      }),
    }),
    about: z.object({
      eyebrow: z.string(),
      title: z.string(),
      paragraphs: z.array(z.string()),
      linkLabel: z.string(),
      linkHref: z.string(),
    }),
    achievements: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      linkLabel: z.string(),
    }),
    blog: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      linkLabel: z.string(),
    }),
  });

const home = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'home.json' }),
  schema: skemaHome,
});

const homeEn = defineCollection({
  loader: glob({ base: './src/content/site/en', pattern: 'home.json' }),
  schema: skemaHome,
});

const skemaAbout = ({ image }: SchemaContext) =>
  z.object({
    eyebrow: z.string(),
    title: z.string(),
    lead: z.string(),
    story: z.object({
      eyebrow: z.string(),
      title: z.string(),
      paragraphs: z.array(z.string()),
      photo: image().optional(),
      photoAlt: z.string(),
      photoCaption: z.string(),
    }),
    interests: z.object({
      eyebrow: z.string(),
      title: z.string(),
      items: z.array(z.object({ title: z.string(), description: z.string() })),
    }),
    skills: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      groups: z.array(z.object({ category: z.string(), items: z.array(z.string()) })),
    }),
    timeline: z.object({
      eyebrow: z.string(),
      title: z.string(),
      description: z.string(),
      items: z.array(z.object({ period: z.string(), title: z.string(), description: z.string() })),
    }),
  });

const about = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'about.json' }),
  schema: skemaAbout,
});

const aboutEn = defineCollection({
  loader: glob({ base: './src/content/site/en', pattern: 'about.json' }),
  schema: skemaAbout,
});

const skemaContact = z.object({
  eyebrow: z.string(),
  title: z.string(),
  lead: z.string(),
  emailLabel: z.string(),
  emailNote: z.string(),
  socialTitle: z.string(),
  socialDescription: z.string(),
  directTitle: z.string(),
  copyLabel: z.string(),
  copiedLabel: z.string(),
  copyErrorLabel: z.string(),
  privacyNote: z.string(),
});

const contact = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'contact.json' }),
  schema: skemaContact,
});

const contactEn = defineCollection({
  loader: glob({ base: './src/content/site/en', pattern: 'contact.json' }),
  schema: skemaContact,
});

const skemaNotFound = z.object({
  eyebrow: z.string(),
  code: z.string(),
  title: z.string(),
  description: z.string(),
  primaryLabel: z.string(),
  secondaryLabel: z.string(),
});

const notFound = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'notfound.json' }),
  schema: skemaNotFound,
});

const notFoundEn = defineCollection({
  loader: glob({ base: './src/content/site/en', pattern: 'notfound.json' }),
  schema: skemaNotFound,
});

const skemaHalaman = z.object({
  prestasi: z.object({ eyebrow: z.string(), title: z.string(), description: z.string() }),
  sertifikat: z.object({ eyebrow: z.string(), title: z.string(), description: z.string() }),
  kursus: z.object({ eyebrow: z.string(), title: z.string(), description: z.string() }),
  proyek: z.object({ eyebrow: z.string(), title: z.string(), description: z.string() }),
  blog: z.object({ eyebrow: z.string(), title: z.string(), description: z.string() }),
});

const halaman = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'pages.json' }),
  schema: skemaHalaman,
});

const halamanEn = defineCollection({
  loader: glob({ base: './src/content/site/en', pattern: 'pages.json' }),
  schema: skemaHalaman,
});

/* -------------------------------------------------------------------------- */
/*  KONTEN PORTOFOLIO                                                          */
/* -------------------------------------------------------------------------- */

// Kolom opsional berbahasa Inggris ("en") untuk tiap entri. Bila kosong,
// website versi Inggris otomatis memakai teks Indonesia.

const achievements = defineCollection({
  loader: glob({ base: './src/content/achievements', pattern: '*.json' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      level: z.enum(LEVEL_PRESTASI),
      rank: z.string().min(1),
      organizer: z.string().min(1),
      year: z.coerce.number().int().min(2000).max(2100),
      image: image().optional(),
      imageAlt: z.string().optional(),
      summary: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      en: z
        .object({
          title: z.string().optional(),
          rank: z.string().optional(),
          organizer: z.string().optional(),
          imageAlt: z.string().optional(),
          summary: z.string().optional(),
        })
        .optional(),
    }),
});

const certificates = defineCollection({
  loader: glob({ base: './src/content/certificates', pattern: '*.json' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      issuer: z.string().min(1),
      date: z.coerce.date(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      credentialId: z.string().optional(),
      verifyUrl: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      en: z
        .object({
          title: z.string().optional(),
          issuer: z.string().optional(),
          imageAlt: z.string().optional(),
        })
        .optional(),
    }),
});

const courses = defineCollection({
  loader: glob({ base: './src/content/courses', pattern: '*.json' }),
  schema: z.object({
    name: z.string().min(1),
    platform: z.string().min(1),
    status: z.enum(STATUS_KURSUS).default('ongoing'),
    startDate: z.coerce.date(),
    endDate: tanggalOpsional,
    skills: z.array(z.string()).default([]),
    description: z.string().optional(),
    url: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    en: z
      .object({
        name: z.string().optional(),
        platform: z.string().optional(),
        description: z.string().optional(),
        skills: z.array(z.string()).optional(),
      })
      .optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '*.json' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      description: z.string().min(1),
      image: image().optional(),
      imageAlt: z.string().optional(),
      url: z.string().optional(),
      repoUrl: z.string().optional(),
      tags: z.array(z.string()).default([]),
      year: z.coerce.number().int().min(2000).max(2100),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      en: z
        .object({
          title: z.string().optional(),
          description: z.string().optional(),
          imageAlt: z.string().optional(),
          tags: z.array(z.string()).optional(),
        })
        .optional(),
    }),
});

const skemaBlog = ({ image }: SchemaContext) =>
  z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: tanggalOpsional,
    category: z.string().min(1),
    tags: z.array(z.string()).default([]),
    cover: image().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  });

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: skemaBlog,
});

// Artikel versi Inggris disimpan sebagai file terpisah di src/content/blog-en/
// dengan nama file yang sama dengan artikel Indonesianya.
const blogEn = defineCollection({
  loader: glob({ base: './src/content/blog-en', pattern: '*.md' }),
  schema: skemaBlog,
});

export const collections = {
  settings,
  settingsEn,
  home,
  homeEn,
  about,
  aboutEn,
  contact,
  contactEn,
  notFound,
  notFoundEn,
  halaman,
  halamanEn,
  achievements,
  certificates,
  courses,
  projects,
  blog,
  blogEn,
};
