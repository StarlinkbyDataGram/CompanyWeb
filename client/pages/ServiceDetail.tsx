import { useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { services } from "@/data/services";
import { getServiceSeoContent } from "@/data/service-seo-content";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import Picture from "@/components/site/Picture";
import { BRAND_NAME, BUSINESS_PHONE_E164, SITE_URL } from "@/lib/site";
import EnquiryPanel from "@/components/enquiry/EnquiryPanel";
import ProjectEvidence from "@/components/projects/ProjectEvidence";
import { commercialServiceProfiles } from "@/data/service-commercial";

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = services.find((s) => s.slug === slug);
  const seoExtra = getServiceSeoContent(slug);
  const commercialProfile = slug ? commercialServiceProfiles[slug] : undefined;

  if (!service) {
    return (
      <div className="container py-20">
        <h2 className="text-2xl font-bold">Service not found</h2>
        <p className="mt-4 text-foreground/70">We couldn't find the requested service.</p>
        <div className="mt-6">
          <Button asChild>
            <Link to="/services">Back to Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  const canonicalPath = `/services/${service.slug}`;
  const absoluteUrl = `${SITE_URL}${canonicalPath}`;

  const serviceSchema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.short ?? service.description,
      areaServed: { "@type": "Country", name: "Nigeria" },
      provider: {
        "@type": "Organization",
        name: BRAND_NAME,
        url: SITE_URL,
        telephone: BUSINESS_PHONE_E164,
      },
      serviceType: commercialProfile?.primaryIntent ?? "Connectivity installation and assessment",
      url: absoluteUrl,
    }),
    [absoluteUrl, service.description, service.short, service.title]
  );

  const breadcrumb = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        { "@type": "ListItem", position: 3, name: service.title, item: absoluteUrl },
      ],
    }),
    [absoluteUrl, service.title]
  );

  const faqEntities =
    seoExtra?.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })) ?? [];

  const faqSchema =
    faqEntities.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqEntities,
        }
      : null;

  const combinedSchema = useMemo(() => {
    const parts: Record<string, unknown>[] = [serviceSchema, breadcrumb];
    if (faqSchema) parts.push(faqSchema);
    return parts;
  }, [breadcrumb, faqSchema, serviceSchema]);

  const metaDescription = commercialProfile?.metaDescription ?? (() => {
    const base = service.short ?? service.description;
    const suffix = " Get a free site survey today from DataGram.";
    const combined = `${base} ${suffix}`.trim();
    return combined.length > 160 ? `${combined.slice(0, 157)}…` : combined;
  })();

  const title = commercialProfile?.seoTitle ?? `${service.title} | Connectivity Services Nigeria | DataGram`;

  return (
    <section className="py-16">
      <Seo
        title={title}
        description={metaDescription}
        canonical={canonicalPath}
        image={service.image}
        type="service"
        keywords={[service.title, "Starlink installation Nigeria", "Starlink installer Nigeria", "buy Starlink Nigeria"]}
        schema={combinedSchema}
      />
      <div className="container grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-10">
          <header>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">Service detail</p>
            <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{service.title}</h1>
            <p className="mt-4 text-lg text-foreground/75">{service.description}</p>
          </header>

          {service.highlights && (
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Highlights</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-foreground/80">
                {service.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {commercialProfile && <section className="rounded-2xl border bg-muted/30 p-6"><p className="text-xs font-semibold uppercase tracking-wider text-primary">Commercial search intent</p><h2 className="mt-2 text-2xl font-bold">Who this service is designed for</h2><div className="mt-4 grid gap-6 md:grid-cols-2"><div><h3 className="font-semibold">Typical customers</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-foreground/80">{commercialProfile.targetCustomers.map((item) => <li key={item}>{item}</li>)}</ul></div><div><h3 className="font-semibold">What must be assessed</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-foreground/80">{commercialProfile.assessmentFactors.map((item) => <li key={item}>{item}</li>)}</ul></div></div>{commercialProfile.phase3Tool && <div data-phase3-tool={commercialProfile.phase3Tool} className="mt-5 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">Power runtime estimator integration point reserved for Phase 3. No non-functional control is displayed.</div>}</section>}

          {seoExtra?.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-foreground/80">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          ))}

          {seoExtra && (
            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-2xl font-bold tracking-tight">Questions about this service</h2>
              <dl className="mt-4 space-y-4">
                {seoExtra.faqs.map((f) => (
                  <div key={f.question}>
                    <dt className="font-semibold">{f.question}</dt>
                    <dd className="mt-1 text-sm text-foreground/75">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <div className="rounded-md border bg-card p-4">
            <h2 className="text-lg font-semibold">Book {service.title.toLowerCase()} with DataGram</h2>
            <p className="mt-2 text-sm text-foreground/70">
              Share your location, timeline, and photos of the install path. We will confirm materials, crew size, and whether a long-range or power add-on applies.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/contact">Request a quote</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/faq">Read Nigeria FAQ</Link>
              </Button>
            </div>
          </div>

          <ProjectEvidence serviceSlug={service.slug} limit={3} />

          <EnquiryPanel context={{ type: "service", subject: service.title, contextId: service.id, sourcePath: canonicalPath }} />

          <p className="text-sm text-foreground/70">
            For official hardware specifications and subscription classes, also reference{" "}
            <a className="text-primary underline-offset-4 hover:underline" href="https://www.starlink.com" target="_blank" rel="noreferrer">
              starlink.com
            </a>{" "}
            when comparing generations or international roaming rules.
          </p>
        </div>

        <aside className="space-y-4">
          <div className="rounded-md border bg-card p-4">
            {service.image && (
              <Picture sizes="(max-width: 1024px) 100vw, 40vw"
                src={service.image}
                alt={`${service.title} — Starlink installation Nigeria portfolio image by DataGram`}
                className="mb-4 w-full rounded-md object-cover"
                loading="lazy"
                width="900"
                height="600"
              />
            )}
            <p className="text-sm text-foreground/70">Representative project imagery—swap for location-specific photos when available.</p>
          </div>
          <div className="rounded-md border bg-muted/40 p-4 text-sm text-foreground/80">
            <p className="font-semibold text-foreground">Helpful links</p>
            <ul className="mt-2 list-disc space-y-2 pl-4">
              {seoExtra?.relatedLinks?.map((link) => (
                <li key={link.href}>
                  <Link className="text-primary underline-offset-4 hover:underline" to={link.href}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" to="/locations">
                  City installation pages
                </Link>
              </li>
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" to="/guide/starlink-nigeria">
                  Complete Nigeria guide
                </Link>
              </li>
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" to="/our-work">
                  Our Work
                </Link>
              </li>
              <li>
                <Link className="text-primary underline-offset-4 hover:underline" to="/gallery">
                  Installation gallery
                </Link>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
