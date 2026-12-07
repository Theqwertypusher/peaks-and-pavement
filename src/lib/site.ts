import type { ImageMetadata } from 'astro';
import { z } from 'zod';

const FORBIDDEN_TEXT = /lorem ipsum|\bTODO\b|\bTBD\b|REPLACE[_ ]?ME|\{\{|\}\}/i;

const copy = (min: number, max: number) =>
  z
    .string()
    .trim()
    .min(min)
    .max(max)
    .refine((value) => !FORBIDDEN_TEXT.test(value), 'Placeholder text left in copy');

const httpsUrl = z.url({ protocol: /^https$/ });
const link = z.union([httpsUrl, z.string().regex(/^#[a-z][a-z0-9-]*$/), z.string().regex(/^tel:\+?[0-9-]+$/)]);

function isImageMetadata(value: unknown): value is ImageMetadata {
  return (
    typeof value === 'object' &&
    value !== null &&
    'src' in value &&
    typeof value.src === 'string' &&
    'width' in value &&
    typeof value.width === 'number' &&
    'height' in value &&
    typeof value.height === 'number'
  );
}

const image = z.custom<ImageMetadata>(isImageMetadata, 'Import the image from src/site/assets');
const photo = z.object({ src: image, alt: copy(10, 160) });
const tone = z.enum(['brand', 'accent', 'neutral']);
const badge = z.object({ label: copy(2, 28), tone });

const sectionIntro = {
  eyebrow: copy(2, 48),
  heading: copy(5, 80),
  intro: copy(20, 260),
};

const vehicle = z.object({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  name: copy(3, 40),
  series: copy(3, 40),
  badges: z.array(badge).max(2),
  pricePerDay: z.number().int().positive(),
  rating: z.object({ score: z.number().min(1).max(5), reviews: z.number().int().positive() }).optional(),
  description: copy(20, 220),
  photo,
  specs: z
    .array(z.object({ label: copy(2, 14), value: copy(1, 14), tone: z.enum(['brand', 'accent']).optional() }))
    .length(4),
  features: z
    .object({
      groups: z
        .array(z.object({ title: copy(3, 40), items: z.array(copy(2, 48)).min(1).max(10) }))
        .min(1)
        .max(6),
      note: copy(10, 160).optional(),
    })
    .optional(),
});

export const siteSchema = z.object({
  templateDemo: z.boolean(),
  business: z.object({
    name: copy(2, 60),
    tagline: copy(5, 60),
    serviceArea: copy(2, 80),
    phone: z
      .string()
      .regex(/^\+?[0-9 ()-]{7,20}$/)
      .optional(),
  }),
  url: httpsUrl,
  seo: z.object({
    title: copy(10, 60),
    description: copy(50, 160),
  }),
  nav: z
    .array(z.object({ label: copy(2, 24), href: link }))
    .min(2)
    .max(6),
  hero: z.object({
    status: z.object({ label: copy(2, 40), value: copy(2, 80) }),
    headline: copy(5, 40),
    headlineAccent: copy(5, 40),
    subheadline: copy(20, 260),
    background: image,
  }),
  fleet: z.object({
    ...sectionIntro,
    vehicles: z
      .array(vehicle)
      .min(1)
      .max(12)
      .refine(
        (vehicles) => new Set(vehicles.map((item) => item.id)).size === vehicles.length,
        'Vehicle ids must be unique',
      ),
  }),
  destinations: z.object({
    ...sectionIntro,
    items: z
      .array(z.object({ badge, distance: copy(2, 40), title: copy(3, 48), body: copy(20, 220), photo }))
      .min(2)
      .max(8),
  }),
  comparison: z.object({
    ...sectionIntro,
    columns: z.object({ topic: copy(2, 40), us: copy(2, 40), them: copy(2, 60) }),
    rows: z
      .array(z.object({ topic: copy(3, 48), us: copy(5, 120), them: copy(5, 120) }))
      .min(2)
      .max(8),
  }),
  locations: z.object({
    ...sectionIntro,
    hubs: z
      .array(
        z.object({
          name: copy(3, 48),
          badge: copy(2, 24),
          body: copy(10, 200),
          icon: z.enum(['plane', 'city', 'mountain']),
        }),
      )
      .min(1)
      .max(6),
    map: z.object({ query: copy(3, 120), title: copy(5, 80) }),
  }),
  contact: z.object({
    ...sectionIntro,
    highlights: z.array(z.object({ icon: z.enum(['verified', 'aid']), text: copy(10, 120) })).max(4),
    phonePrompt: copy(5, 60).optional(),
    successMessage: copy(10, 160),
    turnstileSiteKey: z.string().min(10),
    backdrop: image,
  }),
  about: z.object({
    eyebrow: copy(2, 48),
    heading: copy(5, 80),
    paragraphs: z.array(copy(20, 600)).min(1).max(4),
    photo,
  }),
  footer: z.object({
    note: copy(2, 120).optional(),
  }),
});

export type Site = z.infer<typeof siteSchema>;
export type SiteInput = z.input<typeof siteSchema>;
export type Vehicle = Site['fleet']['vehicles'][number];
export type BadgeTone = z.infer<typeof tone>;

export function defineSite(input: z.input<typeof siteSchema>): Site {
  const result = siteSchema.safeParse(input);
  if (!result.success) {
    throw new Error(`src/site/content.ts is invalid:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
