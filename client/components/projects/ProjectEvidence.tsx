import { Link } from "react-router-dom";
import Picture from "@/components/site/Picture";
import { ourWorkProjects } from "@/data/our-work-projects";

const categoriesByService: Record<string, string[]> = {
  "whole-premises": ["enterprise", "government", "estate", "home"],
  "long-range": ["enterprise", "estate"],
  "enterprise-plans": ["enterprise", "government"],
  "backup-power": ["enterprise", "maritime", "home"],
  "sales-installation": ["residential", "home", "enterprise"],
  "global-roaming": ["maritime"],
};

export default function ProjectEvidence({ serviceSlug, limit = 3 }: { serviceSlug: string; limit?: number }) {
  const categories = categoriesByService[serviceSlug] || [];
  const projects = ourWorkProjects.filter((project) => categories.includes(project.category) && project.imageFiles.length > 0).slice(0, limit);
  if (!projects.length) return null;
  return <section><h2 className="text-2xl font-bold">Related DataGram project evidence</h2><p className="mt-2 text-sm text-muted-foreground">Published installation records from the existing DataGram project library. Outcomes are not used as performance guarantees.</p><div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{projects.map((project) => <article key={project.id} className="overflow-hidden rounded-xl border bg-card"><Picture src={`/images/installations/${project.folder}/${project.imageFiles[0]}`} alt={project.altTexts[0] || project.displayName} className="aspect-[4/3] w-full object-cover" loading="lazy" /><div className="p-4"><h3 className="font-semibold">{project.displayName}</h3><p className="mt-1 text-sm text-muted-foreground">{project.location}, {project.state}</p></div></article>)}</div><Link className="mt-4 inline-flex text-sm font-medium text-primary underline" to="/our-work">Review the full project gallery</Link></section>;
}
