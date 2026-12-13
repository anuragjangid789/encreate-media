import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CREATIVE_PROCESS } from '../../data/content';
import SectionHeader from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function CreativeProcess() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.process-header', {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.process-card', {
          y: 42,
          opacity: 0,
          scale: 0.96,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.process-badge', {
          scale: 0.5,
          rotation: -12,
          duration: 0.6,
          stagger: 0.1,
          ease: 'back.out(1.7)',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.process-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="process" ref={sectionRef} className="py-12 md:py-24">
      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
        <div className="process-header max-w-2xl mx-auto text-center mb-10 md:mb-14">
          <SectionHeader
            eyebrow={CREATIVE_PROCESS.eyebrow}
            title={CREATIVE_PROCESS.heading}
          />
          <p className="mt-4 text-sm sm:text-base text-muted dark:text-[#A8A29A] leading-relaxed">
            {CREATIVE_PROCESS.subtitle}
          </p>
        </div>

        <div className="process-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {CREATIVE_PROCESS.steps.map((step) => (
            <article
              key={step.number}
              className="process-card rounded-card bg-white/75 dark:bg-[#171615] border border-charcoal/5 dark:border-white/10 p-5 sm:p-7 shadow-[0_8px_28px_rgba(24,24,24,0.03)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)] hover:border-ochre/40 dark:hover:border-ochre/50 transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <span className="process-badge inline-flex items-center justify-center w-10 h-10 rounded-full bg-beige dark:bg-[#23211E] font-display text-xs font-extrabold text-charcoal dark:text-cream">
                  {step.number}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ochre">
                  {step.subtitle}
                </span>
              </div>

              <h3 className="font-display text-xl font-bold text-charcoal dark:text-cream mb-2">
                {step.title}
              </h3>

              <p className="text-sm text-muted dark:text-[#A8A29A] leading-relaxed">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
