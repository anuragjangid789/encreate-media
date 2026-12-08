import { useRef, useEffect } from 'react';
import gsap from 'gsap';

/**
 * Interactive button/link with subtle magnetic pull on pointer hover.
 */
export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as = 'button',
  ...props
}) {
  const buttonRef = useRef(null);

  useEffect(() => {
    const el = buttonRef.current;
    if (!el) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReducedMotion || isTouchDevice) return undefined;

    const xTo = gsap.quickTo(el, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(el, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    });

    const handleMouseMove = (e) => {
      const rect = el.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('mousemove', handleMouseMove);
    el.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  const Component = as;
  return (
    <Component ref={buttonRef} className={className} {...props}>
      {children}
    </Component>
  );
}
