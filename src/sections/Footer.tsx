import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function OscillatingStrings() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.offsetWidth || window.innerWidth;
    const height = canvas.offsetHeight || 400;
    canvas.width = width;
    canvas.height = height;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
    camera.position.set(0, 20, 100);
    camera.lookAt(0, 0, 0);

    const totalLines = 40;
    const pointsPerLine = 70;
    const lines: THREE.Line[] = [];
    const lineGeometries: THREE.BufferGeometry[] = [];

    for (let i = 0; i < totalLines; i++) {
      const points: THREE.Vector3[] = [];
      for (let j = 0; j < pointsPerLine; j++) {
        const z = (j / pointsPerLine) * 400 - 200;
        const x = Math.sin(z * 0.008 + i * 0.2) * 30;
        const y = Math.cos(z * 0.01 + i) * 15;
        points.push(new THREE.Vector3(x, y, z));
      }

      const geometry = new THREE.BufferGeometry().setFromPoints(points);
      lineGeometries.push(geometry);

      const material = new THREE.LineBasicMaterial({
        color: 0x000000,
        transparent: true,
        opacity: 0.15,
      });

      const line = new THREE.Line(geometry, material);
      lines.push(line);
      scene.add(line);
    }

    let animationId: number;
    const animate = () => {
      const time = Date.now() * 0.001;

      for (let i = 0; i < totalLines; i++) {
        const positions = lineGeometries[i].attributes.position.array as Float32Array;
        for (let j = 0; j < pointsPerLine; j++) {
          const idx = j * 3;
          positions[idx] = Math.sin(j * 0.2 + time + i * 0.1) * 30;
        }
        lineGeometries[i].attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      const w = canvas.offsetWidth || window.innerWidth;
      const h = canvas.offsetHeight || 400;
      canvas.width = w;
      canvas.height = h;
      renderer.setSize(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      lines.forEach((line) => {
        line.geometry.dispose();
        (line.material as THREE.Material).dispose();
      });
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: 0.15 }}
    />
  );
}

export function Footer() {
  return (
    <footer className="relative bg-[#0A0A0C] py-24 lg:py-32 overflow-hidden">
      {/* Oscillating Strings Background */}
      <OscillatingStrings />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Large Watermark */}
        <div className="text-center mb-16">
          <span className="font-display text-[120px] lg:text-[200px] font-light text-text-main/[0.03] select-none leading-none">
            JFI
          </span>
        </div>

        {/* Footer Content */}
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="font-mono text-sm tracking-widest uppercase text-text-main mb-4">
              <span className="text-tactile">{'<'}</span>
              JFI
              <span className="text-tactile">{'/>'}</span>
            </div>
            <p className="font-body text-sm text-text-secondary leading-relaxed">
              Full Stack Developer specializing in e-commerce and Shopify solutions.
              Based in General Trias, Philippines.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="font-mono text-[10px] tracking-widest uppercase text-text-secondary mb-4">
              Navigation
            </div>
            <div className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block font-mono text-sm text-text-secondary hover:text-tactile transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="font-mono text-[10px] tracking-widest uppercase text-text-secondary mb-4">
              Connect
            </div>
            <div className="space-y-2">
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
                  className="block font-mono text-sm text-text-secondary hover:text-tactile transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-warm-border flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-mono text-xs text-text-secondary">
            <span className="text-tactile">©</span> 2025 John Fritz Izar. All rights reserved.
          </div>
          <div className="font-mono text-[10px] tracking-widest text-text-secondary/50">
            DESIGNED & BUILT WITH PRECISION
          </div>
        </div>
      </div>
    </footer>
  );
}
