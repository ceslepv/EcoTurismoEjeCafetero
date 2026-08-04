import type { Action } from 'svelte/action';
import { gsap, ScrollTrigger, prefersReducedMotion } from './gsap';

type RevealOptions = {
  /** Retraso en ms antes de iniciar. */
  delay?: number;
  /** Desplazamiento vertical inicial en px (por defecto 30). */
  y?: number;
  /** Escala inicial (por defecto 1). */
  scale?: number;
  /** Si es true (o un número), anima los hijos directos en cascada. */
  stagger?: boolean | number;
  /** Umbral de visibilidad (0-100). */
  threshold?: number;
};

type CounterOptions = {
  to: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  /** Patrón de separador de miles del texto original (p. ej. ','). */
  separator?: string;
  duration?: number;
};

const hiddenClass = 'reveal';

/**
 * Revela un elemento (o sus hijos en cascada) al entrar en el viewport usando
 * GSAP + ScrollTrigger. Respeta `prefers-reduced-motion`.
 */
export const reveal: Action<HTMLElement, RevealOptions | undefined> = (node, options) => {
  const opts = options ?? {};
  const targets = opts.stagger ? Array.from(node.children) : [node];
  const items = targets as HTMLElement[];
  const y = opts.y ?? 30;
  const scale = opts.scale ?? 1;
  const delay = (opts.delay ?? 0) / 1000;

  if (prefersReducedMotion()) {
    items.forEach((el) => el.classList.remove(hiddenClass));
    return;
  }

  items.forEach((el) => {
    el.classList.add(hiddenClass);
    gsap.set(el, { autoAlpha: 0, y, scale, transformPerspective: 600 });
  });

  const trigger = ScrollTrigger.create({
    trigger: node,
    start: `top ${100 - (opts.threshold ?? 15)}%`,
    once: true,
    onEnter: () => {
      const finish = () =>
        items.forEach((el) => {
          el.classList.remove(hiddenClass);
          gsap.set(el, { clearProps: 'all' });
        });

      if (items.length > 1) {
        gsap.to(items, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay,
          stagger: typeof opts.stagger === 'number' ? opts.stagger : 0.09,
          onComplete: finish,
        });
      } else {
        gsap.to(node, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          delay,
          onComplete: finish,
        });
      }
    },
  });

  return {
    destroy() {
      trigger.kill();
      items.forEach((el) => {
        el.classList.remove(hiddenClass);
        gsap.set(el, { clearProps: 'all' });
      });
    },
  };
};

/**
 * Cuenta desde 0 hasta `to` al entrar en el viewport (para estadísticas).
 */
export const counter: Action<HTMLElement, CounterOptions> = (node, options) => {
  const { to, prefix = '', suffix = '', decimals = 0, separator = ',', duration = 2 } = options;

  const format = (value: number) =>
    `${prefix}${value.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, separator)}${suffix}`;

  if (prefersReducedMotion()) {
    node.textContent = format(to);
    return;
  }

  node.textContent = format(0);
  const state = { value: 0 };
  const trigger = ScrollTrigger.create({
    trigger: node,
    start: 'top 88%',
    once: true,
    onEnter: () => {
      gsap.to(state, {
        value: to,
        duration,
        ease: 'power2.out',
        onUpdate: () => {
          node.textContent = format(state.value);
        },
      });
    },
  });

  return {
    destroy() {
      trigger.kill();
    },
  };
};

/**
 * Parallax vertical sutil respecto al scroll (scrub).
 */
export const parallax: Action<HTMLElement, { amount?: number } | undefined> = (node, options) => {
  if (prefersReducedMotion()) return;
  const amount = options?.amount ?? 40;
  const tween = gsap.fromTo(
    node,
    { y: amount },
    {
      y: -amount,
      ease: 'none',
      scrollTrigger: {
        trigger: node,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    }
  );

  return {
    destroy() {
      tween.scrollTrigger?.kill();
      tween.kill();
    },
  };
};

/**
 * Flotación continua suave (para acentos decorativos, incluye SVG).
 */
export const float: Action<Element, { amount?: number; duration?: number } | undefined> = (
  node,
  options
) => {
  if (prefersReducedMotion()) return;
  const amount = options?.amount ?? 8;
  const duration = options?.duration ?? 4;
  const tween = gsap.to(node, {
    y: amount,
    duration,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1,
  });

  return {
    destroy() {
      tween.kill();
    },
  };
};
