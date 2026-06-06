import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import mentorimg from  "@/assets/hero-students.jpg" ;
import {
  GraduationCap, Users, Video, BookOpen, Clock, ClipboardCheck,
  HeartHandshake, Globe2, Headphones, ArrowRight, Star, Music, Palette,
  Sparkles, Trophy, Languages, Stethoscope,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mentor – The Learning Spot | Online Tuition for CBSE, ICSE, IB & IGCSE" },
      { name: "description", content: "Expert online tuition for Class 1 to +2 students across India, UAE, Kuwait, Oman & Qatar. CBSE, ICSE, State Board, IGCSE, IB, NEET, JEE, IELTS." },
      { property: "og:title", content: "Mentor – The Learning Spot" },
      { property: "og:description", content: "World-class online tuition for students from Class 1 to +2." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const features = [
  { icon: GraduationCap, title: "Expert Faculty", desc: "Hand-picked teachers with proven academic excellence." },
  { icon: Video, title: "Live Interactive Classes", desc: "Real-time learning on smart digital boards." },
  { icon: Users, title: "Small Batch Sizes", desc: "Personalised attention for every learner." },
  { icon: BookOpen, title: "Recorded Sessions", desc: "Revisit every class anytime, anywhere." },
  { icon: ClipboardCheck, title: "Regular Assessments", desc: "Weekly tests & detailed performance analytics." },
  { icon: HeartHandshake, title: "Personalised Learning", desc: "Custom study plans tailored to each student." },
  { icon: Clock, title: "Parent Progress Reports", desc: "Stay informed with monthly progress updates." },
  { icon: Headphones, title: "24×7 Student Support", desc: "Doubts cleared anytime, day or night." },
];

const programs = [
  { icon: BookOpen, title: "School Tuition", desc: "CBSE • ICSE • State Board • IGCSE • IB", tag: "Class 1 – +2" },
  { icon: Trophy, title: "Higher Secondary", desc: "Science • Commerce • Humanities streams", tag: "+1 & +2" },
  { icon: Languages, title: "Language Programs", desc: "Malayalam, English, Hindi, Arabic, Sanskrit", tag: "All ages" },
  { icon: Globe2, title: "IELTS / TOEFL / PTE / OET", desc: "Mock tests, speaking & writing evaluation", tag: "International" },
  { icon: Stethoscope, title: "Entrance Coaching", desc: "NEET • JEE • KEAM with rank strategy", tag: "Competitive" },
  { icon: Sparkles, title: "Holistic Development", desc: "Music, Arts & Dance — beyond academics", tag: "Curricular" },
];

const countries = [
  { flag: "🇮🇳", name: "India" },
  { flag: "🇦🇪", name: "UAE" },
  { flag: "🇰🇼", name: "Kuwait" },
  { flag: "🇴🇲", name: "Oman" },
  { flag: "🇶🇦", name: "Qatar" },
];

const testimonials = [
  { name: "Aarav S.", role: "Class 12 CBSE • Dubai", text: "Mentor helped me jump from 78% to 94%. The teachers actually care.", rating: 5 },
  { name: "Fatima K.", role: "IELTS Student • Kuwait", text: "Scored 8.0 overall thanks to the mock tests and speaking practice.", rating: 5 },
  { name: "Reshma P. (Parent)", role: "Doha, Qatar", text: "Weekly reports keep us in the loop. Truly a premium learning experience.", rating: 5 },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-primary-foreground">
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(60% 60% at 20% 20%, white, transparent)" }} />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:px-8 md:py-28">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-gold" /> Learn • Grow • Succeed
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight md:text-6xl">
              Mentor Online Classes For <span className="text-gold">1 to +2</span>
            </h1>
            <p className="mt-5 max-w-xl text-base opacity-90 md:text-lg">
              Expert online tuition for CBSE, ICSE, State Board, IGCSE and IB students across India, UAE, Kuwait, Oman and Qatar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-gold text-gold-foreground shadow-gold hover:opacity-95">
                <Link to="/contact">Enroll Now <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/40 bg-white/10 text-primary-foreground backdrop-blur hover:bg-white/20">
                <Link to="/contact">Book Free Demo Class</Link>
              </Button>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm opacity-90">
              <div className="flex items-center gap-2"><Star className="h-4 w-4 fill-gold text-gold" /> 4.9 / 5 Parent Rating</div>
              <div>5+ Countries</div>
              <div>1000+ Students</div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gold/20 blur-2xl" />
            <img
              src={mentorimg}
              alt="Young student attending live online tuition class with Mentor"
              className="relative rounded-3xl shadow-elegant"
              width={1536} height={864}
            />
          </div>
        </div>
      </section>


      {/* PROGRAMS */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Academic Programs</p>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">Programs for every learner</h2>
            </div>
            <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/courses">Explore all courses <ArrowRight className="ml-1 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p) => (
              <div key={p.title} className="group rounded-2xl border border-border bg-card p-6 transition-smooth hover:border-primary hover:shadow-elegant">
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-primary">
                    <p.icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-primary">{p.tag}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOLISTIC */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { icon: Music, title: "Music", desc: "Vocal and instrumental training for all levels." },
            { icon: Palette, title: "Arts", desc: "Drawing, painting & visual arts for creative minds." },
            { icon: Sparkles, title: "Dance", desc: "Classical and contemporary dance forms." },
          ].map((c) => (
            <div key={c.title} className="overflow-hidden rounded-3xl bg-gradient-primary p-1 shadow-soft">
              <div className="rounded-[calc(theme(borderRadius.3xl)-4px)] bg-card p-8 text-center">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-gold text-gold-foreground">
                  <c.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* COUNTRIES */}
      <section className="bg-gradient-hero py-20 text-primary-foreground">
        <div className="mx-auto max-w-5xl px-6 text-center md:px-8">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Countries We Serve</h2>
          <p className="mx-auto mt-3 max-w-2xl opacity-90">Providing quality education to students worldwide through advanced online learning platforms.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            {countries.map((c) => (
              <div key={c.name} className="flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 backdrop-blur transition-smooth hover:bg-white/20">
                <span className="text-3xl">{c.flag}</span>
                <span className="font-semibold">{c.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUESTION BANK */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-8">
        <div className="overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-elegant md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-2">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-primary">Question Bank Portal</p>
              <h2 className="mt-2 text-3xl font-bold md:text-4xl">Student Question Bank Access</h2>
              <p className="mt-4 text-muted-foreground">
                Access thousands of chapter-wise questions, previous year papers, worksheets, and model examinations — all from one student portal.
              </p>
              <Button asChild size="lg" className="mt-6 bg-gradient-primary text-primary-foreground shadow-soft">
                <Link to="/question-bank">Access Question Bank <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Chapter-wise MCQs", "Previous Year Papers", "Worksheets", "Model Exams"].map((x) => (
                <div key={x} className="rounded-xl bg-gradient-to-br from-accent to-muted p-5 shadow-soft">
                  <div className="text-2xl">📚</div>
                  <div className="mt-2 font-semibold text-primary">{x}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="bg-muted/40 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Student Success</p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Loved by students and parents worldwide</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <div className="mb-3 flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90">"{t.text}"</p>
                <div className="mt-4">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
