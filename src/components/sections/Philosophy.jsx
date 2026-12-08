import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PHILOSOPHY_CONTENT } from '../../data/content';
import TypewriterText from '../common/TypewriterText';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const splitGridRef = useRef(null);
  const arrowPathRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop pinned kinetic typography + word highlight sync
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const words = gsap.utils.toArray('.philosophy-word');
        const cards = gsap.utils.toArray('.belief-card');

        // Start words muted except first
        gsap.set(words, { opacity: 0.25, x: 0 });
        if (words[0]) {
          gsap.set(words[0], { opacity: 1, x: 10 });
        }

        ScrollTrigger.create({
          trigger: splitGridRef.current,
          start: 'top 18%',
          end: 'bottom 72%',
          pin: leftColRef.current,
          pinSpacing: true,
        });

        cards.forEach((card, idx) => {
          ScrollTrigger.create({
            trigger: card,
            start: 'top 58%',
            end: 'bottom 42%',
            onEnter: () => {
              words.forEach((w, wIdx) => {
                gsap.to(w, {
                  opacity: wIdx === idx ? 1 : 0.25,
                  x: wIdx === idx ? 10 : 0,
                  duration: 0.35,
                  ease: 'power2.out',
                });
              });
            },
            onEnterBack: () => {
              words.forEach((w, wIdx) => {
                gsap.to(w, {
                  opacity: wIdx === idx ? 1 : 0.25,
                  x: wIdx === idx ? 10 : 0,
                  duration: 0.35,
                  ease: 'power2.out',
                });
              });
            },
          });
        });
      });

      // Smooth appearing animation for belief cards & heading
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.philosophy-header', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.belief-card', {
          y: 34,
          opacity: 0,
          scale: 0.97,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.beliefs-list',
            start: 'top 82%',
            once: true,
          },
        });
      });

      // SVG Dashed Arrow Draw scrubbed to scroll
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const path = arrowPathRef.current;
        if (path) {
          const length = path.getTotalLength();
          gsap.set(path, {
            strokeDasharray: length,
            strokeDashoffset: length,
          });

          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'center 75%',
              end: 'bottom 65%',
              scrub: 1,
            },
          });
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="philosophy"
      ref={sectionRef}
      className="py-16 md:py-24 overflow-hidden"
    >
      <div className="max-w-container mx-auto px-5 sm:px-6 md:px-12">
        {/* Top Heading Block */}
        <div className="philosophy-header max-w-3xl mb-14 md:mb-16">
          <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted dark:text-[#A8A29A] mb-3">
            {PHILOSOPHY_CONTENT.eyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-[46px] font-extrabold text-charcoal dark:text-cream leading-[1.12] tracking-[-0.02em]">
            {PHILOSOPHY_CONTENT.heading}
          </h2>
          <p className="mt-3 text-sm sm:text-base font-medium text-charcoal/75 dark:text-cream/75">
            <TypewriterText
              text="Creativity is not just what we do — it's how we think."
              speed={0.035}
              cursorClassName="bg-coral"
            />
          </p>
        </div>

        {/* Asymmetric 2-Column Split */}
        <div
          ref={splitGridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
        >
          {/* Left: Massive Stacked Typography + Curved Dashed Arrow */}
          <div ref={leftColRef} className="lg:col-span-6 relative">
            <div className="flex flex-col select-none">
              {PHILOSOPHY_CONTENT.words.map((word) => (
                <span
                  key={word}
                  className="philosophy-word font-display text-5xl sm:text-6xl xl:text-[68px] font-extrabold uppercase text-charcoal dark:text-cream leading-[1.03] tracking-[-0.03em]"
                >
                  {word}
                </span>
              ))}
            </div>

            {/* Hand-drawn dashed curved SVG arrow pointing down toward Contact */}
            <div className="mt-6 pl-2 hidden sm:block">
              <svg
                viewBox="0 0 360 120"
                fill="none"
                className="w-72 md:w-80 h-auto text-charcoal/55 dark:text-cream/45"
                aria-hidden="true"
              >
                <path
                  ref={arrowPathRef}
                  d="M12 12 C 95 14, 155 82, 260 96 C 302 102, 330 90, 344 74"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                />
                <path
                  d="M334 74 L346 72 L344 85"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Right: Our Core Beliefs Cards */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-xl font-bold text-charcoal dark:text-cream mb-6">
              Our Core Beliefs
            </h3>

            <div className="beliefs-list flex flex-col gap-5">
              {PHILOSOPHY_CONTENT.beliefs.map((belief) => (
                <article
                  key={belief.id}
                  className="belief-card rounded-[20px] bg-beige/90 dark:bg-[#191816] border border-charcoal/5 dark:border-white/10 p-6 sm:p-7 shadow-[0_6px_24px_rgba(24,24,24,0.03)] dark:shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
                >
                  <h4 className="font-display text-base sm:text-lg font-bold text-charcoal dark:text-cream mb-2">
                    {belief.title}
                  </h4>
                  <p className="text-sm text-muted dark:text-[#A8A29A] leading-relaxed">
                    {belief.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
