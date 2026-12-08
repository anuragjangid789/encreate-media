import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Compass,
  Target,
  Layers,
  MessageSquareHeart,
  Gem,
  Zap,
  ChevronsRight,
} from 'lucide-react';
import { WHY_CHOOSE_US } from '../../data/content';
import SectionHeader from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  compass: Compass,
  target: Target,
  layers: Layers,
  message: MessageSquareHeart,
  gem: Gem,
  zap: Zap,
};

export default function WhyChooseUs() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '.why-grid',
            start: 'top 82%',
            once: true,
          },
        });

        tl.from('.why-badge', {
          scale: 0.5,
          opacity: 0,
          duration: 0.55,
          stagger: 0.09,
          ease: 'back.out(1.7)',
          clearProps: 'transform,opacity',
        }).from(
          '.why-text',
          {
            y: 16,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      });

      // Subtle scrubbed float on desktop
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.why-grid > div:nth-child(even)',
          { y: 16 },
          {
            y: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: '.why-grid',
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
    <section ref={sectionRef} className="py-16 md:py-20">
      <div className="max-w-container mx-auto px-5 sm:px-6 md:px-12">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <SectionHeader
            eyebrow={WHY_CHOOSE_US.eyebrow}
            eyebrowIcon={<ChevronsRight className="w-3.5 h-3.5 text-coral" />}
            title={WHY_CHOOSE_US.heading}
          />
          <p className="mt-4 text-sm sm:text-base text-muted dark:text-[#A8A29A] leading-relaxed">
            {WHY_CHOOSE_US.subtitle}
          </p>
        </div>

        <div className="why-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {WHY_CHOOSE_US.items.map((item) => {
            const Icon = ICON_MAP[item.icon] || Compass;
            return (
              <div
                key={item.id}
                className="flex flex-col items-center text-center group"
              >
                <div className="why-badge w-14 h-14 rounded-full bg-beige dark:bg-[#1E1D1B] border border-charcoal/5 dark:border-white/10 flex items-center justify-center text-charcoal dark:text-cream mb-4 shadow-sm group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>

                <h3 className="why-text font-display text-base font-bold text-charcoal dark:text-cream mb-1.5">
                  {item.title}
                </h3>

                <p className="why-text text-xs sm:text-sm text-muted dark:text-[#A8A29A] max-w-xs leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
