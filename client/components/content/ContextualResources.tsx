import { Link } from "react-router-dom";
import { ArrowRight, Wrench } from "lucide-react";
import { classifyArticle } from "@/data/content-inventory";
import type { BlogIndexEntry } from "@/data/blog/blog-index";
import { trackEvent } from "@/lib/analytics";

export default function ContextualResources({ article }: { article: BlogIndexEntry }) {
  const classification = classifyArticle(article);
  return <section className="not-prose mt-10 rounded-2xl border border-primary/25 bg-primary/5 p-6" aria-labelledby="use-this-guide-next">
    <div className="flex items-start gap-3"><Wrench className="mt-1 h-5 w-5 shrink-0 text-primary"/><div><h2 id="use-this-guide-next" className="text-xl font-bold">Use this guide for your next step</h2><p className="mt-2 text-sm text-foreground/70">These resources match this article’s {classification.primaryTopic.replace("-", " ")} topic. Review the guidance first, then use a planner or service only if it helps your situation.</p></div></div>
    <div className="mt-5 grid gap-3 sm:grid-cols-2">{classification.resources.map((resource) => <Link key={resource.href} to={resource.href} onClick={() => trackEvent(resource.kind === "tool" ? "article_to_tool" : resource.kind === "product" ? "article_to_product" : "article_to_service", { article_slug: article.slug, destination: resource.href, topic: classification.primaryTopic })} className="group rounded-xl border bg-background p-4 transition hover:border-primary"><span className="text-xs font-semibold uppercase tracking-wide text-foreground/55">{resource.kind}</span><span className="mt-1 flex items-center justify-between font-semibold">{resource.label}<ArrowRight className="h-4 w-4 transition group-hover:translate-x-1"/></span></Link>)}</div>
  </section>;
}
