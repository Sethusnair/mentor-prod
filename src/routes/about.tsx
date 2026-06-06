import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Target, Eye, Award, Sparkles, Globe2, Heart } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Mentor – The Learning Spot" },
      { name: "description", content: "Mentor – The Learning Spot is a leading international online tuition academy. Learn about our mission, vision and core values." },
      { property: "og:title", content: "About Mentor – The Learning Spot" },
      { property: "og:description", content: "A leading online tuition academy serving India and the GCC." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const values = [
  { icon: Award, title: "Excellence", desc: "Uncompromising standards in everything we teach." },
  { icon: Heart, title: "Integrity", desc: "Honest, transparent and student-first always." },
  { icon: Sparkles, title: "Innovation", desc: "Modern pedagogy and the latest learning tech." },
  { icon: Target, title: "Student-Centric", desc: "Tailored learning paths for every student." },
  { icon: Globe2, title: "Global Reach", desc: "Connecting learners across India and the GCC." },
];

function About() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-20 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold">About Mentor</p>
          <h1 className="mt-3 font-display text-4xl font-bold md:text-5xl">Empowering Minds, Enriching Lives</h1>
          <p className="mx-auto mt-5 max-w-2xl opacity-90">
            Mentor – The Learning Spot is a leading online tuition academy dedicated to helping students achieve academic excellence through personalized learning, expert faculty and innovative teaching methodologies.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <Target className="h-10 w-10 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Our Mission</h2>
            <p className="mt-3 text-muted-foreground">To provide quality education that inspires students to achieve their highest academic and personal potential.</p>
          </div>
          <div className="rounded-3xl border border-border bg-card p-8 shadow-soft">
            <Eye className="h-10 w-10 text-primary" />
            <h2 className="mt-4 text-2xl font-bold">Our Vision</h2>
            <p className="mt-3 text-muted-foreground">To become the most trusted global online learning platform that transforms lives through education.</p>
          </div>
        </div>

        <div className="mt-10 rounded-3xl bg-gradient-primary p-1 shadow-elegant">
          <div className="rounded-[calc(theme(borderRadius.3xl)-4px)] bg-card p-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Our Motto</p>
            <p className="mt-3 font-display text-4xl font-extrabold text-primary md:text-5xl">Learn • Grow • Succeed</p>
          </div>
        </div>
      </section>

      <section className="bg-muted/40 py-16">
        <div className="mx-auto max-w-6xl px-6 md:px-8">
          <h2 className="text-center text-3xl font-bold md:text-4xl">Core Values</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
                <v.icon className="mx-auto h-8 w-8 text-primary" />
                <h3 className="mt-3 font-semibold">{v.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
