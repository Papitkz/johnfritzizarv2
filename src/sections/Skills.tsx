import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const marqueeItems = [
  'VUE.JS',
  'NODE.JS',
  'SHOPIFY',
  'TAILWIND',
  'EXPRESS.JS',
  'MONGODB',
  'SQL',
  'JAVASCRIPT',
  'TYPESCRIPT',
  'LIQUID',
  'VUETIFY',
  'REST API',
  '5+ YEARS EXP',
  '10+ PROJECTS',
  '8+ CLIENTS',
  '4+ WEB SYSTEMS',
];

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'Vue.js 3', level: 95 },
      { name: 'React', level: 85 },
      { name: 'Vuetify 3', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'JavaScript', level: 92 },
      { name: 'TypeScript', level: 80 },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', level: 88 },
      { name: 'Express.js', level: 85 },
      { name: 'MongoDB', level: 82 },
      { name: 'SQL', level: 78 },
      { name: 'RESTful APIs', level: 90 },
    ],
  },
  {
    title: 'E-Commerce',
    skills: [
      { name: 'Shopify', level: 92 },
      { name: 'Liquid', level: 88 },
      { name: 'Headless CMS', level: 80 },
      { name: 'Conversion Optimization', level: 85 },
      { name: 'Mobile-First Design', level: 95 },
    ],
  },
];

function TactileMarquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full overflow-hidden py-8 section-border bg-carbon">
      <div className="flex w-max animate-marquee">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex-shrink-0 px-8 font-mono text-lg lg:text-xl tracking-wider text-text-secondary hover:text-tactile transition-colors duration-300 whitespace-nowrap"
          >
            {item}
            <span className="ml-8 text-warm-border">|</span>
          </span>
        ))}
      </div>
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-[120px] bg-gradient-to-r from-carbon via-carbon/50 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-[120px] bg-gradient-to-l from-carbon via-carbon/50 to-transparent z-10" />
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.skill-category',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: skillsRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Animate skill bars
      const bars = document.querySelectorAll('.skill-bar-fill');
      bars.forEach((bar) => {
        const target = bar.getAttribute('data-level');
        gsap.fromTo(
          bar,
          { width: '0%' },
          {
            width: `${target}%`,
            duration: 1.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: bar,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="relative bg-carbon">
      {/* Marquee */}
      <TactileMarquee />

      {/* Skills Grid */}
      <div className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-tactile">{'// '}</span>
              <span className="font-mono text-xs tracking-widest uppercase text-text-secondary">
                02 — Technical Expertise
              </span>
            </div>
            <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-light text-text-main">
              System Specs
              <span className="text-tactile">.</span>
            </h2>
          </div>

          <div
            ref={skillsRef}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {skillCategories.map((category) => (
              <div
                key={category.title}
                className="skill-category analog-grid bg-graphite/30 p-6 lg:p-8"
              >
                {/* Category Header */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="status-dot live" />
                  <h3 className="font-mono text-sm tracking-widest uppercase text-text-main">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="font-mono text-xs text-text-secondary">
                          {skill.name}
                        </span>
                        <span className="font-mono text-[10px] text-tactile">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1 bg-surface-2 rounded-full overflow-hidden">
                        <div
                          className="skill-bar-fill h-full bg-gradient-to-r from-tactile to-cyan rounded-full"
                          data-level={skill.level}
                          style={{ width: '0%' }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
