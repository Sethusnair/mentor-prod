import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { BookOpen, Beaker, Calculator, Landmark, Languages, Globe2, Stethoscope, Music, Palette, Sparkles } from "lucide-react";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses | Mentor – The Learning Spot" },
      { name: "description", content: "CBSE, ICSE, State Board, IGCSE, IB tuition plus IELTS, TOEFL, NEET, JEE & language programs." },
      { property: "og:title", content: "Courses at Mentor" },
      { property: "og:description", content: "All programs offered by Mentor – The Learning Spot." },
      { property: "og:url", content: "/courses" },
    ],
    links: [{ rel: "canonical", href: "/courses" }],
  }),
  component: Courses,
});

const Section = ({ title, kicker, children }: { title: string; kicker: string; children: React.ReactNode }) => (
  <section className="mx-auto max-w-7xl px-6 py-14 md:px-8">
    <p className="text-xs font-semibold uppercase tracking-widest text-primary">{kicker}</p>
    <h2 className="mt-2 text-3xl font-bold md:text-4xl">{title}</h2>
    <div className="mt-8">{children}</div>
  </section>
);

const Card = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
  <div className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-smooth hover:-translate-y-1 hover:shadow-elegant">
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
      <Icon className="h-6 w-6" />
    </div>
    <h3 className="mt-4 text-lg font-semibold">{title}</h3>
    <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
      {items.map((i) => <li key={i} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-gold" />{i}</li>)}
    </ul>
  </div>
);

function Courses() {
  return (
    <SiteLayout>
      <section className="bg-gradient-hero py-16 text-primary-foreground">
        <div className="mx-auto max-w-4xl px-6 text-center md:px-8">
          <h1 className="font-display text-4xl font-bold md:text-5xl">Our Academic Programs</h1>
          <p className="mx-auto mt-3 max-w-2xl opacity-90">From foundational classes to competitive entrance coaching — everything a learner needs, in one place.</p>
        </div>
      </section>

      <Section kicker="School Tuition" title="Syllabus & Classes">
        <div className="grid gap-6 md:grid-cols-2">
          <Card icon={BookOpen} title="Syllabus Offered" items={["CBSE", "ICSE", "State Board", "IGCSE", "IB"]} />
          <Card icon={BookOpen} title="Classes" items={["Class 1 – Class 5", "Class 6 – Class 8", "Class 9 – Class 10", "Plus One (+1)", "Plus Two (+2)"]} />
        </div>
      </Section>

      <section className="bg-muted/40 py-2">
        <Section kicker="Higher Secondary" title="Streams & Subjects">
          <div className="grid gap-6 md:grid-cols-3">
            <Card icon={Beaker} title="Science" items={["Physics", "Chemistry", "Biology", "Mathematics", "Computer Science"]} />
            <Card icon={Calculator} title="Commerce" items={["Accountancy", "Business Studies", "Economics", "Mathematics"]} />
            <Card icon={Landmark} title="Humanities" items={["History", "Geography", "Political Science", "Sociology", "Economics"]} />
          </div>
        </Section>
      </section>

      <Section kicker="Languages" title="Language Learning Programs">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {["Malayalam", "English", "Hindi", "Arabic", "Sanskrit"].map((l) => (
            <div key={l} className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft">
              <Languages className="mx-auto h-8 w-8 text-primary" />
              <div className="mt-3 font-semibold">{l}</div>
              <div className="mt-1 text-xs text-muted-foreground">Certification-oriented</div>
            </div>
          ))}
        </div>
      </Section>

      <section className="bg-muted/40 py-2">
        <Section kicker="International" title="Language Test Preparation">
          <div className="grid gap-6 md:grid-cols-2">
            <Card icon={Globe2} title="Exams We Coach" items={["IELTS", "TOEFL", "PTE", "OET"]} />
            <Card icon={Globe2} title="What's Included" items={["Mock Tests", "Speaking Practice", "Writing Evaluation", "Expert Trainers", "Score Improvement Programs"]} />
          </div>
        </Section>
      </section>

      <Section kicker="Entrance Coaching" title="NEET • JEE • KEAM">
        <div className="grid gap-6 md:grid-cols-2">
          <Card icon={Stethoscope} title="Programs" items={["NEET", "JEE", "KEAM", "Medical Entrance Coaching"]} />
          <Card icon={Stethoscope} title="Features" items={["Concept-Based Learning", "Weekly Tests", "Previous Year Questions", "Rank Improvement Strategy", "Individual Mentoring"]} />
        </div>
      </Section>

      <section className="bg-muted/40 py-2">
        <Section kicker="Beyond Academics" title="Holistic Development">
          <div className="grid gap-6 md:grid-cols-3">
            <Card icon={Music} title="Music" items={["Vocal training", "Instrumental basics", "Performance prep"]} />
            <Card icon={Palette} title="Arts" items={["Drawing", "Painting", "Visual arts"]} />
            <Card icon={Sparkles} title="Dance" items={["Classical", "Contemporary", "Choreography"]} />
          </div>
        </Section>
      </section>
    </SiteLayout>
  );
}
