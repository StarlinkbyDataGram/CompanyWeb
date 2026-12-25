import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { LifeBuoy, Search } from "lucide-react";
import Seo from "@/components/Seo";
import ArticleDiscoveryCard from "@/components/content/ArticleDiscoveryCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { blogIndex } from "@/data/blog/blog-index";
import { classifyArticle, supportTopics, type ContentTopic } from "@/data/content-inventory";
import { BRAND_NAME } from "@/lib/site";

export default function Support() {
  const [topic, setTopic] = useState<ContentTopic | "all">("all");
  const [query, setQuery] = useState("");
  const articles = useMemo(() => blogIndex.filter((article) => {
    const classification = classifyArticle(article);
    const isSupport = ["setup", "troubleshooting", "wifi", "power"].includes(classification.primaryTopic);
    const matchesTopic = topic === "all" || classification.primaryTopic === topic;
    const needle = query.trim().toLowerCase();
    return isSupport && matchesTopic && (!needle || `${article.title} ${article.excerpt}`.toLowerCase().includes(needle));
  }).slice(0, 30), [query, topic]);
  return <>
    <Seo title={`Starlink & Network Support Centre | ${BRAND_NAME}`} description="Find practical DataGram guides for Starlink activation, router faults, unstable internet, Wi-Fi coverage, equipment configuration and backup power." canonical="/support" keywords={["Starlink troubleshooting Nigeria", "Starlink router support", "Wi-Fi support Nigeria"]}/>
    <section className="border-b bg-gradient-to-br from-primary/10 via-background to-background py-16"><div className="container max-w-6xl"><LifeBuoy className="h-9 w-9 text-primary"/><h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">Support Centre</h1><p className="mt-4 max-w-3xl text-lg text-foreground/70">Start with practical checks for setup, connection, Wi-Fi and power problems. DataGram can assist with installations and local network work; Starlink remains responsible for its account, billing, plan and warranty decisions.</p></div></section>
    <section className="py-10"><div className="container max-w-6xl"><h2 className="text-2xl font-bold">Find the right troubleshooting path</h2><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{supportTopics.map((item) => <button key={item.id} onClick={() => setTopic(item.id)} className={`rounded-xl border p-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${topic === item.id ? "border-primary bg-primary/5" : "hover:border-primary/60"}`}><span className="font-semibold">{item.label}</span><span className="mt-2 block text-sm text-foreground/65">{item.description}</span></button>)}</div><div className="mt-6 flex gap-3"><div className="relative max-w-xl flex-1"><Search className="absolute left-3 top-3 h-4 w-4 text-foreground/50"/><Input aria-label="Search support guides" className="pl-9" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search router, activation, power, cable…"/></div>{(topic!=="all"||query)&&<Button variant="outline" onClick={()=>{setTopic("all");setQuery("");}}>Reset</Button>}</div><p className="mt-3 text-sm text-foreground/60" role="status">{articles.length} relevant guides shown</p></div></section>
    <section className="pb-14"><div className="container max-w-6xl"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articles.map((article)=><ArticleDiscoveryCard key={article.slug} article={article}/>)}</div>{articles.length===0&&<p className="rounded-xl border border-dashed p-8 text-center">No matching guide. Try a broader term or <Link className="text-primary underline" to="/contact">describe the issue to DataGram</Link>.</p>}</div></section>
    <section className="border-y bg-muted/30 py-12"><div className="container max-w-5xl grid gap-6 md:grid-cols-2"><div><h2 className="text-2xl font-bold">When the local network is the problem</h2><p className="mt-3 text-foreground/70">Dead zones, concrete walls and poor router placement can persist even when the internet source is healthy.</p><Button asChild className="mt-5"><Link to="/tools/wifi-coverage-planner">Plan Wi-Fi coverage</Link></Button></div><div><h2 className="text-2xl font-bold">When official Starlink help is required</h2><p className="mt-3 text-foreground/70">Use the Starlink app or official support for account access, billing disputes, plan eligibility, warranty decisions and supplier-controlled service availability.</p><Button asChild variant="outline" className="mt-5"><a href="https://www.starlink.com/support" target="_blank" rel="noreferrer">Open official Starlink support</a></Button></div></div></section>
  </>;
}
