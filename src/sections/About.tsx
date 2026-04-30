import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const codeLines = [
  { line: 1, content: 'const developer = {', indent: 0, type: 'object' },
  { line: 2, content: "name: 'John Fritz Izar',", indent: 2, type: 'property' },
  { line: 3, content: "role: 'Full Stack Developer',", indent: 2, type: 'property' },
  { line: 4, content: "location: 'General Trias, PH',", indent: 2, type: 'property' },
  { line: 5, content: 'specialization: [', indent: 2, type: 'array' },
  { line: 6, content: "'E-Commerce',", indent: 4, type: 'string' },
  { line: 7, content: "'Shopify Integration',", indent: 4, type: 'string' },
  { line: 8, content: "'Responsive Design',", indent: 4, type: 'string' },
  { line: 9, content: "'Conversion Optimization'", indent: 4, type: 'string' },
  { line: 10, content: '],', indent: 2, type: 'array' },
  { line: 11, content: 'expertise: {', indent: 2, type: 'object' },
  { line: 12, content: "frontend: ['Vue.js', 'React', 'Tailwind'],", indent: 4, type: 'property' },
  { line: 13, content: "backend: ['Node.js', 'Express', 'MongoDB'],", indent: 4, type: 'property' },
  { line: 14, content: "cms: ['Shopify', 'Liquid', 'Headless'],", indent: 4, type: 'property' },
  { line: 15, content: '},', indent: 2, type: 'object' },
  { line: 16, content: "mission: 'Building digital experiences that convert',", indent: 2, type: 'property' },
  { line: 17, content: '};', indent: 0, type: 'object' },
];

function getSyntaxColor(type: string): string {
  switch (type) {
    case 'object':
      return '#FF3D00';
    case 'property':
      return '#00E5FF';
    case 'array':
      return '#FF3D00';
    case 'string':
      return '#66FF66';
    default:
      return '#EAEAEA';
  }
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        editorRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.code-line',
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: editorRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-carbon py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-tactile">{'// '}</span>
            <span className="font-mono text-xs tracking-widest uppercase text-text-secondary">
              01 — About
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-light text-text-main">
            The Developer
            <span className="text-tactile">.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Code Editor */}
          <div ref={editorRef} className="terminal-window overflow-hidden">
            <div className="terminal-header">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
              <span className="font-mono text-xs text-text-secondary ml-2">about.js</span>
            </div>
            <div className="p-4 lg:p-6 overflow-x-auto">
              <div className="font-mono text-sm leading-relaxed">
                {codeLines.map((line) => (
                  <div
                    key={line.line}
                    className="code-line flex items-start gap-4"
                    style={{ paddingLeft: `${line.indent * 0.5}rem` }}
                  >
                    <span className="text-text-secondary/40 select-none w-6 text-right text-xs">
                      {line.line}
                    </span>
                    <span style={{ color: getSyntaxColor(line.type) }}>
                      {line.content}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bio Text */}
          <div className="space-y-6">
            <p className="font-body text-lg text-text-main leading-relaxed">
              Hello! I&apos;m{' '}
              <span className="text-tactile font-medium">John Fritz Izar</span>,
              a full-stack web developer from General Trias, Philippines.
            </p>
            <p className="font-body text-base text-text-secondary leading-relaxed">
              I specialize in building responsive, high-converting e-commerce sites
              with <span className="text-cyan">Vue.js 3</span>,{' '}
              <span className="text-cyan">Vuetify 3</span>,{' '}
              <span className="text-cyan">Tailwind CSS</span>, and seamless{' '}
              <span className="text-cyan">Shopify integrations</span>.
            </p>
            <p className="font-body text-base text-text-secondary leading-relaxed">
              I&apos;ve optimized landing and product pages for fashion/streetwear
              brands, prioritizing mobile-first design, user behavior analysis, and
              conversion funnels — tailor-made for your Shopify projects.
            </p>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-4 pt-6">
              {[
                { label: 'Location', value: 'General Trias, PH' },
                { label: 'Experience', value: '3+ Years' },
                { label: 'Focus', value: 'E-Commerce' },
                { label: 'Email', value: 'johnfritzizar@gmail.com' },
              ].map((info) => (
                <div
                  key={info.label}
                  className="border border-warm-border bg-graphite/50 p-4"
                >
                  <div className="font-mono text-[10px] tracking-widest uppercase text-text-secondary mb-1">
                    {info.label}
                  </div>
                  <div className="font-mono text-sm text-text-main">
                    {info.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href="https://github.com/Papitkz"
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn text-xs"
              >
                GitHub
              </a>
              <a
                href="https://ph.linkedin.com/in/john-fritz-izar-bb5862284"
                target="_blank"
                rel="noopener noreferrer"
                className="tactile-btn text-xs"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
