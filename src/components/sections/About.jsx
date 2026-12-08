import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Check, Minus } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/content';
import SectionHeader from '../common/SectionHeader';
import MagneticButton from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const imageRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        tl.fromTo(
          imageWrapRef.current,
          { clipPath: 'inset(10% 10% 10% 10% round 28px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 28px)',
            duration: 1.05,
            ease: 'power3.out',
          }
        )
          .fromTo(
            imageRef.current,
            { scale: 1.15 },
            { scale: 1, duration: 1.15, ease: 'power3.out' },
            '<'
          )
          .from(
            '.about-text-stagger',
            {
              x: 30,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            },
            '-=0.75'
          );

        // Vision & Mission card staggered reveal
        gsap.from('.about-vm-card', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.about-vm-grid',
            start: 'top 86%',
            once: true,
          },
        });
      });

      // Scrubbed parallax on background sand blobs
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.to('.about-bg-blob', {
          y: -40,
          rotation: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="about" ref={sectionRef} className="relative py-16 md:py-24 overflow-hidden">
      <div
        aria-hidden="true"
        className="about-bg-blob pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full bg-sand/70 dark:bg-[#181715] -z-10"
      />

      <div className="max-w-container mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Brand Identity Illustration */}
          <div className="lg:col-span-6 relative">
            <div ref={imageWrapRef} className="relative overflow-hidden">
              <img
                ref={imageRef}
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                loading="lazy"
                className="w-full h-auto object-contain block"
              />
            </div>

            {/* Vision & Mission Compact Cards */}
            <div className="about-vm-grid mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="about-vm-card rounded-2xl bg-beige/75 dark:bg-[#191816] border border-charcoal/5 dark:border-white/10 p-5">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-ochre mb-1.5">
                  Our Vision
                </span>
                <p className="text-xs text-charcoal/85 dark:text-cream/80 leading-relaxed">
                  {ABOUT_CONTENT.vision}
                </p>
              </div>
              <div className="about-vm-card rounded-2xl bg-beige/75 dark:bg-[#191816] border border-charcoal/5 dark:border-white/10 p-5">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-ochre mb-1.5">
                  Our Mission
                </span>
                <p className="text-xs text-charcoal/85 dark:text-cream/80 leading-relaxed">
                  {ABOUT_CONTENT.mission}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Text Block & Positioning */}
          <div className="lg:col-span-6">
            <div className="about-text-stagger">
              <SectionHeader
                eyebrow={ABOUT_CONTENT.eyebrow}
                title={ABOUT_CONTENT.heading}
                align="left"
              />
            </div>

            <p className="about-text-stagger mt-5 text-base text-muted dark:text-[#A8A29A] leading-relaxed">
              {ABOUT_CONTENT.bio}
            </p>

            {/* Positive Positioning: What We Are / What We Are Not */}
            <div className="about-text-stagger mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl bg-white/70 dark:bg-[#171615] border border-charcoal/5 dark:border-white/10 p-5">
              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-charcoal dark:text-cream mb-2.5">
                  What We Are
                </h3>
                <ul className="space-y-1.5">
                  {ABOUT_CONTENT.weAre.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-charcoal/85 dark:text-cream/85"
                    >
                      <Check className="w-3.5 h-3.5 text-coral shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-xs font-bold uppercase tracking-[0.12em] text-muted dark:text-[#A8A29A] mb-2.5">
                  Beyond Templates
                </h3>
                <ul className="space-y-1.5">
                  {ABOUT_CONTENT.weAreNot.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs text-muted dark:text-[#A8A29A]"
                    >
                      <Minus className="w-3.5 h-3.5 text-ochre shrink-0" />
                      <span>Not {item.toLowerCase()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about-text-stagger mt-7">
              <MagneticButton
                as="a"
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-coral hover:bg-coral-hover text-white text-xs sm:text-sm font-semibold px-6 py-3.5 transition-colors duration-200 shadow-md shadow-coral/20"
              >
                {ABOUT_CONTENT.cta}
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
