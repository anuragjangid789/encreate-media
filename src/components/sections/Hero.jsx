import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../../data/content';
import heroImage from '../../assets/hero-image.webp';
import MagneticButton from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const mediaRef = useRef(null);
  const headlineRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        tl.fromTo(
          cardRef.current,
          { scale: 0.94, borderRadius: '40px', opacity: 0.85 },
          { scale: 1, borderRadius: '28px', opacity: 1, duration: 1.1 }
        )
          .from(
            headlineRef.current,
            {
              y: 28,
              opacity: 0,
              duration: 0.85,
              clearProps: 'transform,opacity',
            },
            '-=0.75'
          )
          .from(
            '.hero-fade-up',
            {
              y: 22,
              opacity: 0,
              duration: 0.7,
              stagger: 0.1,
              clearProps: 'transform,opacity',
            },
            '-=0.45'
          );

        // Desktop parallax scrub on ambient blobs only (keep hero card size & image static)
        const desktopMm = gsap.matchMedia();
        desktopMm.add('(min-width: 769px)', () => {
          gsap.to('.hero-blob-left', {
            y: -45,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          });

          gsap.to('.hero-blob-right', {
            y: 45,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 1,
            },
          });
        });

        return () => {
          desktopMm.revert();
        };
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative pt-6 sm:pt-10 pb-10 md:pb-16 overflow-x-clip"
    >
      {/* Subtle ambient organic blobs behind Hero */}
      <div
        aria-hidden="true"
        className="hero-blob-left pointer-events-none absolute top-12 -left-24 w-72 h-72 rounded-full bg-sand/90 dark:bg-[#191816] blur-sm -z-10"
      />
      <div
        aria-hidden="true"
        className="hero-blob-right pointer-events-none absolute bottom-4 -right-24 w-80 h-80 rounded-full bg-sand/80 dark:bg-[#161513] -z-10"
      />

      <div className="max-w-[1560px] mx-auto px-3 sm:px-3 md:px-4">
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-cinema h-[430px] sm:h-[580px] md:h-[650px] flex flex-col items-center justify-start shadow-[0_24px_60px_rgba(18,18,18,0.16)]"
        >
          {/* Showcase Image anchored to bottom, above black background */}
          <div className="hero-fade-up pointer-events-none absolute inset-x-0 bottom-0 top-0 z-10 flex items-end justify-center">
            <img
              ref={mediaRef}
              src={heroImage}
              alt="Encreate Media creative production showcase"
              className="w-[94%] sm:w-[75%] h-auto max-h-full object-contain object-bottom translate-y-[12%] block"
            />
          </div>

          {/* Hero Content (above image) */}
          <div className="relative z-20 max-w-3xl mx-auto text-center px-4 sm:px-12 pt-7 sm:pt-11">
            <h1
              ref={headlineRef}
              className="font-display text-[22px] sm:text-4xl md:text-[42px] lg:text-[46px] font-extrabold uppercase text-white !leading-[1.12] sm:!leading-[1.08] tracking-[0.02em]"
            >
              {HERO_CONTENT.headline}
            </h1>

            <div className="hero-fade-up mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:gap-4">
              <MagneticButton
                as="a"
                href="#services"
                className="inline-flex items-center gap-2 rounded-full bg-coral hover:bg-coral-hover text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 transition-colors duration-200 shadow-lg shadow-coral/25"
              >
                {HERO_CONTENT.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/5 hover:bg-white/15 backdrop-blur-sm text-white text-xs sm:text-sm font-semibold px-5 sm:px-6 py-2.5 sm:py-3 transition-colors duration-200"
              >
                {HERO_CONTENT.secondaryCta}
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
