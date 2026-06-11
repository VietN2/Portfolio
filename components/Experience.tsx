import { experience, education } from "@/lib/data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <div className="space-y-0">
      {experience.map((item, i) => (
        <Reveal key={item.role} delay={i * 80}>
          <div className="grid gap-4 border-b border-line py-10 md:grid-cols-[200px_1fr]">
            <div>
              <p className="mono-label">{item.period}</p>
              <p className="mono-label mt-1">{item.location}</p>
            </div>
            <div>
              <h3 className="font-display text-xl font-medium tracking-tight md:text-2xl">{item.role}</h3>
              <p className="mt-1 text-muted">{item.org}</p>
              <ul className="mt-4 space-y-2">
                {item.points.map((point, j) => (
                  <li key={j} className="flex gap-3 leading-relaxed text-muted">
                    <span className="mt-0.5 shrink-0">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      ))}

      <Reveal delay={experience.length * 80}>
        <div className="grid gap-4 py-10 md:grid-cols-[200px_1fr]">
          <div>
            <p className="mono-label">{education.period}</p>
            <p className="mono-label mt-1">{education.location}</p>
          </div>
          <div>
            <h3 className="font-display text-xl font-medium tracking-tight md:text-2xl">{education.degree}</h3>
            <p className="mt-1 text-muted">{education.school}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {education.coursework.map((c) => (
                <span key={c} className="mono-label border border-line px-2.5 py-1">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
