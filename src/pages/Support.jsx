import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Container, Button, Input, Callout } from '../components';
import { useBackendStatus } from '../context/BackendStatusContext';
import { supportSchema } from '../schemas/formSchemas';
import { useToast } from '../context/ToastContext';
import { useGsapPageAnimation } from '../hooks/useGsapPageAnimation';
import useDocumentTitle from '../hooks/useDocumentTitle';

function Support() {
  useDocumentTitle('Support');
  const containerRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const { isPaused, restoreUrl } = useBackendStatus();
  const toast = useToast();

  const { handleCardMouseMove, handleCardMouseLeave } = useGsapPageAnimation({
    containerRef,
    heroSelector: '.gsap-hero',
    cardsSelector: '.gsap-card',
    sectionsSelector: '.gsap-section',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(supportSchema),
    mode: 'onTouched',
  });

  const faqs = [
    {
      q: 'How do I create and publish a new post?',
      a: 'After logging into your CMS account, click on "Add Post" in the top navigation bar. Enter your title, cover image, and content using our rich text editor, then click "Publish Post".',
    },
    {
      q: 'Can I customize the post URL slug?',
      a: 'Yes. The slug is generated automatically in real time as you type the title, but you can also manually edit the slug input to assign custom SEO-friendly keywords.',
    },
    {
      q: 'What media formats are supported for cover images?',
      a: 'The Appwrite Storage engine supports PNG, JPG, JPEG, and GIF images up to 10MB per upload with automatic preview optimization.',
    },
    {
      q: 'How does theme persistence and dark mode work?',
      a: 'Your theme selection is saved locally in your browser and automatically respects your operating system preference whenever you visit without flash of unstyled content.',
    },
  ];

  const lastSubmittedRef = useRef(0);

  const onSubmit = () => {
    const now = Date.now();
    if (now - lastSubmittedRef.current < 3000) {
      toast.warning('Please wait a few seconds before sending another inquiry.', 'Cooldown Active');
      return;
    }
    lastSubmittedRef.current = now;
    setSubmitted(true);
    toast.success("Thank you for reaching out. We've received your message and will respond shortly.", 'Message Sent');
  };

  const handleReset = () => {
    reset();
    setSubmitted(false);
  };

  return (
    <div ref={containerRef} className="w-full flex-1 pt-16 pb-20 sm:pt-20 sm:pb-24">
      <Container className="max-w-6xl">
        <div className="gsap-hero text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1d1d1f] dark:text-white tracking-[-0.025em] leading-[1.08] mb-5">
            How can we assist you today?
          </h1>

          <p className="text-[#6e6e73] dark:text-[#a1a1a6] text-[19px] sm:text-[21px] leading-[1.42] font-normal tracking-[-0.015em]">
            Find immediate answers in our knowledge base, review platform status, or send a message directly to our engineering team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="gsap-card p-8 rounded-[18px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] transition-shadow hover:shadow-md cursor-default"
          >
            <div className="w-11 h-11 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center justify-center mb-5">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2 tracking-[-0.015em]">
              Documentation
            </h3>
            <p className="text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.47] font-normal tracking-[-0.015em]">
              Browse detailed guides on client-side state hydration, Appwrite setup, and REST endpoints.
            </p>
          </div>

          <div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="gsap-card p-8 rounded-[18px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] transition-shadow hover:shadow-md cursor-default"
          >
            <div className="w-11 h-11 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center justify-center mb-5">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2 tracking-[-0.015em] flex items-center justify-between">
              <span>System health</span>
              {isPaused && (
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  Paused
                </span>
              )}
            </h3>
            {isPaused ? (
              <p className="text-[16px] text-amber-700 dark:text-amber-400 leading-[1.47] font-normal tracking-[-0.015em]">
                Appwrite Cloud project is paused due to inactivity.&nbsp;
                <a
                  href={restoreUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline hover:opacity-80"
                >
                  Restore in Console ↗
                </a>
              </p>
            ) : (
              <p className="text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.47] font-normal tracking-[-0.015em]">
                All cloud services, storage, and databases operational.
              </p>
            )}
          </div>

          <div
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="gsap-card p-8 rounded-[18px] bg-white dark:bg-[#161618] border border-black/[0.08] dark:border-white/[0.12] transition-shadow hover:shadow-md cursor-default"
          >
            <div className="w-11 h-11 rounded-full bg-[#f5f5f7] dark:bg-[#222225] text-[#1d1d1f] dark:text-[#f5f5f7] flex items-center justify-center mb-5">
              <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-[#1d1d1f] dark:text-white mb-2 tracking-[-0.015em]">
              Direct support
            </h3>
            <p className="text-[17px] text-[#6e6e73] dark:text-[#a1a1a6] leading-[1.47] font-normal tracking-[-0.015em]">
              Open a technical ticket with our platform team.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="gsap-section lg:col-span-7 space-y-4">
            <h2 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white mb-6 tracking-[-0.02em]">
              Frequently Asked Questions
            </h2>
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="gsap-card bg-white dark:bg-[#161618] rounded-[18px] border border-black/[0.08] dark:border-white/[0.12] p-6 text-left transition-colors"
              >
                <h3 className="text-lg font-semibold text-[#1d1d1f] dark:text-white mb-2 tracking-[-0.015em]">
                  {faq.q}
                </h3>
                <p className="text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] leading-relaxed font-normal">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="gsap-section lg:col-span-5 bg-white dark:bg-[#161618] p-8 rounded-[22px] border border-black/[0.08] dark:border-white/[0.12] shadow-sm">
            <h2 className="text-2xl font-semibold text-[#1d1d1f] dark:text-white mb-2 tracking-[-0.02em]">
              Send Us a Message
            </h2>
            <p className="text-[15px] text-[#6e6e73] dark:text-[#a1a1a6] mb-6 font-normal tracking-[-0.015em]">
              Our engineering team responds within 24 hours.
            </p>

            {submitted ? (
              <Callout
                variant="success"
                title="Message Sent"
                message="Thank you for reaching out. We have received your inquiry and our team will reply shortly."
                action={{
                  label: "Send Another Message",
                  onClick: handleReset,
                }}
              />
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 text-left">
                <Input
                  label="Your Name"
                  placeholder="Alex Morgan"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="you@domain.com"
                  error={errors.email?.message}
                  {...register('email')}
                />
                <Input
                  label="Subject"
                  placeholder="How can we assist you?"
                  error={errors.subject?.message}
                  {...register('subject')}
                />
                <div className="text-left">
                  <label className="inline-block mb-1.5 text-xs sm:text-[13px] font-medium text-[#1d1d1f] dark:text-[#f5f5f7]">
                    Inquiry Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Describe your question or issue in detail..."
                    className={`w-full px-4 py-3 rounded-xl bg-white dark:bg-[#161618] text-[#1d1d1f] dark:text-[#f5f5f7] placeholder:text-[#86868b] dark:placeholder:text-[#6e6e73] outline-none transition-all duration-150 text-[15px] tracking-[-0.012em] ${
                      errors.message
                        ? 'border border-[#ff3b30] dark:border-[#ff453a] focus:border-[#ff3b30] focus:ring-4 focus:ring-[#ff3b30]/15'
                        : 'border border-black/[0.12] dark:border-white/[0.15] hover:border-black/[0.2] dark:hover:border-white/[0.25] focus:border-[#0066cc] dark:focus:border-[#2997ff] focus:ring-4 focus:ring-[#0066cc]/15 shadow-[0_1px_2px_rgba(0,0,0,0.03)]'
                    }`}
                    {...register('message')}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#ff3b30] dark:text-[#ff453a] flex items-center gap-1 font-normal tracking-[-0.01em]">
                      <span>{errors.message.message}</span>
                    </p>
                  )}
                </div>
                <div className="pt-2">
                  <Button
                    type="submit"
                    className="w-full py-3.5 rounded-full font-semibold text-[14px]"
                  >
                    Send Inquiry
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </div>
  );
}

export default Support;
