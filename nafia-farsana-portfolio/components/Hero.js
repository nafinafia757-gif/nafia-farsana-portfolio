import { profile, skills } from "@/data/portfolio";

export default function Hero() {
  const stack = ["Python", "SQL", "Power BI", "Scikit-learn"];
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="graph-paper absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="mb-4 text-sm text-muted">{profile.title} · {profile.location}</p>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.positioning}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-md bg-accent px-5 py-2.5 font-medium text-bg transition-opacity hover:opacity-90">View projects</a>
            <a href={profile.resume} className="rounded-md border border-line px-5 py-2.5 font-medium transition-colors hover:border-accent">Download resume</a>
          </div>
        </div>

        {/* Profile rendered like a Python record: a nod to the candidate's field */}
        <div className="rounded-lg border border-line bg-surface p-5 font-code text-[13px] leading-7 shadow-sm">
          <p className="text-muted">&gt;&gt;&gt; candidate</p>
          <p><span className="text-muted">name:</span> <span className="text-signal">"{profile.name}"</span></p>
          <p><span className="text-muted">role:</span> <span className="text-signal">"{profile.title}"</span></p>
          <p><span className="text-muted">focus:</span> <span className="text-signal">"data analysis, ML"</span></p>
          <p><span className="text-muted">stack:</span> [{stack.map((s, i) => (
            <span key={s}><span className="text-signal">"{s}"</span>{i < stack.length - 1 ? ", " : ""}</span>
          ))}]</p>
          <p><span className="text-muted">projects:</span> <span className="text-accent">2</span></p>
          <p><span className="text-muted">open_to:</span> <span className="text-signal">"internship"</span></p>
        </div>
      </div>
    </section>
  );
}
