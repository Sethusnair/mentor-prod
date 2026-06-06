import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { submitContact } from "@/lib/contact.functions";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Mentor – The Learning Spot" },
      { name: "description", content: "Get in touch with Mentor – The Learning Spot. Call, email or WhatsApp our team." },
      { property: "og:title", content: "Contact Mentor – The Learning Spot" },
      { property: "og:description", content: "We'd love to hear from you." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [f, setF] = useState({ name: "", phone: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const send = useServerFn(submitContact);
  const set = (k: string, v: string) => setF((x) => ({ ...x, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name || !f.email || !f.message) { toast.error("Please fill in name, email and message."); return; }
    setSubmitting(true);
    try {
      await send({ data: f });
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setF({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Could not send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-16 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Get in Touch</h1>
          <p className="mx-auto mt-3 max-w-2xl opacity-90">Have a question or want to book a free demo? Our counsellors are available 24×7.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <InfoRow icon={Phone} label="Phone" lines={["+91 8547410964", "+91 9400046976"]} />
            <InfoRow icon={Mail} label="Email" lines={["support@mentorthelearningspot.com"]} />
            <InfoRow icon={MessageCircle} label="WhatsApp" lines={["wa.me/918547410964"]} href="https://wa.me/918547410964" />

            <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
              <div className="font-semibold">Follow us</div>
              <div className="mt-3 flex gap-3">
                <Social href="https://www.instagram.com/mentor_the_learning_spot" icon={Instagram} />
                <Social href="https://www.facebook.com/mentorthelearningspot/" icon={Facebook} />
                <Social href="https://wa.me/918547410964" icon={MessageCircle} />
                <Social href="https://www.youtube.com/@MentorThelearningSpot" icon={Youtube} />
              </div>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-8 shadow-elegant">
            <h2 className="text-2xl font-bold">Send us a Message</h2>
            <div className="mt-6 grid gap-4">
              <Field label="Name *" value={f.name} onChange={(v) => set("name", v)} />
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Phone" value={f.phone} onChange={(v) => set("phone", v)} type="tel" />
                <Field label="Email *" value={f.email} onChange={(v) => set("email", v)} type="email" />
              </div>
              <Field label="Subject" value={f.subject} onChange={(v) => set("subject", v)} />
              <div>
                <label className="mb-1.5 block text-sm font-medium">Message *</label>
                <textarea
                  value={f.message}
                  onChange={(e) => set("message", e.target.value)}
                  rows={5}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <Button type="submit" size="lg" disabled={submitting} className="bg-gradient-primary text-primary-foreground shadow-soft">{submitting ? "Sending..." : "Send Message"}</Button>
            </div>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}

function InfoRow({ icon: Icon, label, lines, href }: { icon: any; label: string; lines: string[]; href?: string }) {
  const inner = (
    <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:shadow-elegant">
      <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground"><Icon className="h-5 w-5" /></div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{label}</div>
        {lines.map((l) => <div key={l} className="font-medium">{l}</div>)}
      </div>
    </div>
  );
  return href ? <a href={href} target="_blank" rel="noreferrer">{inner}</a> : inner;
}

function Social({ href, icon: Icon }: { href: string; icon: any }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="rounded-full bg-accent p-2.5 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth">
      <Icon className="h-5 w-5" />
    </a>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
