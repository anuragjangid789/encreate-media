import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Video,
  Megaphone,
  Globe,
  Smartphone,
  Layers,
  Compass,
  PenTool,
  Package,
  Mic,
  Camera,
  FileText,
  ArrowRight,
} from 'lucide-react';
import { SERVICES } from '../../data/content';
import SectionHeader from '../common/SectionHeader';
import ServiceDetailModal from '../common/ServiceDetailModal';

gsap.registerPlugin(ScrollTrigger);

const ICON_MAP = {
  video: Video,
  megaphone: Megaphone,
  globe: Globe,
  smartphone: Smartphone,
  layers: Layers,
  compass: Compass,
  'pen-tool': PenTool,
  package: Package,
  mic: Mic,
  camera: Camera,
  'file-text': FileText,
};

export default function Services({ onSelectService }) {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeService, setActiveService] = useState(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop & Tablet: Pinned ScrollTrigger horizontal carousel
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const track = trackRef.current;
        const viewport = viewportRef.current;
        if (!track || !viewport) return undefined;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - viewport.clientWidth);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 12%',
            end: () => `+=${getScrollDistance() + 180}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        tl.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
        });

        if (progressBarRef.current) {
          tl.fromTo(
            progressBarRef.current,
            { scaleX: 0 },
            { scaleX: 1, ease: 'none' },
            0
          );
        }

        return undefined;
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.service-card', {
          y: 36,
          opacity: 0,
          duration: 0.7,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <>
      <section
        id="services"
        ref={sectionRef}
        className="py-12 md:py-20 overflow-hidden"
      >
        <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-8 sm:mb-10">
            <SectionHeader
              eyebrow="OUR SERVICES"
              title="What We Create"
              align="center"
              className="md:items-start md:text-left md:mx-0"
            />

            <span className="md:hidden text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-[#A8A29A]">
              Swipe to explore →
            </span>

            {/* Scroll Progress Track (Desktop) */}
            <div className="hidden md:flex flex-col items-end gap-2 pb-1">
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted dark:text-[#A8A29A]">
                Scroll to explore ({String(SERVICES.length).padStart(2, '0')} Services)
              </span>
              <div className="w-44 h-1 rounded-full bg-beige dark:bg-[#242320] overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="w-full h-full bg-coral origin-left scale-x-0"
                />
              </div>
            </div>
          </div>

          {/* Horizontal Carousel Viewport */}
          <div
            ref={viewportRef}
            className="overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <div
              ref={trackRef}
              className="flex gap-6 lg:gap-7 w-max will-change-transform"
            >
              {SERVICES.map((service) => {
                const Icon = ICON_MAP[service.icon] || Video;
                return (
                  <article
                    key={service.id}
                    className="service-card snap-start w-[84vw] max-w-[335px] sm:w-[420px] sm:max-w-none lg:w-[460px] shrink-0 group bg-white/80 dark:bg-[#171615] backdrop-blur-sm rounded-card p-5 sm:p-7 border border-charcoal/5 dark:border-white/10 shadow-[0_8px_30px_rgba(24,24,24,0.03)] dark:shadow-[0_12px_32px_rgba(0,0,0,0.35)] hover:-translate-y-2 hover:border-ochre/40 dark:hover:border-ochre/50 hover:shadow-[0_18px_40px_rgba(24,24,24,0.08)] transition-all duration-300 ease-out flex flex-row items-stretch justify-between gap-3 sm:gap-4 min-h-[224px] sm:min-h-[256px]"
                  >
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="mb-5">
                          <div className="w-11 h-11 rounded-xl bg-beige/80 dark:bg-[#23211E] text-charcoal dark:text-cream flex items-center justify-center group-hover:bg-coral/10 group-hover:text-coral transition-colors duration-300">
                            <Icon className="w-5 h-5" strokeWidth={1.8} />
                          </div>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold text-charcoal dark:text-cream mb-2">
                          {service.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-muted dark:text-[#A8A29A] leading-relaxed mb-5">
                          {service.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setActiveService(service)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-coral hover:text-coral-hover transition-colors text-left"
                      >
                        Learn More
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1.5" />
                      </button>
                    </div>

                    {service.image && (
                      <div className="w-28 sm:w-36 lg:w-40 shrink-0 flex items-center justify-center">
                        <img
                          src={service.image}
                          alt={service.title}
                          loading="lazy"
                          className="w-full h-full max-h-[210px] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onSelectService={onSelectService}
      />
    </>
  );
}
