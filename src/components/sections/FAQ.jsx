import { useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../../data/content';
import SectionHeader from '../common/SectionHeader';

gsap.registerPlugin(ScrollTrigger);

export default function FAQ() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.faq-item', {
          y: 24,
          x: (i) => (i % 2 === 0 ? -16 : 16),
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.faq-list',
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section id="faq" ref={sectionRef} className="py-12 md:py-20">
      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
        <SectionHeader
          eyebrow="FREQUENTLY ASKED QUESTIONS"
          title="Clarity Before We Create."
          className="mb-9 sm:mb-12"
        />

        <div className="faq-list space-y-3 sm:space-y-3.5">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="faq-item rounded-2xl bg-white/75 dark:bg-[#171615] border border-charcoal/5 dark:border-white/10 overflow-hidden transition-colors duration-200"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4 text-left"
                >
                  <span className="font-display text-sm sm:text-lg font-bold text-charcoal dark:text-cream">
                    {item.question}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-beige dark:bg-[#23211E] flex items-center justify-center text-charcoal dark:text-cream shrink-0">
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-5 text-sm text-muted dark:text-[#A8A29A] leading-relaxed border-t border-charcoal/5 dark:border-white/10 pt-3.5">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
