import { gsap } from './core';

export function initDisciplinesGallery() {
  const section = document.querySelector<HTMLElement>('[data-disciplines]');
  const viewport = section?.querySelector<HTMLElement>('[data-viewport]');
  const track = section?.querySelector<HTMLElement>('[data-track]');
  const progress = section?.querySelector<HTMLElement>('[data-progress]');
  if (!section || !viewport || !track) return () => undefined;

  const panelImages = [...track.querySelectorAll<HTMLElement>('[data-panel-media] img')];
  const mm = gsap.matchMedia();

  // Desktop (>= 1024px): existing pinned vertical-to-horizontal choreography (unchanged).
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    section.classList.add('is-pinned');
    viewport.scrollLeft = 0;

    const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(getTravel(), window.innerHeight * 0.75)}`,
        scrub: 0.8,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(track, { x: () => -getTravel(), ease: 'none' }, 0);

    if (progress) {
      tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
    }

    if (panelImages.length > 0) {
      tl.fromTo(panelImages, { xPercent: -6 }, { xPercent: 6, ease: 'none' }, 0);
    }

    return () => {
      section.classList.remove('is-pinned');
      gsap.set([track, progress, ...panelImages].filter(Boolean), { clearProps: 'all' });
    };
  });

  // Mobile & tablet (< 1024px): scroll-driven pinned horizontal gallery synchronized with vertical scroll.
  mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
    section.classList.add('is-pinned');
    viewport.scrollLeft = 0;

    const getTravel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(Math.round(getTravel() * 0.85), Math.round(window.innerHeight * 0.7))}`,
        scrub: 0.55,
        pin: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.to(track, { x: () => -getTravel(), ease: 'none' }, 0);

    if (progress) {
      tl.fromTo(progress, { scaleX: 0 }, { scaleX: 1, ease: 'none' }, 0);
    }

    return () => {
      section.classList.remove('is-pinned');
      gsap.set([track, progress].filter(Boolean), { clearProps: 'all' });
    };
  });

  // Reduced motion: no pinning or forced motion; native horizontal scroll with progress sync.
  mm.add('(prefers-reduced-motion: reduce)', () => {
    section.classList.remove('is-pinned');
    if (!progress) return undefined;

    const syncProgress = () => {
      const maxScroll = viewport.scrollWidth - viewport.clientWidth;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll)) : 1;
      progress.style.transform = `scaleX(${Math.max(0.08, ratio)})`;
    };

    syncProgress();
    viewport.addEventListener('scroll', syncProgress, { passive: true });
    window.addEventListener('resize', syncProgress, { passive: true });

    return () => {
      viewport.removeEventListener('scroll', syncProgress);
      window.removeEventListener('resize', syncProgress);
      progress.style.transform = '';
    };
  });

  return () => mm.revert();
}
