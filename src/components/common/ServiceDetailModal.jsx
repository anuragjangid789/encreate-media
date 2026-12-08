import { useEffect } from 'react';
import { X, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export default function ServiceDetailModal({ service, onClose, onSelectService }) {
  useEffect(() => {
    if (!service) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-cinema/70 backdrop-blur-sm"
      />

      {/* Modal Surface */}
      <div className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[28px] bg-cream dark:bg-[#161514] border border-charcoal/10 dark:border-white/10 shadow-2xl p-6 sm:p-10">
        {/* Top Bar */}
        <div className="flex items-start justify-between gap-4 pb-6 border-b border-charcoal/10 dark:border-white/10">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-coral mb-2">
              Service {service.number}
            </span>
            <h2
              id="service-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-charcoal dark:text-cream tracking-[-0.02em]"
            >
              {service.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-muted dark:text-[#A8A29A] leading-relaxed">
              {service.description}
            </p>
          </div>

          <button
            type="button"
            aria-label="Close service details"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-charcoal/15 dark:border-white/15 flex items-center justify-center text-charcoal dark:text-cream hover:bg-sand dark:hover:bg-white/10 transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Direction Note */}
        <div className="mt-6 rounded-2xl bg-sand/75 dark:bg-[#1F1E1C] border border-charcoal/5 dark:border-white/10 p-4 flex items-start gap-3">
          <Sparkles className="w-4 h-4 text-ochre shrink-0 mt-0.5" />
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-charcoal dark:text-cream mb-0.5">
              Creative & Visual Direction
            </span>
            <p className="text-xs sm:text-sm text-muted dark:text-[#A8A29A]">{service.visualDirection}</p>
          </div>
        </div>

        {/* Approach & Working Process */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-display text-base font-bold text-charcoal dark:text-cream mb-3">
              Our Creative Approach
            </h3>
            <ul className="space-y-2.5">
              {service.approach.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-muted dark:text-[#A8A29A]"
                >
                  <CheckCircle2 className="w-4 h-4 text-coral shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-bold text-charcoal dark:text-cream mb-3">
              Our Working Process
            </h3>
            <ol className="space-y-2.5">
              {service.process.map((step, idx) => (
                <li
                  key={step}
                  className="flex items-start gap-3 text-sm text-charcoal/85 dark:text-cream/85"
                >
                  <span className="font-display text-xs font-extrabold text-ochre mt-0.5 w-5">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Deliverables */}
        <div className="mt-8 pt-6 border-t border-charcoal/10 dark:border-white/10">
          <h3 className="font-display text-base font-bold text-charcoal dark:text-cream mb-3">
            What We Deliver
          </h3>
          <div className="flex flex-wrap gap-2">
            {service.deliverables.map((item) => (
              <span
                key={item}
                className="rounded-full bg-beige dark:bg-[#23211E] px-3.5 py-1.5 text-xs font-medium text-charcoal dark:text-cream/90"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="mt-8 pt-6 border-t border-charcoal/10 dark:border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted dark:text-[#A8A29A]">
            Ready to start with {service.title}?
          </p>
          <a
            href="#contact"
            onClick={() => {
              onSelectService?.(service.title);
              onClose();
            }}
            className="inline-flex items-center gap-2 rounded-full bg-coral hover:bg-coral-hover text-white text-xs sm:text-sm font-semibold px-6 py-3 transition-colors"
          >
            Let&apos;s Discuss Your Project
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
