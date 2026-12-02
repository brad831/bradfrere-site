import site from './data/site.json';
const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/**/*.{jpg,jpeg,png}', { eager: true });
export function img(slug: string, file: string): ImageMetadata {
  const m = files[`/src/assets/projects/${slug}/${file}`];
  if (!m) throw new Error(`Missing image ${slug}/${file}`);
  return m.default;
}
export type Project = (typeof site.projects)[keyof typeof site.projects];
export const order: string[] = site.order;
export const projects = site.projects as Record<string, any>;
export const archive = site.archive;
export const ordered = order.map((s) => projects[s]);
