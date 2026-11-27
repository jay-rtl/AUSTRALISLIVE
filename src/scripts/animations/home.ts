import { ScrollTrigger } from './core';
import { initDisciplinesGallery } from './disciplines';
import { initHeroMotion } from './hero';
import { initIntro } from './intro';
import { initScrollReveals } from './reveals';
import { initStagePreview } from './stage';

export function initHomeExperience() {
  const cleanups = [
    initIntro(),
    initHeroMotion(),
    initScrollReveals(),
    initDisciplinesGallery(),
    initStagePreview(),
  ];

  const refresh = () => ScrollTrigger.refresh();
  document.fonts?.ready.then(refresh);
  window.addEventListener('load', refresh, { once: true });

  const cleanup = () => {
    cleanups.forEach((dispose) => dispose());
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    window.removeEventListener('load', refresh);
  };
  window.addEventListener('pagehide', cleanup, { once: true });
}
