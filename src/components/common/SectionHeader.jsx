import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function SectionHeader({
  eyebrow,
  title,
  align = 'center',
  className = '',
  eyebrowIcon = null,
}) {
  const headerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.section-header-item', {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 88%',
            once: true,
          },
        });
      });
    },
    { scope: headerRef }
  );

  const alignmentClasses =
    align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div ref={headerRef} className={`flex flex-col ${alignmentClasses} ${className}`}>
      {eyebrow && (
        <span className="section-header-item inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted dark:text-[#A8A29A] mb-2.5">
          {eyebrowIcon}
          {eyebrow}
        </span>
      )}
      <h2 className="section-header-item font-display text-3xl sm:text-4xl md:text-[42px] font-extrabold text-charcoal dark:text-cream leading-[1.12] tracking-[-0.02em]">
        {title}
      </h2>
    </div>
  );
}
