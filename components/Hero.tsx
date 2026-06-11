import { site } from "@/lib/data";

function Letters({ word }: { word: string }) {
  return (
    <span className="whitespace-nowrap">
      {word.split("").map((ch, i) => (
        <span key={i} className="hero-letter">
          {ch}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  return (
    <section id="top" className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 pt-24">
      <p className="mono-label mb-6">Toronto, Canada — {new Date().getFullYear()}</p>
      <h1 className="font-display text-[clamp(3rem,12vw,9rem)] font-medium leading-[0.95] tracking-tight">
        <Letters word={site.firstName.toUpperCase()} />
        <br />
        <Letters word={site.lastName.toUpperCase()} />
      </h1>
      <p className="mono-label mt-8 max-w-xl !text-fg">
        {site.heroRoles.join(" / ")}
      </p>
      <div className="mt-12 flex flex-wrap gap-6">
        <a href={site.github} target="_blank" rel="noreferrer" className="mono-label link-underline hover:!text-fg">
          GitHub ↗
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" className="mono-label link-underline hover:!text-fg">
          LinkedIn ↗
        </a>
        <a href={`mailto:${site.email}`} className="mono-label link-underline hover:!text-fg">
          {site.email}
        </a>
      </div>
      <a href="#projects" className="mono-label mt-24 inline-block animate-bounce" aria-label="Scroll to projects">
        ↓ scroll
      </a>
    </section>
  );
}
