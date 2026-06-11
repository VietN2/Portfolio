// Numbered editorial section shell: rule line, mono index, big title.
export default function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section-rule mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <div className="mb-14 flex items-baseline gap-6">
        <span className="mono-label">{index}</span>
        <h2 className="font-display text-3xl font-medium tracking-tight md:text-5xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
