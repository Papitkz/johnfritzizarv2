import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        formRef.current,
        { y: 50, opacity: 0 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative bg-graphite py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="font-mono text-xs text-tactile">{'// '}</span>
            <span className="font-mono text-xs tracking-widest uppercase text-text-secondary">
              05 — Get In Touch
            </span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl xl:text-6xl font-light text-text-main">
            Contact
            <span className="text-tactile">.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div>
            <p className="font-body text-lg text-text-main leading-relaxed mb-8">
              Interested in working together? I&apos;d love to hear about your project.
              Let&apos;s build something amazing.
            </p>

            <div className="space-y-6">
              {[
                {
                  label: 'Email',
                  value: 'johnfritzizar@gmail.com',
                  href: 'mailto:johnfritzizar@gmail.com',
                },
                {
                  label: 'Phone',
                  value: '+63 956 487 4933',
                  href: 'tel:+639564874933',
                },
                {
                  label: 'Location',
                  value: 'General Trias, Cavite, PH',
                  href: '#',
                },
              ].map((info) => (
                <div
                  key={info.label}
                  className="flex items-start gap-4 group"
                >
                  <span className="status-dot live mt-1.5" />
                  <div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-text-secondary mb-1">
                      {info.label}
                    </div>
                    <a
                      href={info.href}
                      className="font-mono text-sm text-text-main hover:text-tactile transition-colors"
                    >
                      {info.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-10 pt-6 border-t border-warm-border">
              <div className="font-mono text-[10px] tracking-widest uppercase text-text-secondary mb-4">
                Connect
              </div>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'GitHub', url: 'https://github.com/Papitkz' },
                  { name: 'LinkedIn', url: 'https://ph.linkedin.com/in/john-fritz-izar-bb5862284' },
                  { name: 'Portfolio', url: 'https://johnfritzizar.netlify.app/' },
                ].map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile-btn text-xs"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Terminal Form */}
          <div ref={formRef} className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot red" />
              <div className="terminal-dot yellow" />
              <div className="terminal-dot green" />
              <span className="font-mono text-xs text-text-secondary ml-2">
                contact.sh
              </span>
            </div>
            <div className="p-6 lg:p-8">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                    <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl text-text-main mb-2">Message Sent!</h3>
                  <p className="font-mono text-sm text-text-secondary">I&apos;ll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-mono text-xs text-text-secondary mb-2">
                      <span className="text-tactile">$</span> name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-carbon border border-warm-border px-4 py-3 font-mono text-sm text-text-main focus:border-tactile focus:outline-none transition-colors"
                      placeholder="Enter your name..."
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-text-secondary mb-2">
                      <span className="text-tactile">$</span> email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-carbon border border-warm-border px-4 py-3 font-mono text-sm text-text-main focus:border-tactile focus:outline-none transition-colors"
                      placeholder="Enter your email..."
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-xs text-text-secondary mb-2">
                      <span className="text-tactile">$</span> message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-carbon border border-warm-border px-4 py-3 font-mono text-sm text-text-main focus:border-tactile focus:outline-none transition-colors resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="tactile-btn w-full justify-center disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-tactile border-t-transparent rounded-full animate-spin" />
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-tactile" />
                        Execute Message
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
