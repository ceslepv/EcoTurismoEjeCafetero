<script lang="ts">
  import { reveal, float } from '../actions';

  let { bg = 'cream', dark = false } = $props<{ bg?: string; dark?: boolean }>();

  const bgClasses: Record<string, string> = {
    cream: 'bg-cream',
    sand: 'bg-sand',
    sage: 'bg-sage',
    parchment: 'bg-parchment',
    espresso: 'bg-espresso',
  };

  const lineClass = $derived(dark ? 'from-transparent to-gold-light/70' : 'from-transparent to-gold/60');
  const iconClass = $derived(dark ? 'text-gold-light' : 'text-terra');
</script>

<div class="{bgClasses[bg] ?? 'bg-cream'} overflow-hidden" aria-hidden="true">
  <div class="flex items-center justify-center gap-5 py-10 lg:py-14" use:reveal={{ scale: 1.12 }}>
    <span class="h-px w-16 sm:w-28 bg-gradient-to-r {lineClass}"></span>
    <svg class="w-6 h-6 {iconClass} shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" use:float={{ amount: 5, duration: 4 }}>
      <path d="M7.5 3.8c4-2.5 9.3-1.2 10.7 2.6 1.5 4.1-2.3 10.1-6.4 12.3-3.9 2.1-8.3 1-8.2-2.6.1-2.9 1.3-8.2 3.9-12.3z" />
      <path d="M11 4.6c1.2 4 2.1 8.7 2.9 12" />
    </svg>
    <span class="h-px w-16 sm:w-28 bg-gradient-to-l {lineClass}"></span>
  </div>
</div>
