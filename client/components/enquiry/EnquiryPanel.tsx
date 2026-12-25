import { useEffect, useMemo, useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BUSINESS_EMAIL, whatsappUrl } from "@/lib/site";
import { buildWhatsAppMessage, type CustomerEnquiry, type EnquiryContext } from "@/lib/enquiry";
import { trackEvent } from "@/lib/analytics";

const EMPTY: CustomerEnquiry = { name: "", email: "", phone: "", location: "", message: "" };

export default function EnquiryPanel({ context, compact = false, initialMessage = "", onSuccess }: { context: EnquiryContext; compact?: boolean; initialMessage?: string; onSuccess?: () => void }) {
  const [form, setForm] = useState<CustomerEnquiry>(() => ({ ...EMPTY, message: initialMessage.slice(0, 4000) }));
  const [startedAt] = useState(() => Date.now());
  const [emailAvailable, setEmailAvailable] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(true);
  const [state, setState] = useState<"idle" | "submitting" | "accepted" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const whatsappHref = useMemo(() => whatsappUrl(buildWhatsAppMessage(context, form)), [context, form]);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/enquiries/config", { signal: controller.signal, headers: { Accept: "application/json" } })
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data) => setEmailAvailable(data.emailAvailable === true))
      .catch(() => setEmailAvailable(false))
      .finally(() => setCheckingEmail(false));
    return () => controller.abort();
  }, []);

  const update = (field: keyof CustomerEnquiry, value: string) => setForm((current) => ({ ...current, [field]: value }));

  const handoff = () => {
    trackEvent("contextual_whatsapp_handoff", { enquiry_type: context.type, context_id: context.contextId || "none", source_path: context.sourcePath });
    trackEvent("contact_click", { channel: "whatsapp", placement: "contextual_enquiry" });
  };

  async function submitEmail(event: React.FormEvent) {
    event.preventDefault();
    setState("submitting");
    setFeedback("");
    try {
      const response = await fetch("/api/enquiries/email", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...form, enquiryType: context.type, subject: context.subject, sourcePath: context.sourcePath, contextId: context.contextId || "", website: "", startedAt }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Email submission was not accepted. Please retry.");
      setState("accepted");
      setFeedback(`${result.message} Reference: ${result.reference}.`);
      trackEvent("email_enquiry_provider_accepted", { enquiry_type: context.type, context_id: context.contextId || "none", source_path: context.sourcePath });
      trackEvent("enquiry_submission_success", { channel: "email", enquiry_type: context.type });
      onSuccess?.();
    } catch (error) {
      setState("error");
      setFeedback(error instanceof Error ? error.message : "Email submission failed. Please retry.");
      trackEvent("email_enquiry_failure", { enquiry_type: context.type, source_path: context.sourcePath });
    }
  }

  return (
    <section className="rounded-2xl border bg-card p-5 shadow-sm" aria-labelledby={`enquiry-${context.contextId || context.type}`}>
      <div className={compact ? "" : "max-w-2xl"}>
        <h2 id={`enquiry-${context.contextId || context.type}`} className="text-2xl font-bold">Ask DataGram about {context.subject}</h2>
        <p className="mt-2 text-sm text-muted-foreground">WhatsApp is the fastest option. Email is separate and only appears when secure server delivery is configured.</p>
      </div>
      <div className="mt-5 grid gap-5 lg:grid-cols-2">
        <div className="rounded-xl border border-green-600/30 bg-green-50/50 p-4 dark:bg-green-950/10">
          <h3 className="flex items-center gap-2 font-semibold"><MessageCircle className="h-5 w-5" /> Continue on WhatsApp</h3>
          <p className="mt-2 text-sm text-muted-foreground">Add details below if useful, then open WhatsApp. You must review and send the prepared message there; opening WhatsApp is not confirmed delivery.</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Input aria-label="Name for WhatsApp enquiry" placeholder="Name (optional)" value={form.name} onChange={(e) => update("name", e.target.value)} />
            <Input aria-label="Location for WhatsApp enquiry" placeholder="Location (optional)" value={form.location} onChange={(e) => update("location", e.target.value)} />
          </div>
          <Textarea className="mt-3" aria-label="Requirements for WhatsApp enquiry" placeholder="What do you need? (optional)" value={form.message} onChange={(e) => update("message", e.target.value)} />
          <Button asChild className="mt-4 w-full bg-green-700 text-white hover:bg-green-800">
            <a href={whatsappHref} target="_blank" rel="noreferrer" onClick={handoff}><MessageCircle className="mr-2 h-4 w-4" /> Open prepared WhatsApp message</a>
          </Button>
        </div>

        <div className="rounded-xl border p-4">
          <h3 className="flex items-center gap-2 font-semibold"><Mail className="h-5 w-5" /> Send by email</h3>
          {checkingEmail ? <p className="mt-3 text-sm text-muted-foreground">Checking secure email availability…</p> : emailAvailable ? (
            <form className="mt-3 space-y-3" onSubmit={submitEmail}>
              <div><Label htmlFor="enquiry-name">Name</Label><Input id="enquiry-name" required minLength={2} maxLength={100} value={form.name} onChange={(e) => update("name", e.target.value)} /></div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div><Label htmlFor="enquiry-email">Email</Label><Input id="enquiry-email" type="email" required maxLength={254} value={form.email} onChange={(e) => update("email", e.target.value)} /></div>
                <div><Label htmlFor="enquiry-phone">Phone (optional)</Label><Input id="enquiry-phone" maxLength={40} value={form.phone} onChange={(e) => update("phone", e.target.value)} /></div>
              </div>
              <div><Label htmlFor="enquiry-location">Location (optional)</Label><Input id="enquiry-location" maxLength={120} value={form.location} onChange={(e) => update("location", e.target.value)} /></div>
              <div><Label htmlFor="enquiry-message">Requirements</Label><Textarea id="enquiry-message" required minLength={10} maxLength={4000} value={form.message} onChange={(e) => update("message", e.target.value)} /></div>
              <p className="text-xs text-muted-foreground">Used only to respond to this enquiry. Do not include passwords, payment-card data or Starlink credentials.</p>
              <Button type="submit" variant="outline" className="w-full" disabled={state === "submitting"}>{state === "submitting" ? "Submitting securely…" : "Submit email enquiry"}</Button>
              {feedback && <p role="status" className={`text-sm ${state === "error" ? "text-destructive" : "text-green-700"}`}>{feedback}</p>}
            </form>
          ) : (
            <div className="mt-3 text-sm text-muted-foreground">
              <p>Secure email form delivery is not currently configured. No non-functional form is shown.</p>
              <a className="mt-3 inline-flex font-medium text-primary underline" href={`mailto:${BUSINESS_EMAIL}`}>Email {BUSINESS_EMAIL} directly</a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
