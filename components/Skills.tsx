import { skills } from "@/lib/data";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {skills.map((group, i) => (
        <Reveal key={group.label} delay={i * 80} className="bg-bg">
          <div className="h-full p-8">
            <p className="mono-label mb-6">{group.label}</p>
            <ul className="space-y-2.5">
              {group.items.map((item) => (
                <li key={item} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
