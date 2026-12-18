import ThemeToggle from "./ThemeToggle";
import { profile } from "@/data/portfolio";

const links = [
  ["Projects", "#projects"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Education", "#education"],
];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="font-display text-lg font-semibold">{profile.name}</a>
        <nav className="flex items-center gap-6">
          <ul className="hidden gap-6 text-sm text-muted md:flex">
            {links.map(([label, href]) => (
              <li key={href}><a href={href} className="transition-colors hover:text-ink">{label}</a></li>
            ))}
          </ul>
          <a href="#contact" className="hidden rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-bg transition-opacity hover:opacity-90 sm:block">Contact</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
