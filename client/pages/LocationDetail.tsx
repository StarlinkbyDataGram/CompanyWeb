import { Link, useParams } from "react-router-dom";
import Seo from "@/components/Seo";
import { getLocationBySlug } from "@/data/locations";
import { services } from "@/data/services";
import { Button } from "@/components/ui/button";
import { BUSINESS_PHONE_E164, SITE_URL } from "@/lib/site";
import EnquiryPanel from "@/components/enquiry/EnquiryPanel";

export default function LocationDetail() {
  const { slug } = useParams();
  const location = getLocationBySlug(slug);

  if (!location) {
    return (
      <div className="container py-20">
        <h1 className="text-2xl font-bold">Location not found</h1>
        <p className="mt-3 text-foreground/70">Try another city from the locations hub.</p>
        <Button asChild className="mt-6">
          <Link to="/locations">View locations</Link>
        </Button>
      </div>
    );
  }

  const path = `/locations/${location.slug}`;
  const related = services.filter((s) => location.relatedServiceSlugs.includes(s.slug));

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Starlink installation ${location.name}`,
    serviceType: "Starlink installation",
    description: location.metaDescription,
    areaServed: { "@type": "City", name: location.name, containedInPlace: { "@type": "Country", name: "Nigeria" } },
    provider: {
      "@type": "Organization",
      name: "DataGram",
      url: SITE_URL,
      telephone: BUSINESS_PHONE_E164,
    },
    url: `${SITE_URL}${path}`,
  };

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Locations", item: `${SITE_URL}/locations` },
      { "@type": "ListItem", position: 3, name: location.name, item: `${SITE_URL}${path}` },
    ],
  };

  const localFaqs = [
    {
      q: `How fast can DataGram survey Starlink in ${location.name}?`,
      a: "Scheduling depends on crew routing, roof access, weather and the exact address. Share the location and photos so DataGram can confirm availability.",
    },
    {
      q: `Does DataGram handle estates and landlords in ${location.name}?`,
      a: "Yes. We prepare simple scope notes you can share with facility managers and follow approved routing paths for drilling and cable trays.",
    },
    {
      q: "Can businesses request after-hours installation?",
      a: "Share the required work window during assessment. DataGram will confirm whether the timing and location can be supported before quotation.",
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: localFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="flex flex-col">
      <Seo
        title={location.title}
        description={location.metaDescription}
        canonical={path}
        schema={[serviceSchema, breadcrumb, faqSchema]}
        keywords={[
          `Starlink installation ${location.name}`,
          "Starlink installer Nigeria",
          "buy Starlink Nigeria",
          "Starlink setup Nigeria",
        ]}
      />
      <article>
        <section className="border-b bg-muted/30 py-14 md:py-20">
          <div className="container">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary">{location.regionLabel}</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">{location.headline}</h1>
            <p className="mt-4 text-lg leading-relaxed text-foreground/80">{location.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/contact">Request install in {location.name}</Link>
              </Button>
              {location.relatedInstallationPath && (
                <Button asChild variant="outline">
                  <Link to={location.relatedInstallationPath}>
                    {location.relatedInstallationLabel ?? `${location.name} installation page`}
                  </Link>
                </Button>
              )}
              <Button asChild variant="outline">
                <Link to="/faq">Read Nigeria FAQ</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/our-work">Our Work</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="container space-y-10">
            {location.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
                <div className="mt-3 space-y-4 text-base leading-relaxed text-foreground/80">
                  {section.paragraphs.map((p, i) => (
                    <p key={`${section.heading}-${i}`}>{p}</p>
                  ))}
                </div>
              </div>
            ))}

            <section className="rounded-2xl border bg-muted/30 p-6"><h2 className="text-2xl font-bold">What location confirmation covers</h2><div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><div><h3 className="font-semibold">Equipment delivery</h3><p className="mt-1 text-sm text-muted-foreground">Stock and delivery route are confirmed before payment.</p></div><div><h3 className="font-semibold">Installation attendance</h3><p className="mt-1 text-sm text-muted-foreground">Crew coverage, access and travel scope require confirmation.</p></div><div><h3 className="font-semibold">Remote assistance</h3><p className="mt-1 text-sm text-muted-foreground">Suitable account and troubleshooting tasks may be handled remotely.</p></div><div><h3 className="font-semibold">Site assessment</h3><p className="mt-1 text-sm text-muted-foreground">Complex roofs, links and networks may require photos or an on-site survey.</p></div></div></section>

            <div>
              <h2 className="text-2xl font-bold tracking-tight">Popular services in {location.name}</h2>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-foreground/80">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link className="text-primary underline-offset-4 hover:underline" to={`/services/${s.slug}`}>
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border bg-card p-6">
              <h2 className="text-xl font-bold">Quick answers for {location.name}</h2>
              <dl className="mt-4 space-y-4">
                {localFaqs.map((item) => (
                  <div key={item.q}>
                    <dt className="font-semibold">{item.q}</dt>
                    <dd className="mt-1 text-sm text-foreground/75">{item.a}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <p className="text-sm text-foreground/70">
              Official Starlink specs and subscription classes change over time. We cite Starlink documentation during commissioning and recommend verifying plan details at{" "}
              <a className="text-primary underline-offset-4 hover:underline" href="https://www.starlink.com" target="_blank" rel="noreferrer">
                starlink.com
              </a>{" "}
              before activating new hardware.
            </p>
            <EnquiryPanel context={{ type: "location", subject: `service availability in ${location.name}`, contextId: location.slug, sourcePath: path }} />
          </div>
        </section>
      </article>
    </div>
  );
}
