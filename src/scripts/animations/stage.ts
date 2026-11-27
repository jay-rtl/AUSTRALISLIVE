import { gsap } from './core';

export function initStagePreview() {
  const section = document.querySelector<HTMLElement>('[data-stage]');
  const list = section?.querySelector<HTMLElement>('[data-stage-list]');
  const preview = section?.querySelector<HTMLElement>('[data-stage-preview]');
  if (!section || !list || !preview) return () => undefined;

  const items = [...list.querySelectorAll<HTMLElement>('[data-stage-item]')];
  const images = [...preview.querySelectorAll<HTMLImageElement>('[data-preview]')];
  if (items.length === 0 || images.length === 0) return () => undefined;

  const mm = gsap.matchMedia();

  mm.add('(min-width: 1024px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
    const moveX = gsap.quickTo(preview, 'x', { duration: 0.45, ease: 'power3.out' });
    const moveY = gsap.quickTo(preview, 'y', { duration: 0.45, ease: 'power3.out' });
    const tilt = gsap.quickTo(preview, 'rotation', { duration: 0.55, ease: 'power3.out' });

    let activeIndex = -1;
    let lastX = 0;

    const showImage = (index: number) => {
      if (activeIndex === index) return;
      activeIndex = index;
      images.forEach((img, i) => {
        gsap.killTweensOf(img);
        if (i === index) {
          gsap.fromTo(
            img,
            { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 },
            { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.55, ease: 'power3.out' },
          );
        } else {
          gsap.to(img, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)', duration: 0.3, ease: 'power2.in' });
        }
      });
    };

    const hideAll = () => {
      activeIndex = -1;
      tilt(0);
      images.forEach((img) => {
        gsap.killTweensOf(img);
        gsap.to(img, { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)', duration: 0.35, ease: 'power2.in' });
      });
    };

    const onMove = (event: PointerEvent) => {
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      moveX(event.clientX + 24);
      moveY(event.clientY - 12);
      tilt(gsap.utils.clamp(-5, 5, dx * 0.22));
    };

    const onEnter = (event: Event) => {
      const item = event.currentTarget as HTMLElement;
      const index = Number(item.dataset.index ?? 0);
      if (event instanceof PointerEvent) {
        lastX = event.clientX;
        gsap.set(preview, { x: event.clientX + 24, y: event.clientY - 12 });
      } else {
        const rect = item.getBoundingClientRect();
        gsap.set(preview, { x: rect.left + rect.width * 0.65, y: rect.top + rect.height * 0.5 });
      }
      showImage(index);
    };

    const onFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget as Node | null;
      if (!next || !list.contains(next)) hideAll();
    };

    list.addEventListener('pointermove', onMove);
    list.addEventListener('pointerleave', hideAll);
    list.addEventListener('focusout', onFocusOut);
    items.forEach((item) => {
      item.addEventListener('pointerenter', onEnter);
      item.addEventListener('focusin', onEnter);
    });

    return () => {
      list.removeEventListener('pointermove', onMove);
      list.removeEventListener('pointerleave', hideAll);
      list.removeEventListener('focusout', onFocusOut);
      items.forEach((item) => {
        item.removeEventListener('pointerenter', onEnter);
        item.removeEventListener('focusin', onEnter);
      });
      gsap.set([preview, ...images], { clearProps: 'all' });
    };
  });

  return () => mm.revert();
}
