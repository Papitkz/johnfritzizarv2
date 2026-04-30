import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    period: '2024 — Present',
    role: 'Full Stack Developer',
    company: 'Freelance',
    description:
      'Building responsive, high-converting e-commerce sites with Vue.js 3, Vuetify 3, Tailwind CSS, and seamless Shopify integrations. Optimizing landing and product pages for fashion/streetwear brands.',
    highlights: ['Shopify Integration', 'Vue.js 3', 'E-Commerce', 'Tailwind CSS'],
  },
  {
    period: '2023 — 2024',
    role: 'Web Developer',
    company: 'Contract Projects',
    description:
      'Developed multiple web systems and inventory management platforms. Specialized in automotive and luxury goods management systems with real-time data display.',
    highlights: ['Inventory Systems', 'Vue.js', 'Node.js', 'MongoDB'],
  },
  {
    period: '2022 — 2023',
    role: 'Junior Developer',
    company: 'Self-Started',
    description:
      'Started professional journey building web applications. Focused on learning modern JavaScript frameworks and backend technologies.',
    highlights: ['JavaScript', 'Express.js', 'SQL', 'API Integration'],
  },
];

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline-item',
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative bg-carbon py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-tactile">{'// '}</span>
            <span className="font-mono text-xs tracking-widest uppercase text-text-secondary">
              04 — Work History
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-light text-text-main">
            Experience
            <span className="text-tactile">.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Vertical Line */}
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-px bg-warm-border lg:-translate-x-1/2 hidden lg:block" />
          <div className="absolute left-4 top-0 bottom-0 w-px bg-warm-border lg:hidden" />

          <div className="space-y-12 lg:space-y-0">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`timeline-item relative lg:grid lg:grid-cols-2 lg:gap-8 ${
                  index > 0 ? 'lg:pt-12' : ''
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 lg:left-1/2 top-0 w-3 h-3 -translate-x-1/2 rounded-full bg-tactile border-2 border-carbon z-10 hidden lg:block" />
                <div className="absolute left-4 top-1 w-3 h-3 -translate-x-1/2 rounded-full bg-tactile border-2 border-carbon z-10 lg:hidden" />

                {/* Left/Right content */}
                <div
                  className={`pl-12 lg:pl-0 ${
                    index % 2 === 0
                      ? 'lg:pr-12 lg:text-right'
                      : 'lg:col-start-2 lg:pl-12'
                  }`}
                >
                  <div className="analog-grid bg-graphite/30 p-6 lg:p-8">
                    {/* Period */}
                    <div className="font-mono text-xs tracking-widest text-tactile mb-3">
                      {exp.period}
                    </div>

                    {/* Role & Company */}
                    <h3 className="font-display text-2xl lg:text-3xl font-light text-text-main mb-1">
                      {exp.role}
                    </h3>
                    <div className="font-mono text-sm text-cyan mb-4">
                      @ {exp.company}
                    </div>

                    {/* Description */}
                    <p className="font-body text-sm text-text-secondary leading-relaxed mb-4">
                      {exp.description}
                    </p>

                    {/* Highlights */}
                    <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      {exp.highlights.map((highlight) => (
                        <span
                          key={highlight}
                          className="font-mono text-[10px] tracking-wider uppercase px-2 py-1 border border-warm-border text-text-secondary"
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                {index % 2 === 0 ? (
                  <div className="hidden lg:block" />
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
