<script lang="ts">
  import { seasonalEvent } from '../data/content';
  import { reveal, float } from '../actions';
</script>

<section id="booking" class="bg-cream py-28 lg:py-40">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="relative bg-gradient-to-br from-terra-dark via-terra to-terra-light rounded-[2.5rem] p-10 md:p-14 lg:p-20 shadow-2xl shadow-terra-dark/40 overflow-hidden" use:reveal={{ scale: 0.94, y: 24 }}>
      <div class="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-gold/20 blur-3xl pointer-events-none" aria-hidden="true" use:float={{ amount: 18, duration: 7 }}></div>
      <div class="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
        <div class="space-y-6 max-w-xl" use:reveal={{ stagger: 0.1 }}>
          <span class="inline-block px-4 py-1.5 bg-espresso/30 text-gold-light text-xs font-semibold tracking-wider uppercase rounded-full border border-gold/40">
            {seasonalEvent.tag}
          </span>
          <h2 class="font-serif text-3xl md:text-4xl lg:text-5xl text-white leading-[1.1] tracking-tight">
            {seasonalEvent.title}
          </h2>
          <p class="text-white/90 text-lg leading-relaxed">
            {seasonalEvent.description}
          </p>
        </div>
        <div class="shrink-0">
          <a
            href="mailto:hola@ejecafetero.com?subject=Reserva%20de%20experiencia"
            class="inline-flex items-center px-8 py-4 bg-white text-terra-dark text-base font-bold rounded-full hover:bg-cream transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5 group cursor-pointer"
          >
            {seasonalEvent.cta}
            <svg class="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</section>
