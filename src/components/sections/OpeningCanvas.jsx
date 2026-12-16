import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const desktopFrameModules = import.meta.glob(
  '../../assets/opening_animatioframes_desktop/*.jpg',
  { eager: true, import: 'default' }
);

const mobileFrameModules = import.meta.glob(
  '../../assets/opening_animation_mobile_frames/*.jpg',
  { eager: true, import: 'default' }
);

function sortFrameUrls(modules) {
  return Object.entries(modules)
    .sort(([a], [b]) =>
      a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' })
    )
    .map(([, src]) => src);
}

const DESKTOP_FRAMES = sortFrameUrls(desktopFrameModules);
const MOBILE_FRAMES = sortFrameUrls(mobileFrameModules);

export default function OpeningCanvas() {
  const sectionRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const hintRef = useRef(null);
  const imagesRef = useRef([]);
  const currentFrameRef = useRef(0);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  // Track desktop vs mobile breakpoint
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const frameUrls = isMobile ? MOBILE_FRAMES : DESKTOP_FRAMES;

  // Draw helper with cover scaling & HiDPI support
  const drawFrame = (index) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = (cw - drawW) / 2;
    const dy = (ch - drawH) / 2;

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, drawW, drawH);
  };

  // Resize canvas backing store to viewport & redraw active frame
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = stickyRef.current;
      if (!canvas || !container) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      drawFrame(currentFrameRef.current);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [isMobile]);

  // Preload all frames for the active viewport & render frame 0 immediately
  useEffect(() => {
    let cancelled = false;
    imagesRef.current = new Array(frameUrls.length);

    frameUrls.forEach((src, idx) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      img.onload = () => {
        if (cancelled) return;
        if (idx === currentFrameRef.current) {
          drawFrame(idx);
        }
      };
      imagesRef.current[idx] = img;
    });

    return () => {
      cancelled = true;
    };
  }, [frameUrls]);

  // GSAP ScrollTrigger scrub across all 117 frames
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const totalFrames = frameUrls.length;
        if (totalFrames === 0) return undefined;

        const playhead = { frame: 0 };
        let lastDrawn = -1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        });

        tl.to(playhead, {
          frame: totalFrames - 1,
          ease: 'none',
          onUpdate: () => {
            const idx = Math.min(
              totalFrames - 1,
              Math.max(0, Math.round(playhead.frame))
            );
            if (idx !== lastDrawn) {
              lastDrawn = idx;
              currentFrameRef.current = idx;
              drawFrame(idx);
            }
          },
        });

        if (hintRef.current) {
          gsap.to(hintRef.current, {
            opacity: 0,
            y: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: '+=220',
              scrub: true,
            },
          });
        }

        return undefined;
      });
    },
    { scope: sectionRef, dependencies: [isMobile] }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Encreate Media Opening Showcase"
      className="relative w-full shrink-0 h-[calc(100dvh+1600px)] md:h-[calc(100dvh+2400px)] motion-reduce:h-[100dvh] bg-cinema"
    >
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-[100dvh] overflow-hidden"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />

        {/* Subtle Scroll Hint */}
        <div
          ref={hintRef}
          className="pointer-events-none absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap w-max rounded-full bg-cinema/75 backdrop-blur-md border border-white/20 px-4 sm:px-5 py-2 sm:py-2.5 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] text-white shadow-xl"
        >
          <span>Scroll to Explore</span>
          <ChevronDown className="w-3.5 h-3.5 text-coral shrink-0 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
