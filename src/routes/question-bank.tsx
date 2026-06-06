import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { BookOpenCheck, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { useServerFn } from "@tanstack/react-start";
import { submitQuestionBank } from "@/lib/question-bank.functions";

export const Route = createFileRoute("/question-bank")({
  head: () => ({
    meta: [
      { title: "Question Bank | Mentor – The Learning Spot" },
      { name: "description", content: "Access thousands of chapter-wise questions, previous year papers, worksheets and model exams." },
      { property: "og:title", content: "Student Question Bank" },
      { property: "og:description", content: "Get instant access to Mentor's study resources." },
      { property: "og:url", content: "/question-bank" },
    ],
    links: [{ rel: "canonical", href: "/question-bank" }],
  }),
  component: QuestionBank,
});

function QuestionBank() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", className: "", syllabus: "CBSE", phone: "", email: "" });
  const send = useServerFn(submitQuestionBank);

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.className || !form.phone || !form.email) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setSubmitting(true);
    try {
      await send({ data: form });
      setSubmitted(true);
      toast.success("Login credentials sent! Check your email shortly.");
    } catch (err) {
      console.error(err);
      toast.error("Could not submit. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-16 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
          <BookOpenCheck className="mx-auto h-12 w-12 text-gold" />
          <h1 className="mt-4 font-display text-4xl font-bold md:text-5xl">Student Question Bank Access</h1>
          <p className="mx-auto mt-3 max-w-2xl opacity-90">
            Access thousands of chapter-wise questions, previous year papers, worksheets, and model examinations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-16 md:px-8">
        {submitted ? (
          <div className="rounded-3xl border border-border bg-card p-10 text-center shadow-elegant">
            <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
            <h2 className="mt-4 text-2xl font-bold">You're all set, {form.name.split(" ")[0]}!</h2>
            <p className="mt-2 text-muted-foreground">Your login credentials have been emailed to <strong>{form.email}</strong>. Use them to sign in to the Question Bank portal.</p>
            <Button className="mt-6 bg-gradient-primary text-primary-foreground" onClick={() => setSubmitted(false)}>Register Another Student</Button>
          </div>
        ) : (
          <form onSubmit={submit} className="rounded-3xl border border-border bg-card p-8 shadow-elegant md:p-10">
            <h2 className="text-2xl font-bold">Request Access</h2>
            <p className="mt-1 text-sm text-muted-foreground">Fill the form to receive your portal login credentials.</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <Field label="Student Name *" value={form.name} onChange={(v) => update("name", v)} />
              <Field label="Class *" value={form.className} onChange={(v) => update("className", v)} placeholder="e.g. Class 10" />
              <div>
                <label className="mb-1.5 block text-sm font-medium">Syllabus *</label>
                <select
                  value={form.syllabus}
                  onChange={(e) => update("syllabus", e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                >
                  {["CBSE", "ICSE", "State Board", "IGCSE", "IB"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <Field label="Phone Number *" value={form.phone} onChange={(v) => update("phone", v)} type="tel" />
              <Field label="Email Address *" value={form.email} onChange={(v) => update("email", v)} type="email" className="md:col-span-2" />
            </div>
            <Button type="submit" size="lg" disabled={submitting} className="mt-6 w-full bg-gradient-primary text-primary-foreground shadow-soft">
              {submitting ? "Submitting..." : "Get My Login Credentials"}
            </Button>
          </form>
        )}
      </section>
    </SiteLayout>
  );
}

function Field({ label, value, onChange, type = "text", placeholder, className = "" }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string; className?: string;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}
