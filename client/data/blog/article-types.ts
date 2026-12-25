/** Shared types and helpers for long-form SEO blog articles. */
export type ArticleBlock =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "table"; caption?: string; headers: string[]; rows: string[][] };

export type ArticleFaq = { question: string; answer: string };

export type SeoArticle = {
  slug: string;
  title: string;
  /** Optional document title tag. When set, used as-is (include brand suffix). Falls back to `${title} | DataGram Nigeria`. */
  seoTitle?: string;
  excerpt: string;
  metaDescription: string;
  author: string;
  /** Original publication date. Shown on the page and used as datePublished. */
  date: string;
  /** Set only when the article was materially updated after publication. */
  updated?: string;
  /** Publishing governance for claims that require periodic technical or commercial review. */
  governance?: {
    timeSensitive?: boolean;
    technicalSources?: { label: string; url?: string; checkedOn?: string }[];
    pricingVerifiedOn?: string;
    reviewBy?: string;
    verificationRequirements?: string[];
  };
  /** When true, the post stays out of the blog index, the public route, and the sitemap. */
  draft?: boolean;
  readTime: string;
  category: string;
  image: string;
  imageAlt: string;
  imageFile: string;
  /** Placement note for hero — format: IMAGE: filename — reason. Renders as JSX comment + data-dg-placement. */
  imageComment?: string;
  featured: boolean;
  /** @deprecated Use blocks — kept for legacy entries */
  paragraphs?: string[];
  blocks?: ArticleBlock[];
  cta?: string;
  faqs?: ArticleFaq[];
  /** Reader-facing related links. Rendered on the article page. */
  related?: { label: string; href: string }[];
  serviceCta: { label: string; href: string; blurb: string };
};

export const img = (file: string) => `/images/${file}`;

export function blocks(...items: ArticleBlock[]): ArticleBlock[] {
  return items;
}

export function p(text: string): ArticleBlock {
  return { type: "p", text };
}

export function h2(text: string): ArticleBlock {
  return { type: "h2", text };
}

export function h3(text: string): ArticleBlock {
  return { type: "h3", text };
}

export function table(headers: string[], rows: string[][], caption?: string): ArticleBlock {
  return { type: "table", headers, rows, caption };
}

export function faqs(...items: ArticleFaq[]): ArticleFaq[] {
  return items;
}
