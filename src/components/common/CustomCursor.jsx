import { forwardRef } from 'react';

/**
 * Floating "VIEW" badge controlled externally via GSAP quickTo in Portfolio.
 */
const CustomCursor = forwardRef(function CustomCursor({ visible = false }, ref) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-20 h-20 rounded-full bg-coral text-white font-display text-xs font-bold tracking-[0.14em] uppercase shadow-xl transition-opacity duration-200 ${
        visible ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
      }`}
    >
      VIEW
    </div>
  );
});

export default CustomCursor;
