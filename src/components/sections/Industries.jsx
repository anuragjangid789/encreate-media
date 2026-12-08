import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Shirt,
  Utensils,
  Building2,
  HeartPulse,
  GraduationCap,
  Cpu,
  ShoppingBag,
  Rocket,
} from 'lucide-react';
import { INDUSTRIES } from '../../data/content';
import SectionHeader from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  shirt: Shirt,
  utensils: Utensils,
  building: Building2,
  'heart-pulse': HeartPulse,
  'graduation-cap': GraduationCap,
  cpu: Cpu,
  'shopping-bag': ShoppingBag,
  rocket: Rocket,
};

export default function Industries() {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.industry-card', {
          y: 28,
          scale: 0.92,
          opacity: 0,
          duration: 0.6,
          stagger: { amount: 0.4, from: 'start' },
          ease: 'back.out(1.4)',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.industries-grid',
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-16 md:py-20">
      <div className="max-w-container mx-auto px-5 sm:px-6 md:px-12">
        <SectionHeader
          eyebrow={INDUSTRIES.eyebrow}
          title={INDUSTRIES.heading}
          className="mb-12"
        />

        <div className="industries-grid grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
          {INDUSTRIES.items.map((item) => {
            const Icon = ICON_MAP[item.icon] || Rocket;
            return (
              <div
                key={item.id}
                className="industry-card group rounded-2xl bg-beige/70 dark:bg-[#191816] hover:bg-beige dark:hover:bg-[#22201D] border border-charcoal/5 dark:border-white/10 p-5 sm:p-6 flex flex-col items-center text-center gap-3 transition-all duration-250 hover:-translate-y-1"
              >
                <div className="w-11 h-11 rounded-full bg-cream dark:bg-[#262421] text-charcoal dark:text-cream flex items-center justify-center group-hover:bg-coral group-hover:text-white transition-colors duration-250 shadow-sm">
                  <Icon className="w-5 h-5" strokeWidth={1.8} />
                </div>
                <span className="font-display text-sm font-bold text-charcoal dark:text-cream">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
