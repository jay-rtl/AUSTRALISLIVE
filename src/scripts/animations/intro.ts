import { gsap, ScrollTrigger, reducedMotionQuery } from './core';

export function initIntro() {
  const root = document.documentElement;
  const intro = document.querySelector<HTMLElement>('[data-cinematic-intro]');
  const logoWrap = intro?.querySelector<HTMLElement>('.intro__logo');
  const logo = logoWrap?.querySelector<HTMLImageElement>('img');
  const topPanel = intro?.querySelector<HTMLElement>('.intro__panel--top');
  const bottomPanel = intro?.querySelector<HTMLElement>('.intro__panel--bottom');
  const topLine = intro?.querySelector<HTMLElement>('.intro__line--top');
  const bottomLine = intro?.querySelector<HTMLElement>('.intro__line--bottom');
  const skipBtn = intro?.querySelector<HTMLButtonElement>('[data-intro-skip]');

  const motion = window.matchMedia(reducedMotionQuery);
  const mobile = window.matchMedia('(max-width: 767px)').matches;
  const heroTargets = '[data-hero-line] > span, [data-hero-fade], .site-header, [data-hero-media] img';

  let timeline: gsap.core.Timeline | undefined;
  let disposed = false;

  const finish = () => {
    timeline?.kill();
    if (window.__alIntroFallback) window.clearTimeout(window.__alIntroFallback);
    root.classList.remove('al-intro-pending');
    if (intro) gsap.set(intro, { autoAlpha: 0, pointerEvents: 'none' });
    gsap.set(heroTargets, { clearProps: 'all' });
    try {
      sessionStorage.setItem('al-intro-seen', 'true');
    } catch {
      /* Storage is optional. */
    }
    ScrollTrigger.refresh();
  };

  const onMotion = () => {
    if (motion.matches) finish();
  };
  const onSkip = () => finish();

  motion.addEventListener('change', onMotion);
  skipBtn?.addEventListener('click', onSkip);

  const cleanup = () => {
    disposed = true;
    skipBtn?.removeEventListener('click', onSkip);
    motion.removeEventListener('change', onMotion);
    finish();
  };

  if (
    !intro ||
    !logoWrap ||
    !logo ||
    !topPanel ||
    !bottomPanel ||
    !topLine ||
    !bottomLine ||
    motion.matches ||
    !root.classList.contains('al-intro-pending')
  ) {
    finish();
    return cleanup;
  }

  // Decode the official logo before starting the opening sequence.
  logo
    .decode()
    .then(() => {
      if (disposed || motion.matches || !root.classList.contains('al-intro-pending')) return;

      const logoHeight = logoWrap.getBoundingClientRect().height || 360;
      const lineOffset = Math.min(logoHeight * 0.48, 220);
      const fadeDistance = mobile ? 14 : 24;

      gsap.set('[data-hero-media] img', { scale: 1.09 });
      gsap.set('[data-hero-line] > span', { yPercent: 108 });
      gsap.set('[data-hero-fade]', { y: fadeDistance, autoAlpha: 0 });
      gsap.set('.site-header', { autoAlpha: 0 });
      gsap.set(logo, { scale: 1.05 });

      timeline = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: finish });

      timeline
        // 1. Gold hairline draws across the black frame.
        .to([topLine, bottomLine], { scaleX: 1, opacity: 0.85, duration: 0.55, ease: 'power2.inOut' }, 0.12)
        // 2. Hairlines part vertically as the logo aperture opens.
        .to(topLine, { y: -lineOffset, opacity: 0.45, duration: 0.75, ease: 'power3.inOut' }, 0.6)
        .to(bottomLine, { y: lineOffset, opacity: 0.45, duration: 0.75, ease: 'power3.inOut' }, 0.6)
        .to(logoWrap, { clipPath: 'inset(0% 0 0% 0)', duration: 0.8, ease: 'power3.inOut' }, 0.6)
        .to(logo, { scale: 1, duration: 1.0, ease: 'power2.out' }, 0.6)
        // 3. Lines retract and logo settles before curtains open.
        .to([topLine, bottomLine], { scaleX: 0, opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.65)
        .to(logoWrap, { autoAlpha: 0, scale: 0.96, duration: 0.45, ease: 'power2.in' }, 1.72)
        .to(skipBtn ?? [], { autoAlpha: 0, duration: 0.25 }, 1.7)
        // 4. Stage curtains part to reveal the hero.
        .add('curtain', 2.0)
        .to(topPanel, { yPercent: -101, duration: 0.95, ease: 'power4.inOut' }, 'curtain')
        .to(bottomPanel, { yPercent: 101, duration: 0.95, ease: 'power4.inOut' }, 'curtain')
        .to('[data-hero-media] img', { scale: 1, duration: 1.35, ease: 'power3.out' }, 'curtain+=0.05')
        .to('[data-hero-line] > span', { yPercent: 0, duration: 0.9, stagger: 0.11, ease: 'power4.out' }, 'curtain+=0.18')
        .to('[data-hero-fade]', { y: 0, autoAlpha: 1, duration: 0.65, stagger: 0.08, ease: 'power3.out' }, 'curtain+=0.34')
        .to('.site-header', { autoAlpha: 1, duration: 0.55, ease: 'power2.out' }, 'curtain+=0.42');

      if (mobile) timeline.timeScale(1.18);
    })
    .catch(finish);

  return cleanup;
}
