import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Check,
  Loader2,
  ChevronDown,
} from 'lucide-react';
import { CONTACT_CONTENT } from '../../data/content';

gsap.registerPlugin(ScrollTrigger);

const contactSchema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  budget: z.string().optional(),
  projectDetails: z.string().min(2, 'Tell us briefly about your project'),
});

export default function Contact({ selectedService = '' }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const [submitState, setSubmitState] = useState('idle'); // 'idle' | 'loading' | 'success'

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      company: '',
      service: selectedService || '',
      budget: '',
      projectDetails: '',
    },
  });

  useEffect(() => {
    if (selectedService) {
      setValue('service', selectedService);
    }
  }, [selectedService, setValue]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 82%',
            once: true,
          },
        });

        tl.from(cardRef.current, {
          y: 60,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }).from(
          '.contact-field',
          {
            y: 16,
            opacity: 0,
            duration: 0.45,
            stagger: 0.05,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      });
    },
    { scope: sectionRef }
  );

  const onSubmit = async (data) => {
    setSubmitState('loading');

    const lines = [
      '*New Project Enquiry — Encreate Media*',
      `*Full Name:* ${data.fullName}`,
      `*Email:* ${data.email}`,
      data.phone ? `*Phone:* ${data.phone}` : null,
      data.company ? `*Company / Brand:* ${data.company}` : null,
      `*Service Interested In:* ${data.service}`,
      data.budget ? `*Estimated Budget:* ${data.budget}` : null,
      `*Project Details:* ${data.projectDetails}`,
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${CONTACT_CONTENT.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    await new Promise((resolve) => setTimeout(resolve, 400));
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    setSubmitState('success');
    reset();
    setTimeout(() => {
      setSubmitState('idle');
    }, 3500);
  };

  const inputBase =
    'w-full rounded-xl bg-cream/90 dark:bg-[#121110] border border-charcoal/10 dark:border-white/10 px-4 py-3 text-sm text-charcoal dark:text-cream placeholder:text-muted/70 dark:placeholder:text-[#A8A29A]/60 focus:outline-none focus:border-ochre focus:ring-2 focus:ring-ochre/20 transition-all';

  return (
    <section id="contact" ref={sectionRef} className="py-12 md:py-24">
      <div className="max-w-container mx-auto px-4 sm:px-6 md:px-12">
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-[22px] sm:rounded-[28px] bg-beige dark:bg-[#191816] border border-transparent dark:border-white/10 p-5 sm:p-10 md:p-14 shadow-[0_16px_50px_rgba(24,24,24,0.05)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
        >
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Left Column: Headline & Contact Info */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-charcoal dark:text-cream leading-[1.12] tracking-[-0.02em] whitespace-pre-line">
                  {CONTACT_CONTENT.heading}
                </h2>
                <p className="mt-4 text-sm text-muted dark:text-[#A8A29A] leading-relaxed max-w-sm">
                  {CONTACT_CONTENT.subtitle}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-charcoal/10 dark:border-white/10">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-charcoal dark:text-cream mb-4">
                  {CONTACT_CONTENT.infoLabel}
                </h3>

                <div className="flex flex-col gap-3 text-sm text-charcoal/85 dark:text-cream/85">
                  <a
                    href={`tel:${CONTACT_CONTENT.phone.replace(/[^+\d]/g, '')}`}
                    className="inline-flex items-center gap-3 hover:text-coral transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-cream/80 dark:bg-[#23211E] flex items-center justify-center text-charcoal dark:text-cream">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    {CONTACT_CONTENT.phone}
                  </a>

                  <a
                    href={`mailto:${CONTACT_CONTENT.email}`}
                    className="inline-flex items-center gap-3 hover:text-coral transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-cream/80 dark:bg-[#23211E] flex items-center justify-center text-charcoal dark:text-cream">
                      <Mail className="w-3.5 h-3.5" />
                    </span>
                    {CONTACT_CONTENT.email}
                  </a>

                  <span className="inline-flex items-center gap-3 text-charcoal/80 dark:text-cream/80">
                    <span className="w-8 h-8 rounded-full bg-cream/80 dark:bg-[#23211E] flex items-center justify-center text-charcoal dark:text-cream">
                      <MapPin className="w-3.5 h-3.5" />
                    </span>
                    {CONTACT_CONTENT.location}
                  </span>

                  <a
                    href={`https://wa.me/${CONTACT_CONTENT.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-charcoal dark:bg-cream hover:bg-coral dark:hover:bg-coral text-cream dark:text-charcoal dark:hover:text-white text-xs font-semibold px-5 py-3 w-full sm:w-fit transition-colors duration-200"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Lead Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="contact-field">
                <input
                  type="text"
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  {...register('fullName')}
                  className={inputBase}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-coral">{errors.fullName.message}</p>
                )}
              </div>

              <div className="contact-field">
                <input
                  type="email"
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  {...register('email')}
                  className={inputBase}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-coral">{errors.email.message}</p>
                )}
              </div>

              <div className="contact-field">
                <input
                  type="tel"
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  {...register('phone')}
                  className={inputBase}
                />
              </div>

              <div className="contact-field">
                <input
                  type="text"
                  placeholder="Company / Brand Name"
                  aria-label="Company or Brand Name"
                  {...register('company')}
                  className={inputBase}
                />
              </div>

              <div className="contact-field">
                <div className="relative">
                  <select
                    aria-label="Service Interested In"
                    {...register('service')}
                    className={`${inputBase} appearance-none pr-10 cursor-pointer`}
                  >
                    <option value="">Service Interested In *</option>
                    {CONTACT_CONTENT.servicesOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none w-4 h-4 text-muted dark:text-[#A8A29A] absolute right-4 top-1/2 -translate-y-1/2"
                  />
                </div>
                {errors.service && (
                  <p className="mt-1 text-xs text-coral">{errors.service.message}</p>
                )}
              </div>

              <div className="contact-field">
                <input
                  type="text"
                  placeholder="Estimated Project Budget (Optional)"
                  aria-label="Estimated Project Budget"
                  {...register('budget')}
                  className={inputBase}
                />
              </div>

              <div className="contact-field sm:col-span-2">
                <textarea
                  rows={4}
                  placeholder="Project Details / Message *"
                  aria-label="Project Details"
                  {...register('projectDetails')}
                  className={`${inputBase} resize-none`}
                />
                {errors.projectDetails && (
                  <p className="mt-1 text-xs text-coral">
                    {errors.projectDetails.message}
                  </p>
                )}
              </div>

              <div className="contact-field sm:col-span-2 pt-1">
                <button
                  type="submit"
                  disabled={submitState === 'loading'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-coral hover:bg-coral-hover disabled:opacity-70 text-white text-xs sm:text-sm font-semibold px-7 py-3.5 transition-all duration-200 shadow-lg shadow-coral/25 w-full sm:w-auto sm:min-w-[176px]"
                >
                  {submitState === 'loading' && (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  )}
                  {submitState === 'success' && (
                    <>
                      <Check className="w-4 h-4" />
                      Enquiry Received!
                    </>
                  )}
                  {submitState === 'idle' && 'Start a Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
