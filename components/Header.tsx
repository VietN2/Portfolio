import { site } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

const nav = [
  { href: "#projects", label: "01 Projects" },
  { href: "#experience", label: "02 Experience" },
  { href: "#skills", label: "03 Skills" },
  { href: "#about", label: "04 About" },
  { href: "#ask", label: "05 Ask" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-line bg-bg/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="mono-label !text-fg">
          VN
        </a>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="mono-label link-underline hover:!text-fg">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={site.resumePath}
            download="Viet-Nguyen-Resume.pdf"
            className="mono-label border border-line px-3 py-1.5 !text-fg transition-colors hover:bg-fg hover:!text-bg"
          >
            Resume ↓
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
