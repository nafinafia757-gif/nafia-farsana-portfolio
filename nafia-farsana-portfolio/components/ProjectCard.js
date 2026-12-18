function Row({ label, children }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
      <dt className="text-sm font-medium text-muted">{label}</dt>
      <dd className="leading-relaxed">{children}</dd>
    </div>
  );
}

export default function ProjectCard({ project: p }) {
  return (
    <article className="rounded-lg border border-line bg-surface p-6 transition-colors hover:border-accent sm:p-8">
      <p className="text-sm text-accent">{p.type}</p>
      <h3 className="mt-1 font-display text-2xl font-semibold">{p.name}</h3>
      <dl className="mt-6 space-y-4">
        <Row label="Problem">{p.problem}</Row>
        <Row label="Solution">{p.solution}</Row>
        <Row label="My work">
          <ul className="list-disc space-y-1 pl-5 marker:text-accent">
            {p.contribution.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Row>
        <Row label="Outcome">{p.outcome}</Row>
      </dl>
      <ul className="mt-6 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <li key={t} className="rounded-full border border-line px-3 py-1 text-sm text-muted">{t}</li>
        ))}
      </ul>
      {p.link && (
        <a href={p.link.href} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm font-medium text-accent underline-offset-4 hover:underline">
          {p.link.label}
        </a>
      )}
    </article>
  );
}
