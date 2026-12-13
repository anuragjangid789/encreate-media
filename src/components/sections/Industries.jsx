import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { INDUSTRIES } from '../../data/content';
import SectionHeader from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function Industries() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.industry-row', {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.industries-list',
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-12 md:py-24">
      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
        <SectionHeader
          eyebrow={INDUSTRIES.eyebrow}
          title={INDUSTRIES.heading}
          className="mb-10 sm:mb-14"
        />

        <div className="industries-list grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16">
          {INDUSTRIES.items.map((item, idx) => (
            <div
              key={item.id}
              className="industry-row group relative py-4 sm:py-5 border-b border-charcoal/10 dark:border-white/10 flex items-baseline justify-between gap-4"
            >
              <span className="font-display text-base sm:text-xl font-bold text-charcoal dark:text-cream transition-all duration-300 group-hover:translate-x-2 group-hover:text-coral">
                {item.label}
              </span>

              <span className="font-display text-xs font-bold tracking-[0.14em] text-ochre/80 group-hover:text-coral transition-colors duration-300">
                {String(idx + 1).padStart(2, '0')}
              </span>

              <span
                aria-hidden="true"
                className="absolute bottom-[-1px] left-0 h-[1.5px] w-0 bg-coral transition-all duration-300 group-hover:w-full"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
