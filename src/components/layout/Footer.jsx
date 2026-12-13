import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { FOOTER_CONTENT, NAV_LINKS, SERVICES, CONTACT_CONTENT } from '../../data/content';
import logo from '../../assets/logo.png';
import logoDark from '../../assets/logo 2.png';

gsap.registerPlugin(ScrollTrigger);

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/encreatemedia?fqnt=MTd1N29nbm1vam80dA==',
    external: true,
    svg: (
      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const footerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.footer-reveal', {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            once: true,
          },
        });
      });
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="pt-8 sm:pt-10 pb-10 sm:pb-12 border-t border-charcoal/10 dark:border-white/10">
      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
        {/* Top Multi-Column Row */}
        <div className="footer-reveal grid grid-cols-2 md:grid-cols-12 gap-8 md:gap-10 pb-8 sm:pb-10 border-b border-charcoal/10 dark:border-white/10">
          <div className="col-span-2 md:col-span-5">
            <a href="#home" aria-label="Encreate Media Home" className="inline-block">
              <img
                src={logo}
                alt="Encreate Media"
                className="h-[51px] sm:h-[59px] md:h-[75px] w-auto object-contain scale-110 origin-left block dark:hidden"
              />
              <img
                src={logoDark}
                alt="Encreate Media"
                className="h-[51px] sm:h-[59px] md:h-[75px] w-auto object-contain scale-110 origin-left hidden dark:block"
              />
            </a>

            <p className="mt-4 text-xs sm:text-sm text-muted dark:text-[#A8A29A] leading-relaxed max-w-sm">
              {FOOTER_CONTENT.intro}
            </p>
            <p className="mt-3 font-display text-sm font-bold text-charcoal dark:text-cream">
              {FOOTER_CONTENT.tagline}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-muted dark:text-[#A8A29A]">
              <a
                href={`tel:${CONTACT_CONTENT.phone.replace(/[^+\d]/g, '')}`}
                className="hover:text-coral transition-colors"
              >
                {CONTACT_CONTENT.phone}
              </a>
              <a
                href={`mailto:${CONTACT_CONTENT.email}`}
                className="hover:text-coral transition-colors"
              >
                {CONTACT_CONTENT.email}
              </a>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-charcoal dark:text-cream mb-3.5">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-muted dark:text-[#A8A29A] hover:text-coral dark:hover:text-coral transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 md:col-span-4">
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-charcoal dark:text-cream mb-3.5">
              Core Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-xs text-muted dark:text-[#A8A29A] hover:text-coral dark:hover:text-coral transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="footer-reveal pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs text-muted dark:text-[#A8A29A]">
            <span>{FOOTER_CONTENT.copyright}</span>
            <a href="#contact" className="hover:text-charcoal dark:hover:text-cream transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="hover:text-charcoal dark:hover:text-cream transition-colors">
              Terms &amp; Conditions
            </a>
          </div>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="w-8 h-8 rounded-full bg-charcoal dark:bg-[#1E1D1B] text-cream flex items-center justify-center hover:bg-coral dark:hover:bg-coral transition-colors duration-200"
              >
                {item.svg}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
