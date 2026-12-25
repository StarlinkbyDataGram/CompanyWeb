import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import type { BlogIndexEntry } from "@/data/blog/blog-index";

export default function ArticleDiscoveryCard({ article }: { article: BlogIndexEntry }) {
  return <article className="flex h-full flex-col rounded-xl border bg-card p-5 shadow-sm">
    <p className="text-xs font-semibold uppercase tracking-wide text-primary">{article.category}</p>
    <h3 className="mt-2 text-lg font-bold leading-snug"><Link className="hover:text-primary" to={`/blog/${article.slug}`}>{article.title}</Link></h3>
    <p className="mt-3 line-clamp-3 text-sm leading-6 text-foreground/70">{article.excerpt}</p>
    <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-xs text-foreground/60"><span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5"/>{article.updated ? "Reviewed " + article.updated : "Published " + article.date}</span><Link className="inline-flex items-center font-medium text-primary" to={`/blog/${article.slug}`}>Read <ArrowRight className="ml-1 h-3.5 w-3.5"/></Link></div>
  </article>;
}
