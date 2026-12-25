import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Search } from "lucide-react";
import Seo from "@/components/Seo";
import ArticleDiscoveryCard from "@/components/content/ArticleDiscoveryCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { blogIndex } from "@/data/blog/blog-index";
import { classifyArticle, knowledgeTopics, type ContentTopic } from "@/data/content-inventory";
import { BRAND_NAME } from "@/lib/site";

export default function KnowledgeCentre() {
  const [topic,setTopic]=useState<ContentTopic|"all">("all"); const [query,setQuery]=useState("");
  const articles=useMemo(()=>blogIndex.filter(article=>{const c=classifyArticle(article); const knowledge=["equipment","pricing","residential","enterprise","maritime","wifi","long-range","power","installation","location"].includes(c.primaryTopic); const needle=query.trim().toLowerCase(); return knowledge&&(topic==="all"||c.primaryTopic===topic)&&(!needle||`${article.title} ${article.excerpt} ${article.category}`.toLowerCase().includes(needle));}).slice(0,36),[query,topic]);
  return <>
    <Seo title={`Connectivity Knowledge Centre | Starlink, Wi-Fi & Power | ${BRAND_NAME}`} description="Research Starlink equipment, pricing, installations, enterprise and maritime connectivity, whole-building Wi-Fi and backup power with DataGram's practical guides." canonical="/knowledge-centre" keywords={["Starlink buying guides Nigeria","connectivity planning Nigeria","enterprise Wi-Fi guides"]}/>
    <section className="border-b bg-gradient-to-br from-primary/10 via-background to-background py-16"><div className="container max-w-6xl"><BookOpen className="h-9 w-9 text-primary"/><h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">Connectivity Knowledge Centre</h1><p className="mt-4 max-w-3xl text-lg text-foreground/70">Learn, compare and plan before choosing equipment or requesting a site assessment. Existing article URLs remain unchanged; this hub organises them by customer decision.</p><div className="mt-6 flex flex-wrap gap-3"><Button asChild><Link to="/tools">Use planning tools</Link></Button><Button asChild variant="outline"><Link to="/support">Troubleshoot a problem</Link></Button></div></div></section>
    <section className="py-10"><div className="container max-w-6xl"><h2 className="text-2xl font-bold">Browse by planning topic</h2><div className="mt-5 flex flex-wrap gap-2"><Button variant={topic==="all"?"default":"outline"} onClick={()=>setTopic("all")}>All topics</Button>{knowledgeTopics.map(item=><Button key={item.id} variant={topic===item.id?"default":"outline"} onClick={()=>setTopic(item.id)}>{item.label}</Button>)}</div><div className="relative mt-6 max-w-2xl"><Search className="absolute left-3 top-3 h-4 w-4 text-foreground/50"/><Input aria-label="Search Knowledge Centre" className="pl-9" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search equipment, costs, installation, maritime…"/></div><p className="mt-3 text-sm text-foreground/60" role="status">{articles.length} guides shown</p></div></section>
    <section className="pb-14"><div className="container max-w-6xl"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articles.map(article=><ArticleDiscoveryCard key={article.slug} article={article}/>)}</div></div></section>
    <section className="border-y bg-muted/30 py-12"><div className="container max-w-5xl"><h2 className="text-2xl font-bold">Move from research to a practical brief</h2><p className="mt-3 max-w-3xl text-foreground/70">Use the Solution Finder if you are unsure which path fits. More specific calculators cover kit selection, internet cost, Wi-Fi coverage, point-to-point links and backup power.</p><Button asChild className="mt-5"><Link to="/tools/solution-finder">Start with the Solution Finder</Link></Button></div></section>
  </>;
}
