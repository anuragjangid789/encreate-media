import { useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '../../data/content';
import logo from '../../assets/logo.png';
import logoDark from '../../assets/logo 2.png';
import MagneticButton from '../common/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef(null);
  const drawerRef = useRef(null);
  const themeBtnRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : false
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.nav-stagger', {
          y: -20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      });

      ScrollTrigger.create({
        start: 80,
        onEnter: () => setScrolled(true),
        onLeaveBack: () => setScrolled(false),
      });
    },
    { scope: navRef }
  );

  const toggleTheme = (e) => {
    const currentlyDark = document.documentElement.classList.contains('dark');
    const nextDark = !currentlyDark;

    const applyTheme = () => {
      if (nextDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      localStorage.setItem('encreate-theme', nextDark ? 'dark' : 'light');
      setIsDark(nextDark);
    };

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      applyTheme();
      return;
    }

    const triggerEl = e?.currentTarget || themeBtnRef.current;
    const rect = triggerEl?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 36;
    const y = rect ? rect.top + rect.height / 2 : 36;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const runGsapCircleFallback = () => {
      const overlay = document.createElement('div');
      overlay.style.position = 'fixed';
      overlay.style.inset = '0';
      overlay.style.zIndex = '9999';
      overlay.style.pointerEvents = 'none';
      overlay.style.backgroundColor = nextDark ? '#0E0E0E' : '#FAF6F0';
      overlay.style.clipPath = `circle(0px at ${x}px ${y}px)`;
      document.body.appendChild(overlay);

      gsap.to(overlay, {
        clipPath: `circle(${endRadius}px at ${x}px ${y}px)`,
        duration: 0.95,
        ease: 'power3.inOut',
        onComplete: () => {
          applyTheme();
          gsap.to(overlay, {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.out',
            onComplete: () => overlay.remove(),
          });
        },
      });
    };

    if (typeof document.startViewTransition !== 'function') {
      runGsapCircleFallback();
      return;
    }

    try {
      const transition = document.startViewTransition(() => {
        flushSync(() => {
          applyTheme();
        });
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 1150,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {
          // Theme is already applied inside startViewTransition
        });
    } catch {
      runGsapCircleFallback();
    }
  };

  const toggleMobileMenu = (open) => {
    setMobileOpen(open);
    if (!drawerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (open) {
      document.body.style.overflow = 'hidden';
      if (prefersReducedMotion) {
        gsap.set(drawerRef.current, { autoAlpha: 1, y: 0 });
      } else {
        gsap.fromTo(
          drawerRef.current,
          { autoAlpha: 0, y: '-4%' },
          { autoAlpha: 1, y: '0%', duration: 0.4, ease: 'power3.out' }
        );
        gsap.fromTo(
          '.mobile-nav-item',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            delay: 0.1,
            ease: 'power3.out',
          }
        );
      }
    } else {
      document.body.style.overflow = '';
      if (prefersReducedMotion) {
        gsap.set(drawerRef.current, { autoAlpha: 0 });
      } else {
        gsap.to(drawerRef.current, {
          autoAlpha: 0,
          y: '-3%',
          duration: 0.25,
          ease: 'power2.in',
        });
      }
    }
  };

  return (
    <>
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'backdrop-blur-md bg-[#FAF6F0]/85 dark:bg-[#0E0E0E]/85 border-b border-charcoal/5 dark:border-white/10 shadow-[0_4px_24px_rgba(24,24,24,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.35)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12 h-16 sm:h-20 flex items-center justify-between">
        {/* Company Logo */}
        <a
          href="#home"
          aria-label="Encreate Media Home"
          className="nav-stagger inline-flex items-center shrink-0"
        >
          <img
            src={logo}
            alt="Encreate Media"
            className="h-11 sm:h-[59px] md:h-[75px] w-auto object-contain scale-110 origin-left block dark:hidden"
          />
          <img
            src={logoDark}
            alt="Encreate Media"
            className="h-11 sm:h-[59px] md:h-[75px] w-auto object-contain scale-110 origin-left hidden dark:block"
          />
        </a>

        {/* Center Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-stagger text-[13px] font-medium text-charcoal/80 dark:text-cream/80 hover:text-coral dark:hover:text-coral transition-colors duration-200 relative group"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-coral transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Right CTA + Dark Mode Toggle + Mobile Toggle */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="nav-stagger hidden sm:block">
            <MagneticButton
              as="a"
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-coral hover:bg-coral-hover text-white text-xs font-semibold px-5 py-2.5 transition-colors duration-200 shadow-sm"
            >
              Let&apos;s Talk
            </MagneticButton>
          </div>

          <button
            ref={themeBtnRef}
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="nav-stagger w-10 h-10 rounded-full border border-charcoal/15 dark:border-white/15 bg-sand/70 dark:bg-[#1A1917] text-charcoal dark:text-cream hover:border-coral/50 hover:text-coral dark:hover:text-coral inline-flex items-center justify-center transition-colors duration-200"
          >
            {isDark ? (
              <Sun className="w-4 h-4 transition-transform duration-300 rotate-0" />
            ) : (
              <Moon className="w-4 h-4 transition-transform duration-300 rotate-0" />
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => toggleMobileMenu(!mobileOpen)}
            className="nav-stagger md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-charcoal/15 dark:border-white/15 text-charcoal dark:text-cream hover:bg-sand dark:hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>

      {/* Mobile Full-Screen Drawer (outside header so backdrop-blur never traps fixed positioning) */}
      <div
        ref={drawerRef}
        className="fixed inset-0 z-50 bg-cream dark:bg-[#0E0E0E] flex flex-col justify-between px-4 py-3 pb-8 md:hidden opacity-0 invisible"
      >
        <div className="flex items-center justify-between h-14">
          <img
            src={logo}
            alt="Encreate Media"
            className="h-11 w-auto object-contain block dark:hidden"
          />
          <img
            src={logoDark}
            alt="Encreate Media"
            className="h-11 w-auto object-contain hidden dark:block"
          />
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => toggleMobileMenu(false)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-charcoal/15 dark:border-white/15 text-charcoal dark:text-cream"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-5 my-auto px-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => toggleMobileMenu(false)}
              className="mobile-nav-item font-display text-3xl font-extrabold text-charcoal dark:text-cream hover:text-coral transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="mobile-nav-item px-2">
          <a
            href="#contact"
            onClick={() => toggleMobileMenu(false)}
            className="w-full inline-flex items-center justify-center rounded-full bg-coral hover:bg-coral-hover text-white font-semibold py-4 text-base transition-colors"
          >
            Let&apos;s Talk
          </a>
        </div>
      </div>
    </>
  );
}
