import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Play, ArrowRight } from 'lucide-react';
import { PORTFOLIO_SETS, PORTFOLIO_TABS } from '../../data/portfolioMedia';
import { CONTACT_CONTENT } from '../../data/content';
import SectionHeader from '../common/SectionHeader';
import CustomCursor from '../common/CustomCursor';
import PortfolioLightbox from '../common/PortfolioLightbox';

gsap.registerPlugin(ScrollTrigger);

export default function Portfolio() {
  const sectionRef = useRef(null);
  const cursorRef = useRef(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [orientations, setOrientations] = useState({});

  const visibleItems = PORTFOLIO_SETS[activeTab] || PORTFOLIO_SETS.all;

  useEffect(() => {
    const id = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(id);
  }, [activeTab, orientations]);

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
        gsap.from('.portfolio-card', {
          y: 30,
          scale: 0.97,
          opacity: 0,
          duration: 0.65,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.portfolio-collage',
            start: 'top 84%',
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleVideoHover = (e, play) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const video = e.currentTarget.querySelector('video');
    if (!video) return;
    if (play) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const handleLoadedMetadata = (id, e) => {
    const { videoWidth, videoHeight } = e.currentTarget;
    if (!videoWidth || !videoHeight) return;
    const nextOrientation = videoWidth >= videoHeight ? 'landscape' : 'portrait';
    setOrientations((prev) =>
      prev[id] === nextOrientation ? prev : { ...prev, [id]: nextOrientation }
    );
  };

  const handleImageLoad = (id, e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (!naturalWidth || !naturalHeight) return;
    const nextOrientation = naturalWidth >= naturalHeight ? 'landscape' : 'portrait';
    setOrientations((prev) =>
      prev[id] === nextOrientation ? prev : { ...prev, [id]: nextOrientation }
    );
  };

  return (
    <section id="portfolio" ref={sectionRef} className="py-12 md:py-24">
      <CustomCursor ref={cursorRef} visible={cursorVisible} />

      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
        <SectionHeader
          eyebrow="OUR WORK — PORTFOLIO"
          title="Ideas We've Brought to Life."
          className="mb-7 sm:mb-8"
        />

        {/* Set Switcher Tabs (horizontally scrollable on mobile) */}
        <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap sm:justify-center gap-2 sm:gap-2.5 mb-8 sm:mb-12 pb-2 sm:pb-0 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {PORTFOLIO_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-xs font-semibold transition-all duration-200 inline-flex items-center ${
                  isActive
                    ? 'bg-charcoal dark:bg-cream text-cream dark:text-charcoal shadow-sm'
                    : 'bg-beige/75 dark:bg-[#191816] text-charcoal/80 dark:text-cream/75 hover:bg-beige dark:hover:bg-[#24221F]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Video Bento Collage OR Natural Masonry for Image/Mixed Tabs */}
        <div
          key={activeTab}
          className={`portfolio-collage max-w-[960px] mx-auto ${
            activeTab === 'logo-design' || activeTab === 'product-shoot'
              ? 'columns-2 sm:columns-3 lg:columns-4 gap-2.5 sm:gap-3.5 space-y-2.5 sm:space-y-3.5'
              : 'grid grid-cols-2 lg:grid-cols-4 auto-rows-[120px] sm:auto-rows-[175px] grid-flow-dense gap-2.5 sm:gap-3.5'
          }`}
        >
          {visibleItems.map((item, idx) => {
            const isMasonry =
              activeTab === 'logo-design' || activeTab === 'product-shoot';
            const isLandscape =
              orientations[item.id] === 'landscape' ||
              (!orientations[item.id] && item.category === 'Ad Film');

            const cardLayoutClass = isMasonry
              ? 'break-inside-avoid w-full'
              : item.spanLarge
              ? 'col-span-2 row-span-2 w-full h-full'
              : `${
                  isLandscape
                    ? 'col-span-2 row-span-1'
                    : 'col-span-1 row-span-2'
                } w-full h-full`;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                onMouseEnter={(e) => {
                  setCursorVisible(true);
                  handleVideoHover(e, true);
                }}
                onMouseLeave={(e) => {
                  setCursorVisible(false);
                  handleVideoHover(e, false);
                }}
                className={`portfolio-card ${cardLayoutClass} text-left group relative overflow-hidden rounded-2xl bg-cinema shadow-[0_10px_28px_rgba(18,18,18,0.12)] md:cursor-none block`}
              >
                {item.type === 'video' ? (
                  <video
                    src={`${item.src}#t=0.001`}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(e) => handleLoadedMetadata(item.id, e)}
                    className={`w-full ${
                      isMasonry ? 'h-auto' : 'h-full'
                    } object-cover block transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                  />
                ) : (
                  <img
                    src={item.src}
                    alt={item.title}
                    loading="lazy"
                    onLoad={(e) => handleImageLoad(item.id, e)}
                    className="w-full h-auto block object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}

                {item.type === 'video' && (
                  <>
                    {/* Subtle Hover & Bottom Gradient Overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinema/90 via-cinema/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                    />

                    {/* Top Play Badge */}
                    <div className="absolute top-2.5 right-2.5 pointer-events-none">
                      <span className="w-7 h-7 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white flex items-center justify-center group-hover:bg-coral group-hover:border-coral transition-colors duration-300">
                        <Play className="w-3 h-3 fill-current ml-0.5" />
                      </span>
                    </div>

                    {/* Bottom Info */}
                    <div className="absolute inset-x-0 bottom-0 p-3.5 pointer-events-none">
                      <h3 className="font-display text-xs sm:text-sm font-extrabold uppercase text-white leading-tight tracking-[-0.01em]">
                        {item.title}
                      </h3>
                    </div>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* Always-Visible Editorial Copy Below Collage */}
        <div className="max-w-3xl mx-auto mt-12 sm:mt-14 text-center px-2">
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal dark:text-cream tracking-[-0.02em]">
            Our Work Speaks for Itself
          </h3>

          <p className="mt-4 text-sm sm:text-base text-muted dark:text-[#A8A29A] leading-relaxed">
            Explore a selection of our creative social media campaigns, brand promotions, and engaging video content.
          </p>
          <p className="mt-2.5 text-sm sm:text-base text-muted dark:text-[#A8A29A] leading-relaxed">
            These are just a few examples of how we help brands build their presence, connect with audiences, and create meaningful digital experiences.
          </p>

          <div className="mt-6 pt-6 border-t border-charcoal/10 dark:border-white/10">
            <p className="font-display text-base sm:text-lg font-bold text-charcoal dark:text-cream">
              Want to explore more of our work?
            </p>
            <p className="mt-1.5 text-sm text-muted dark:text-[#A8A29A] leading-relaxed">
              Get in touch with us to discover more campaigns and discuss how we can bring your brand&apos;s vision to life.
            </p>
            <a
              href={`https://wa.me/${CONTACT_CONTENT.whatsappNumber}?text=${encodeURIComponent(
                "Hi Encreate Media, I'd like to explore more of your work and discuss a project for my brand."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-coral hover:bg-coral-hover text-white text-xs sm:text-sm font-semibold px-6 py-3 transition-colors duration-200 shadow-md shadow-coral/20"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <PortfolioLightbox
        items={visibleItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIdx) => setLightboxIndex(nextIdx)}
      />
    </section>
  );
}
