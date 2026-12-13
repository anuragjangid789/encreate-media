import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { MARQUEE_WORDS } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

export default function MarqueeBand() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        if (!track) return undefined;

        const marqueeTween = gsap.to(track, {
          xPercent: -50,
          duration: 24,
          repeat: -1,
          ease: 'none',
        });

        // Boost marquee speed based on ScrollTrigger scroll velocity
        let resetTimer;
        ScrollTrigger.create({
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => {
            const velocity = Math.min(Math.abs(self.getVelocity()) / 450, 3.2);
            const direction = self.direction === -1 ? -1 : 1;
            gsap.to(marqueeTween, {
              timeScale: direction * (1 + velocity),
              duration: 0.25,
              overwrite: true,
            });
            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
              gsap.to(marqueeTween, {
                timeScale: direction,
                duration: 0.6,
                ease: 'power2.out',
              });
            }, 120);
          },
        });

        return () => clearTimeout(resetTimer);
      });
    },
    { scope: containerRef }
  );

  const repeatedWords = [...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="py-3.5 sm:py-5 border-y border-charcoal/10 dark:border-white/10 bg-sand/55 dark:bg-[#151413] overflow-hidden select-none"
    >
      <div ref={trackRef} className="flex items-center gap-6 sm:gap-8 w-max whitespace-nowrap">
        {repeatedWords.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="inline-flex items-center gap-6 sm:gap-8 font-display text-xs sm:text-base font-extrabold tracking-[0.14em] uppercase text-charcoal/80 dark:text-cream/80"
          >
            <span>{word}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-coral" />
          </span>
        ))}
      </div>
    </div>
  );
}
