import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    name: 'Join Achilles',
    url: 'https://www.joinachilles.com/',
    description: 'Fitness & workout companion platform with modern UI and seamless user experience.',
    status: 'live',
    tags: ['Vue.js', 'Modern UI', 'Fitness'],
    color: '#FF3D00',
  },
  {
    id: 2,
    name: 'Expedition OZ',
    url: 'https://expeditionoz.netlify.app/',
    description: 'Luxury live-aboard Ningaloo Reef tours. Adventure meets premium web design.',
    status: 'live',
    tags: ['Vue.js', 'Luxury', 'Tourism'],
    color: '#00E5FF',
  },
  {
    id: 3,
    name: 'SNDR KYT',
    url: 'https://sndrkyt.netlify.app/',
    description: 'Streetwear fashion brand platform with bold aesthetics.',
    status: 'live',
    tags: ['Fashion', 'Streetwear', 'E-Commerce'],
    color: '#FF3D00',
  },
  {
    id: 4,
    name: 'AutoLux Inventory',
    url: 'https://autoluxinventory.netlify.app/',
    description: 'Automotive inventory management system with real-time data display.',
    status: 'live',
    tags: ['Inventory', 'Automotive', 'Dashboard'],
    color: '#00E5FF',
  },
  {
    id: 5,
    name: 'Ampersand SX',
    url: 'https://ampersandsx.netlify.app/',
    description: 'Premium brand showcase with sophisticated design language.',
    status: 'live',
    tags: ['Branding', 'Premium', 'Showcase'],
    color: '#FF3D00',
  },
  {
    id: 6,
    name: 'Luxxyrious',
    url: 'https://luxxyrious.netlify.app/',
    description: 'Luxury e-commerce experience with high-end visual design.',
    status: 'live',
    tags: ['E-Commerce', 'Luxury', 'Shopify'],
    color: '#00E5FF',
  },
  {
    id: 7,
    name: 'Luxemart Inventory',
    url: 'https://luxemartinventory.netlify.app/',
    description: 'Advanced inventory system for luxury goods management.',
    status: 'live',
    tags: ['Inventory', 'Luxury', 'Management'],
    color: '#FF3D00',
  },
];

function ProjectCard({ project }: { project: typeof projects[0] }) {
  const [isHovered, setIsHovered] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={cardRef}
      className={`analog-grid bg-graphite/50 overflow-hidden transition-all duration-500 ${
        isHovered ? 'border-cyan' : 'border-warm-border'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-warm-border bg-surface-2/50">
        <div className="flex items-center gap-3">
          <span className={`status-dot ${project.status === 'live' ? 'live' : 'dev'}`} />
          <span className="font-mono text-xs tracking-wider uppercase text-text-secondary">
            {project.status === 'live' ? 'LIVE PRODUCTION' : 'DEV BUILD'}
          </span>
        </div>
        <span className="font-mono text-[10px] text-text-secondary">
          {String(project.id).padStart(3, '0')}
        </span>
      </div>

      {/* Iframe Preview */}
      <div className="relative aspect-[16/10] bg-carbon overflow-hidden">
        {!iframeLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-graphite">
            <div className="flex flex-col items-center gap-3">
              <div className="w-8 h-8 border-2 border-tactile border-t-transparent rounded-full animate-spin" />
              <span className="font-mono text-xs text-text-secondary">Loading preview...</span>
            </div>
          </div>
        )}
        <iframe
          src={project.url}
          title={project.name}
          className="w-full h-full border-0"
          loading="lazy"
          sandbox="allow-scripts allow-same-origin allow-popups"
          onLoad={() => setIframeLoaded(true)}
        />

        {/* Overlay on hover */}
        <div
          className={`absolute inset-0 bg-carbon/80 backdrop-blur-sm flex items-center justify-center transition-all duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <span
                className="w-2 h-2 rounded-full animate-pulse-glow"
                style={{ backgroundColor: project.color, boxShadow: `0 0 8px ${project.color}` }}
              />
              <span className="font-mono text-xs tracking-widest uppercase" style={{ color: project.color }}>
                VIEW SIGNAL
              </span>
            </div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tactile-btn inline-flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: project.color }} />
              Visit Site
            </a>
          </div>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5">
        <h3 className="font-display text-xl lg:text-2xl font-light text-text-main mb-2">
          {project.name}
        </h3>
        <p className="font-body text-sm text-text-secondary leading-relaxed mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-mono text-[10px] tracking-wider uppercase px-2 py-1 border border-warm-border text-text-secondary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-card',
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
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
      id="projects"
      ref={sectionRef}
      className="relative bg-graphite py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-tactile">{'// '}</span>
            <span className="font-mono text-xs tracking-widest uppercase text-text-secondary">
              03 — Control Surface
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-light text-text-main mb-4">
            Projects
            <span className="text-tactile">.</span>
          </h2>
          <p className="font-body text-base text-text-secondary max-w-xl">
            A selection of Shopify e-commerce projects and web systems I&apos;ve built,
            optimized for conversion and user experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div ref={gridRef} className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
