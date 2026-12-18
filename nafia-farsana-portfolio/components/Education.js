import Section from "./Section";
import { education, certifications } from "@/data/portfolio";

export default function Education() {
  return (
    <Section id="education" title="Education and certifications">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <h3 className="mb-4 font-medium text-muted">Education</h3>
          <ul className="space-y-4">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-medium">{e.title}</p>
                {e.place && <p className="text-muted">{e.place}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-medium text-muted">Certifications</h3>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.title}>
                <p className="font-medium">{c.title}</p>
                <p className="text-muted">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
