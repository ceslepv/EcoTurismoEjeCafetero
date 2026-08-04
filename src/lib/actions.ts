import type { Action } from 'svelte/action';

type RevealOptions = {
  threshold?: number;
  delay?: number;
};

export const reveal: Action<HTMLElement, RevealOptions | undefined> = (node, options) => {
  const opts = options ?? {};
  node.classList.add('reveal');
  if (opts.delay) {
    node.style.transitionDelay = `${opts.delay}ms`;
  }

  const show = () => {
    node.classList.add('visible');
    observer?.disconnect();
  };

  let observer: IntersectionObserver | undefined;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    show();
    return;
  }

  observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) show();
    },
    {
      threshold: opts.threshold ?? 0.15,
      rootMargin: '0px 0px -8% 0px',
    }
  );
  observer.observe(node);

  return {
    destroy() {
      observer?.disconnect();
    },
  };
};
