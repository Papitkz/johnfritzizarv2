import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { VinylDeck } from '../components/VinylDeck';

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const [typingText, setTypingText] = useState('');
  const fullText = 'CRAFTING DIGITAL EXPERIENCES';

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypingText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.fromTo(
        titleRef.current?.querySelectorAll('.word') || [],
        { y: 80, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power4.out' }
      )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          descRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.5'
        )
        .fromTo(
          buttonsRef.current?.children || [],
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
          '-=0.4'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen bg-carbon flex items-center overflow-hidden"
    >
      {/* Background grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'linear-gradient(#EAEAEA 1px, transparent 1px), linear-gradient(90deg, #EAEAEA 1px, transparent 1px)',
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-20 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[80vh]">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            {/* Terminal-style label */}
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-tactile animate-pulse-glow" />
              <span className="font-mono text-xs tracking-widest uppercase text-tactile">
                FULL STACK DEVELOPER
              </span>
            </div>

            {/* Main Title */}
            <h1
              ref={titleRef}
              className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-light leading-[0.95] tracking-tight text-text-main mb-6"
            >
              <span className="word inline-block">JOHN</span>{' '}
              <span className="word inline-block">FRITZ</span>
              <br />
              <span className="word inline-block text-tactile">IZAR</span>
            </h1>

            {/* Typing subtitle */}
            <p
              ref={subtitleRef}
              className="font-mono text-sm sm:text-base tracking-wider text-cyan mb-6 min-h-[1.5em]"
            >
              {typingText}
              <span className="inline-block w-2 h-4 bg-cyan ml-1 animate-caret-blink" />
            </p>

            {/* Description */}
            <p
              ref={descRef}
              className="font-body text-base lg:text-lg text-text-secondary max-w-lg leading-relaxed mb-10"
            >
              Passionate Full Stack Developer with expertise in modern web technologies.
              I transform ideas into scalable, high-performance applications with clean code
              and intuitive user experiences.
            </p>

            {/* CTA Buttons */}
            <div ref={buttonsRef} className="flex flex-wrap gap-4">
              <a
                href="#experience"
                onClick={(e) => handleNavClick(e, '#experience')}
                className="tactile-btn inline-flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-tactile" />
                View Experience
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="tactile-btn inline-flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
                Contact Me
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 pt-8 border-t border-warm-border">
              {[
                { value: '5+', label: 'YEARS EXP' },
                { value: '10+', label: 'PROJECTS' },
                { value: '8+', label: 'HAPPY CLIENTS' },
                { value: '4+', label: 'WEB SYSTEMS' },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="font-display text-2xl lg:text-3xl font-light text-tactile">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[10px] tracking-widest text-text-secondary mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: 3D Scene */}
          <div className="order-1 lg:order-2 hero-3d-scene">
            <div className="relative aspect-square max-w-[500px] mx-auto lg:max-w-none">
              {/* <VinylDeck /> */}
              <img 
  src="https://johnfritzizar.netlify.app/assets/fritz3.0630d64f.png"
  alt="John Fritz Izar"
  className="w-full h-full object-contain"
/>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="font-mono text-[10px] tracking-widest text-text-secondary uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-text-secondary to-transparent" />
      </div>
    </section>
  );
}
