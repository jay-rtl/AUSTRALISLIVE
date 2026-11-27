import { gsap, splitWords } from './core';

export function initScrollReveals() {
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    // 1. Manifesto word-by-word illumination synchronized with scroll.
    document.querySelectorAll<HTMLElement>('[data-words]').forEach((heading) => {
      const words = splitWords(heading);
      if (words.length === 0) return;
      gsap.fromTo(
        words,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: heading,
            start: 'top 82%',
            end: 'bottom 48%',
            scrub: 0.55,
          },
        },
      );
    });

    // 2. Subtle supporting copy drift.
    document.querySelectorAll<HTMLElement>('[data-drift]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 26, opacity: 0.65 },
        {
          y: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'top 64%',
            scrub: 0.6,
          },
        },
      );
    });

    // 3. Masked editorial heading line reveals.
    document.querySelectorAll<HTMLElement>('[data-lines]').forEach((heading) => {
      const spans = heading.querySelectorAll<HTMLElement>('.line > span');
      if (spans.length === 0) return;
      gsap.fromTo(
        spans,
        { yPercent: 105 },
        {
          yPercent: 0,
          stagger: 0.12,
          ease: 'none',
          scrollTrigger: {
            trigger: heading,
            start: 'top 92%',
            end: 'top 62%',
            scrub: 0.6,
          },
        },
      );
    });

    // 4. Tour marquee band horizontal travel driven by vertical scroll.
    document.querySelectorAll<HTMLElement>('[data-band]').forEach((band) => {
      gsap.fromTo(
        band,
        { xPercent: 0 },
        {
          xPercent: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: band.closest('[data-tour]') ?? band,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        },
      );
    });

    // 5. Cinematic image-mask reveals (tour poster & team portraits).
    document.querySelectorAll<HTMLElement>('[data-mask]').forEach((frame) => {
      const img = frame.querySelector<HTMLElement>('img');
      gsap.fromTo(
        frame,
        { clipPath: 'inset(12% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: frame,
            start: 'top 92%',
            end: 'top 45%',
            scrub: 0.7,
          },
        },
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.1 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: frame,
              start: 'top 92%',
              end: 'top 38%',
              scrub: 0.7,
            },
          },
        );
      }
    });

    // 6. Hairline draw on tour date rows & stage index rows.
    document.querySelectorAll<HTMLElement>('[data-date-row], [data-stage-item]').forEach((row) => {
      gsap.fromTo(
        row,
        { '--draw': 0 },
        {
          '--draw': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top 94%',
            end: 'top 72%',
            scrub: 0.5,
          },
        },
      );
    });
  });

  // Desktop-only opposing portrait parallax & finale aperture.
  mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
    document.querySelectorAll<HTMLElement>('[data-portrait]').forEach((portrait) => {
      const speed = Number(portrait.dataset.speed ?? 0);
      if (!speed) return;
      gsap.fromTo(
        portrait,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: portrait.closest('.people') ?? portrait,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        },
      );
    });
  });

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const finale = document.querySelector<HTMLElement>('[data-finale]');
    const finaleMedia = finale?.querySelector<HTMLElement>('[data-finale-media]');
    const finaleImg = finaleMedia?.querySelector<HTMLElement>('img');
    if (finale && finaleMedia) {
      gsap.fromTo(
        finaleMedia,
        { clipPath: 'inset(12% 7% 12% 7%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: finale,
            start: 'top 90%',
            end: 'top 16%',
            scrub: 0.8,
          },
        },
      );
      if (finaleImg) {
        gsap.fromTo(
          finaleImg,
          { scale: 1.12 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: finale,
              start: 'top 90%',
              end: 'top 10%',
              scrub: 0.8,
            },
          },
        );
      }
    }
  });

  return () => mm.revert();
}
