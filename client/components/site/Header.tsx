import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";
import Picture from "@/components/site/Picture";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { BUSINESS_EMAIL, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_E164, whatsappUrl } from "@/lib/site";

const groups = [
  { label: "Solutions", links: [
    ["/starlink-home-installation", "Residential Starlink"], ["/starlink-enterprise-nigeria", "Enterprise connectivity"],
    ["/starlink-offshore-maritime-installation", "Maritime & offshore"], ["/services/whole-premises", "Whole-building WiFi"],
    ["/services/long-range", "Point-to-point networking"], ["/services/backup-power", "Power resilience"],
  ]},
  { label: "Products", links: [
    ["/products", "All products"], ["/products/starlink-gen3v4", "Starlink Standard"], ["/products/starlink-mini", "Starlink Mini"],
    ["/products/starlink-flat-hp", "Flat High Performance"], ["/products#comparison", "Compare Starlink kits"],
  ]},
  { label: "Installations", links: [
    ["/services/sales-installation", "Installation & delivery"], ["/locations", "Service locations"],
    ["/starlink-home-installation", "Home installation"], ["/starlink-boat-installation", "Boat installation"], ["/our-work", "Project evidence"],
  ]},
  { label: "Resources", links: [
    ["/tools", "Connectivity tools"], ["/tools/solution-finder", "Solution Finder"], ["/tools/quote-builder", "Quote Builder"],
    ["/guide/starlink-nigeria", "Nigeria guide"], ["/blog", "Knowledge centre"], ["/faq", "Frequently asked questions"], ["/support", "Support"],
  ]},
  { label: "About", links: [["/about", "About DataGram"], ["/our-work", "Our work"], ["/gallery", "Gallery"], ["/contact", "Contact information"]]},
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);

  return <>
    <div className="hidden border-b bg-muted/40 md:block"><div className="container flex h-10 items-center justify-between text-sm">
      <a className="inline-flex items-center gap-2 hover:text-primary" href={`tel:${BUSINESS_PHONE_E164}`}><Phone className="h-4 w-4" />{BUSINESS_PHONE_DISPLAY}</a>
      <div className="flex items-center gap-5"><a className="inline-flex items-center gap-2 hover:text-primary" href={`mailto:${BUSINESS_EMAIL}`}><Mail className="h-4 w-4" />{BUSINESS_EMAIL}</a><a className="inline-flex items-center gap-2 font-medium text-green-700" href={whatsappUrl("Hello DataGram, I would like to make an enquiry.")} target="_blank" rel="noreferrer"><MessageCircle className="h-4 w-4" />WhatsApp</a></div>
    </div></div>
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
      <div className="container flex h-16 items-center gap-4">
        <Link to="/" className="flex shrink-0 items-center gap-2" aria-label="DataGram home"><Picture src="/starlinklogo.png" alt="" className="h-10 w-10" width={40} height={40} /><span className="text-xl font-extrabold">DataGram</span></Link>
        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {groups.map((group) => <div className="group relative" key={group.label}>
            <button className="inline-flex h-10 items-center gap-1 rounded-md px-3 text-sm font-medium hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" type="button">{group.label}<ChevronDown className="h-4 w-4" /></button>
            <div className="invisible absolute right-0 top-full w-64 rounded-xl border bg-popover p-2 opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {group.links.map(([to, label]) => <Link key={`${to}-${label}`} to={to} className="block rounded-lg px-3 py-2 text-sm hover:bg-muted focus:bg-muted">{label}</Link>)}
            </div>
          </div>)}
          <Button asChild className="ml-2"><Link to="/tools/quote-builder">Get a Quote</Link></Button>
        </nav>
        <Button className="ml-auto lg:hidden" variant="ghost" size="icon" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close navigation" : "Open navigation"}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav id="mobile-navigation" className="max-h-[calc(100svh-4rem)] overflow-y-auto border-t bg-background p-4 lg:hidden" aria-label="Mobile navigation">
        <div className="container space-y-2">{groups.map((group) => <details key={group.label} className="rounded-lg border"><summary className="cursor-pointer list-none px-4 py-3 font-semibold">{group.label}</summary><div className="border-t p-2">{group.links.map(([to, label]) => <NavLink key={`${to}-${label}`} to={to} className={({ isActive }) => cn("block rounded-md px-3 py-2 text-sm", isActive ? "bg-primary text-primary-foreground" : "hover:bg-muted")}>{label}</NavLink>)}</div></details>)}
          <Button asChild className="w-full"><Link to="/tools/quote-builder">Get a Quote</Link></Button>
          <Button asChild variant="outline" className="w-full border-green-700 text-green-700"><a href={whatsappUrl("Hello DataGram, I would like to make an enquiry.")} target="_blank" rel="noreferrer">WhatsApp DataGram</a></Button>
        </div>
      </nav>}
    </header>
  </>;
}
