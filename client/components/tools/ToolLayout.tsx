import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Seo from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { BRAND_NAME } from "@/lib/site";
import { tools, TOOL_PATHS } from "@/data/tools";
import { trackEvent } from "@/lib/analytics";

export default function ToolLayout({ toolId, title, description, intro, children, questions }: { toolId: string; title: string; description: string; intro: string; children: ReactNode; questions: { q: string; a: string }[] }) {
  useEffect(() => trackEvent("tool_landing_visit", { tool_id: toolId }), [toolId]);
  const related = tools.filter((tool) => tool.id !== toolId).slice(0, 3);
  const schema = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: questions.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  const path = tools.find((tool) => tool.id === toolId)?.path || TOOL_PATHS.centre;
  return <>
    <Seo title={`${title} | Free Connectivity Planning Tool | ${BRAND_NAME}`} description={description} canonical={path} keywords={[title, "connectivity planning Nigeria", "free internet planning tool"]} schema={schema} />
    <section className="border-b bg-gradient-to-br from-primary/10 via-background to-background py-14"><div className="container max-w-5xl"><Link className="text-sm font-medium text-primary underline" to={TOOL_PATHS.centre}>Tools Centre</Link><h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1><p className="mt-4 max-w-3xl text-lg text-foreground/75">{intro}</p><p className="mt-3 text-sm text-foreground/60">Free to use. No registration or contact details required.</p></div></section>
    <section className="py-10"><div className="container max-w-5xl">{children}</div></section>
    <section className="border-y bg-muted/30 py-12"><div className="container max-w-5xl"><h2 className="text-2xl font-bold">Practical questions</h2><dl className="mt-6 grid gap-5 md:grid-cols-2">{questions.map(({ q, a }) => <div key={q} className="rounded-xl border bg-background p-5"><dt className="font-semibold">{q}</dt><dd className="mt-2 text-sm text-foreground/70">{a}</dd></div>)}</dl></div></section>
    <section className="py-12"><div className="container max-w-5xl"><h2 className="text-2xl font-bold">Related planning tools</h2><div className="mt-5 grid gap-4 md:grid-cols-3">{related.map((tool) => <Link key={tool.id} to={tool.path} className="rounded-xl border p-5 transition hover:border-primary"><tool.icon className="h-6 w-6 text-primary"/><h3 className="mt-3 font-semibold">{tool.name}</h3><p className="mt-2 text-sm text-foreground/70">{tool.description}</p><span className="mt-4 inline-flex items-center text-sm font-medium text-primary">Open tool <ArrowRight className="ml-1 h-4 w-4"/></span></Link>)}</div><Button asChild variant="outline" className="mt-6"><Link to={TOOL_PATHS.centre}>View all tools</Link></Button></div></section>
  </>;
}
