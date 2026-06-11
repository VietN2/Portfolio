import { site } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="section-rule">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="font-display text-3xl font-medium tracking-tight md:text-5xl">
          Let&apos;s talk.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-muted">
          Open to software engineering, full-stack, cloud, and AI internships — Toronto or remote.
        </p>
        <div className="mt-8 flex flex-wrap gap-6">
          <a href={`mailto:${site.email}`} className="mono-label link-underline !text-fg">
            {site.email}
          </a>
          <a href={site.github} target="_blank" rel="noreferrer" className="mono-label link-underline !text-fg">
            GitHub ↗
          </a>
          <a href={site.linkedin} target="_blank" rel="noreferrer" className="mono-label link-underline !text-fg">
            LinkedIn ↗
          </a>
          <a href={site.resumePath} download="Viet-Nguyen-Resume.pdf" className="mono-label link-underline !text-fg">
            Resume ↓
          </a>
        </div>
        <p className="mono-label mt-16">
          © {new Date().getFullYear()} {site.name} — designed and built by hand in Toronto
        </p>
      </div>
    </footer>
  );
}
