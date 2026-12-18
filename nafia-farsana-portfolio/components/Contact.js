import Section from "./Section";
import { profile } from "@/data/portfolio";

export default function Contact() {
  const rows = [
    ["Email", profile.email, `mailto:${profile.email}`],
    ["Phone", profile.phone, `tel:${profile.phone.replace(/[^+\d]/g, "")}`],
    ["LinkedIn", "Nafia Farsana MP", profile.linkedin],
    ["GitHub", "nafinafia757-gif", profile.github],
  ];
  return (
    <Section id="contact" title="Contact">
      <p className="mb-8 max-w-xl text-lg text-muted">
        I am open to data science internship opportunities. Email is the quickest way to reach me.
      </p>
      <dl className="max-w-xl divide-y divide-line rounded-lg border border-line bg-surface">
        {rows.map(([label, text, href]) => (
          <div key={label} className="flex items-center justify-between gap-4 px-5 py-4">
            <dt className="text-muted">{label}</dt>
            <dd>
              <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="break-all font-medium text-accent underline-offset-4 hover:underline">
                {text}
              </a>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-muted">{profile.location}</p>
    </Section>
  );
}
