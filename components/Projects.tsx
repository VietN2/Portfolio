"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects, type Project } from "@/lib/data";
import Reveal from "./Reveal";

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panel?.querySelector<HTMLElement>("button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      // Keep Tab cycling inside the dialog
      if (e.key === "Tab" && panel) {
        const focusables = panel.querySelectorAll<HTMLElement>("a[href], button");
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        ref={panelRef}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-line bg-bg p-8 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <span className="mono-label">
              {project.index} — {project.status}
            </span>
            <h3 className="mt-2 font-display text-3xl font-medium tracking-tight">{project.title}</h3>
          </div>
          <button onClick={onClose} aria-label="Close" className="mono-label border border-line px-3 py-1.5 !text-fg transition-colors hover:bg-fg hover:!text-bg">
            Esc
          </button>
        </div>

        {project.description.map((p, i) => (
          <p key={i} className="mb-4 leading-relaxed text-muted">
            {p}
          </p>
        ))}

        <p className="mono-label mt-8 mb-3">Highlights</p>
        <ul className="space-y-3">
          {project.highlights.map((h, i) => (
            <li key={i} className="flex gap-3 leading-relaxed">
              <span className="mono-label mt-1 shrink-0">—</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <p className="mono-label mt-8 mb-3">Stack</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="mono-label border border-line px-2.5 py-1">
              {s}
            </span>
          ))}
        </div>

        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noreferrer"
            className="mono-label link-underline mt-8 inline-block !text-fg"
          >
            {project.link.label} ↗
          </a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
      <div className="grid gap-px border border-line bg-line md:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i * 80} className="bg-bg">
            <button
              onClick={() => setOpen(project)}
              className="group flex h-full w-full flex-col items-start p-8 text-left transition-colors hover:bg-faint md:p-10"
            >
              <div className="mb-10 flex w-full items-baseline justify-between">
                <span className="mono-label">{project.index}</span>
                <span className="mono-label">{project.status}</span>
              </div>
              <h3 className="font-display text-2xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">
                {project.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{project.tagline}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {project.stack.slice(0, 4).map((s) => (
                  <span key={s} className="mono-label border border-line px-2.5 py-1">
                    {s}
                  </span>
                ))}
              </div>
              <span className="mono-label link-underline mt-8 !text-fg">Open ↗</span>
            </button>
          </Reveal>
        ))}
      </div>
      {open && <ProjectModal project={open} onClose={close} />}
    </>
  );
}
