import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useGsapPageAnimation({
  containerRef,
  heroSelector = '.gsap-hero',
  cardsSelector = '.gsap-card',
  sectionsSelector = '.gsap-section',
}) {
  const location = useLocation();
  const timelineRef = useRef(null);

  useEffect(() => {
    if (!containerRef?.current) return;

    // Reset scroll to top cleanly on route activation
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    const ctx = gsap.context(() => {
      // ----------------------------------------------------------------------
      // 1. Hero Entrance Orchestration (Plays on every page navigation)
      // ----------------------------------------------------------------------
      const heroElements = containerRef.current.querySelectorAll(heroSelector);
      if (heroElements.length > 0) {
        timelineRef.current = gsap.timeline({ defaults: { ease: 'power3.out' } });

        timelineRef.current.fromTo(
          heroElements,
          { opacity: 0, y: 32, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.12,
            clearProps: 'transform,scale',
          }
        );
      }

      // ----------------------------------------------------------------------
      // 2. Bidirectional Scroll Animations (Top-to-Down AND Down-to-Top)
      // ----------------------------------------------------------------------
      const scrollTargets = containerRef.current.querySelectorAll(
        `${cardsSelector}, ${sectionsSelector}`
      );

      scrollTargets.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          end: 'bottom 15%',
          // On scrolling DOWN into viewport
          onEnter: () => {
            gsap.fromTo(
              el,
              { opacity: 0, y: 36, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.75,
                ease: 'power3.out',
                overwrite: 'auto',
              }
            );
          },
          // On scrolling past DOWN (leaving viewport top)
          onLeave: () => {
            gsap.to(el, {
              opacity: 0.45,
              y: -18,
              duration: 0.5,
              ease: 'power2.inOut',
              overwrite: 'auto',
            });
          },
          // On scrolling BACK UP into viewport (Down-to-Top direction)
          onEnterBack: () => {
            gsap.fromTo(
              el,
              { opacity: 0.45, y: -18, scale: 0.98 },
              {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.7,
                ease: 'power3.out',
                overwrite: 'auto',
              }
            );
          },
          // On scrolling past UP (leaving viewport bottom)
          onLeaveBack: () => {
            gsap.to(el, {
              opacity: 0.45,
              y: 28,
              duration: 0.5,
              ease: 'power2.inOut',
              overwrite: 'auto',
            });
          },
        });
      });
    }, containerRef);

    // Refresh ScrollTrigger positions after DOM paint
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      clearTimeout(timer);
      ctx.revert(); // Automatically kills tweens, ScrollTriggers, and restores elements
    };
  }, [location.pathname, location.key, containerRef, heroSelector, cardsSelector, sectionsSelector]);

  // Card tilt interaction
  const handleCardMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);

    gsap.to(card, {
      rotateY: x * 4.5,
      rotateX: -y * 4.5,
      scale: 1.012,
      transformPerspective: 1000,
      duration: 0.25,
      ease: 'power1.out',
    });
  };

  const handleCardMouseLeave = (e) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  return {
    handleCardMouseMove,
    handleCardMouseLeave,
  };
}

export { gsap, ScrollTrigger };
