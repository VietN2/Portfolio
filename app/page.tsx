import { about } from "@/lib/data";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Stats from "@/components/Stats";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />

        <Section id="projects" index="01" title="Projects">
          <Projects />
        </Section>

        <Section id="experience" index="02" title="Experience">
          <Experience />
        </Section>

        <Section id="skills" index="03" title="Skills">
          <Skills />
        </Section>

        <Section id="about" index="04" title="About">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} delay={i * 80}>
                  <p className="mb-5 text-lg leading-relaxed">{p}</p>
                </Reveal>
              ))}
            </div>
            <Stats />
          </div>
        </Section>

        <Section id="ask" index="05" title="Ask about me">
          <p className="mb-8 max-w-xl leading-relaxed text-muted">
            This chatbot runs on the Claude API and only knows what&apos;s on this page — projects,
            skills, experience. Ask it the questions you&apos;d ask me.
          </p>
          <Chatbot />
        </Section>
      </main>
      <Footer />
    </>
  );
}
