import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Seo from "@/components/Seo";
import EnquiryPanel from "@/components/enquiry/EnquiryPanel";
import { BUSINESS_ADDRESS, BUSINESS_EMAIL, BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_E164, whatsappUrl } from "@/lib/site";

export default function Contact() {
  return <main className="min-h-screen bg-gradient-to-br from-background to-secondary/20 py-14">
    <Seo title="Contact DataGram | Starlink & Network Enquiries Nigeria" description="Contact DataGram independently by WhatsApp, telephone or secure email enquiry for Starlink equipment, installation, WiFi and network assessment." canonical="/contact" />
    <div className="container">
      <header className="mx-auto max-w-3xl text-center"><p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Contact DataGram</p><h1 className="mt-3 text-4xl font-extrabold">Tell us what needs to connect</h1><p className="mt-4 text-lg text-muted-foreground">Choose WhatsApp for the fastest handoff or use the independent secure email option when configured. Equipment, installation, account assistance and Starlink subscriptions are separate.</p></header>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a href={`tel:${BUSINESS_PHONE_E164}`} className="rounded-xl border bg-card p-5 hover:border-primary"><Phone className="h-5 w-5 text-primary" /><h2 className="mt-3 font-semibold">Call</h2><p className="mt-1 text-sm text-muted-foreground">{BUSINESS_PHONE_DISPLAY}</p></a>
        <a href={whatsappUrl("Hello DataGram, I would like to discuss a connectivity requirement.")} target="_blank" rel="noreferrer" className="rounded-xl border border-green-600/40 bg-card p-5 hover:border-green-700"><MessageCircle className="h-5 w-5 text-green-700" /><h2 className="mt-3 font-semibold">Direct WhatsApp</h2><p className="mt-1 text-sm text-muted-foreground">No form required</p></a>
        <a href={`mailto:${BUSINESS_EMAIL}`} className="rounded-xl border bg-card p-5 hover:border-primary"><Mail className="h-5 w-5 text-primary" /><h2 className="mt-3 font-semibold">Direct email</h2><p className="mt-1 break-all text-sm text-muted-foreground">{BUSINESS_EMAIL}</p></a>
        <div className="rounded-xl border bg-card p-5"><Clock className="h-5 w-5 text-primary" /><h2 className="mt-3 font-semibold">Published hours</h2><p className="mt-1 text-sm text-muted-foreground">Monday–Saturday, 08:00–18:00</p></div>
      </div>
      <div className="mx-auto mt-8 max-w-5xl"><EnquiryPanel context={{ type: "general", subject: "connectivity quotation or assessment", contextId: "contact-page", sourcePath: "/contact" }} /></div>
      <div className="mx-auto mt-6 flex max-w-5xl gap-3 rounded-xl border bg-muted/30 p-5 text-sm text-muted-foreground"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" /><p>{BUSINESS_ADDRESS.streetAddress}, {BUSINESS_ADDRESS.addressLocality}, {BUSINESS_ADDRESS.addressRegion}. Field attendance and delivery must be confirmed for each location before payment.</p></div>
    </div>
  </main>;
}
