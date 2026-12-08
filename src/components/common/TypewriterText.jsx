import { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered typewriter effect with optional looping phrases.
 * Respects `prefers-reduced-motion: reduce`.
 */
export default function TypewriterText({
  text = '',
  phrases = null,
  speed = 0.045,
  pauseMs = 2000,
  className = '',
  cursorClassName = 'text-coral',
  triggerOnScroll = true,
}) {
  const containerRef = useRef(null);
  const [displayed, setDisplayed] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return phrases ? phrases[0] : text;
    }
    return '';
  });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: reduce)', () => {
        setDisplayed(phrases ? phrases[0] : text);
      });

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (phrases && phrases.length > 0) {
          let phraseIdx = 0;
          let charIdx = 0;
          let deleting = false;
          let timerId;

          const tick = () => {
            const current = phrases[phraseIdx];
            if (!deleting) {
              charIdx += 1;
              setDisplayed(current.slice(0, charIdx));
              if (charIdx === current.length) {
                deleting = true;
                timerId = setTimeout(tick, pauseMs);
                return;
              }
              timerId = setTimeout(tick, speed * 1000);
            } else {
              charIdx -= 1;
              setDisplayed(current.slice(0, charIdx));
              if (charIdx === 0) {
                deleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                timerId = setTimeout(tick, 350);
                return;
              }
              timerId = setTimeout(tick, (speed * 1000) / 1.8);
            }
          };

          if (triggerOnScroll) {
            ScrollTrigger.create({
              trigger: containerRef.current,
              start: 'top 90%',
              once: true,
              onEnter: () => {
                timerId = setTimeout(tick, 250);
              },
            });
          } else {
            timerId = setTimeout(tick, 450);
          }

          return () => clearTimeout(timerId);
        }

        // Single-string ScrollTrigger typing
        const state = { chars: 0 };
        const tweenConfig = {
          chars: text.length,
          duration: Math.max(0.6, text.length * speed),
          ease: 'none',
          onUpdate: () => {
            setDisplayed(text.slice(0, Math.round(state.chars)));
          },
        };

        if (triggerOnScroll) {
          tweenConfig.scrollTrigger = {
            trigger: containerRef.current,
            start: 'top 88%',
            once: true,
          };
        }

        gsap.to(state, tweenConfig);
        return undefined;
      });
    },
    { scope: containerRef }
  );

  return (
    <span ref={containerRef} className={className}>
      {displayed}
      <span
        aria-hidden="true"
        className={`inline-block w-[2px] h-[0.95em] align-middle ml-1 bg-current animate-pulse ${cursorClassName}`}
      />
    </span>
  );
}
