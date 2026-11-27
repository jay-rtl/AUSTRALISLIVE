import { gsap } from './core';

export function initHeroMotion() {
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  if (!hero) return () => undefined;

  const mediaImg = hero.querySelector<HTMLElement>('[data-hero-media] img');
  const shade = hero.querySelector<HTMLElement>('[data-hero-shade]');
  const title = hero.querySelector<HTMLElement>('.hero__title');
  const cue = hero.querySelector<HTMLElement>('.hero__cue');

  const mm = gsap.matchMedia();

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    if (mediaImg) {
      gsap.to(mediaImg, {
        yPercent: 12,
        scale: 1.07,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }

    if (shade) {
      gsap.to(shade, {
        opacity: 0.72,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    }

    if (title) {
      gsap.to(title, {
        y: -44,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });
    }

    if (cue) {
      gsap.to(cue, {
        autoAlpha: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'top+=18% top',
          scrub: true,
        },
      });
    }
  });

  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
    if (shade) {
      gsap.to(shade, {
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }
  });

  return () => mm.revert();
}
