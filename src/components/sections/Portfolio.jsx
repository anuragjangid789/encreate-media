import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Play, ArrowRight } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../../data/content';
import SectionHeader from '../common/SectionHeader';
import CustomCursor from '../common/CustomCursor';
import MagneticButton from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const sectionRef = useRef(null);
  const cursorRef = useRef(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredItems =
    activeCategory === 'All Projects'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  // Floating "VIEW" cursor tracking with gsap.quickTo
  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReducedMotion || isTouchDevice) return undefined;

    const xTo = gsap.quickTo(cursorEl, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursorEl, 'y', { duration: 0.28, ease: 'power3.out' });

    const handleMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.portfolio-filter-btn', {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.portfolio-filters',
            start: 'top 88%',
            once: true,
          },
        });

        gsap.from('.portfolio-card', {
          y: 44,
          scale: 0.97,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.portfolio-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });

      // Subtle scrubbed parallax offset on center column cards on desktop
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.portfolio-card-center',
          { y: 24 },
          {
            y: -14,
            ease: 'none',
            scrollTrigger: {
              trigger: '.portfolio-grid',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="portfolio" ref={sectionRef} className="py-16 md:py-24">
      <CustomCursor ref={cursorRef} visible={cursorVisible} />

      <div className="max-w-container mx-auto px-5 sm:px-6 md:px-12">
        <SectionHeader
          eyebrow="OUR WORK — PORTFOLIO"
          title="Ideas We've Brought to Life."
          className="mb-8"
        />

        {/* Category Filter Pills */}
        <div className="portfolio-filters flex flex-wrap items-center justify-center gap-2 mb-12">
          {PORTFOLIO_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`portfolio-filter-btn rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-charcoal dark:bg-cream text-cream dark:text-charcoal shadow-sm'
                    : 'bg-beige/70 dark:bg-[#191816] text-charcoal/80 dark:text-cream/75 hover:bg-beige dark:hover:bg-[#24221F]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="portfolio-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, idx) => (
            <a
              key={item.id}
              href="#contact"
              onMouseEnter={() => setCursorVisible(true)}
              onMouseLeave={() => setCursorVisible(false)}
              className={`portfolio-card ${
                idx % 3 === 1 ? 'portfolio-card-center' : ''
              } group relative overflow-hidden rounded-card aspect-[16/11] bg-cinema shadow-[0_14px_40px_rgba(18,18,18,0.12)] md:cursor-none block`}
            >
              <img
                src={item.image}
                alt={item.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
              />

              {/* Dark gradient overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-cinema/95 via-cinema/45 to-cinema/15 group-hover:from-cinema/95 group-hover:via-cinema/60 transition-colors duration-500"
              />

              {/* Top Client Pill */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="rounded-full bg-white/15 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                  {item.category}
                </span>
                <span className="text-[11px] font-medium text-white/75">
                  {item.client}
                </span>
              </div>

              {/* Bottom Content */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-extrabold uppercase text-white leading-tight tracking-[-0.01em]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-white/75 line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center shrink-0 group-hover:bg-coral group-hover:border-coral transition-colors duration-300">
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <MagneticButton
            as="a"
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-charcoal/25 dark:border-white/25 bg-transparent hover:bg-charcoal dark:hover:bg-cream hover:text-cream dark:hover:text-charcoal text-charcoal dark:text-cream text-xs sm:text-sm font-semibold px-7 py-3 transition-colors duration-250"
          >
            View All Projects
            <ArrowRight className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
