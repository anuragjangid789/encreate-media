import { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function PortfolioLightbox({ items, activeIndex, onClose, onNavigate }) {
  const item = activeIndex !== null ? items[activeIndex] : null;
  const videoRef = useRef(null);

  useEffect(() => {
    if (!item || item.type !== 'video' || !videoRef.current) return;
    const video = videoRef.current;
    video.play().catch(() => {
      // Mobile browsers may block unmuted autoplay; fall back to muted playback
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [item]);

  useEffect(() => {
    if (!item) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((activeIndex - 1 + items.length) % items.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, activeIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />

      {/* Visible Close (X) Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="fixed top-5 right-5 z-30 w-11 h-11 rounded-full bg-charcoal/90 hover:bg-coral border border-white/25 text-white flex items-center justify-center shadow-xl transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" />
      </button>

      {items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() =>
              onNavigate((activeIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous video"
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-charcoal/85 hover:bg-coral border border-white/20 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % items.length)}
            aria-label="Next video"
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-charcoal/85 hover:bg-coral border border-white/20 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="relative z-20 w-full max-w-5xl flex items-center justify-center max-h-[86vh]">
        {item.type === 'video' ? (
          <video
            ref={videoRef}
            key={item.src}
            src={`${item.src}#t=0.001`}
            controls
            autoPlay
            playsInline
            className="max-h-[84vh] max-w-full rounded-2xl shadow-2xl bg-black"
          />
        ) : (
          <img
            src={item.src}
            alt={item.title}
            className="max-h-[84vh] max-w-full rounded-2xl object-contain shadow-2xl"
          />
        )}
      </div>
    </div>
  );
}
