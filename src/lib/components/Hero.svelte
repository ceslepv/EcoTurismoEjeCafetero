<script lang="ts">
  function scrollDown() {
    const experiences = document.querySelector('#experiences');
    experiences?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<section class="relative min-h-screen flex items-center justify-center overflow-hidden">
  <!-- Background Image -->
  <div class="absolute inset-0">
    <img
      src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1920&h=1080&fit=crop"
      alt="Valle de Cocora, Eje Cafetero"
      class="w-full h-full object-cover"
    />
    <div class="absolute inset-0 bg-gradient-to-b from-forest-dark/40 via-forest/20 to-forest-dark/60"></div>
  </div>

  <!-- Content -->
  <div class="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in-up">
    <h1 class="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-[84px] text-white leading-[1.05] mb-6 tracking-tight">
      Donde la Tierra<br />Respira Café
    </h1>
    <p class="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
      Descubre el alma de los Andes colombianos a través de experiencias de turismo
      regenerativo que sanan la tierra y el espíritu.
    </p>
    <button
      onclick={scrollDown}
      class="inline-flex items-center gap-2 px-8 py-3.5 bg-forest text-white text-base font-semibold rounded-full hover:bg-forest-light transition-all duration-300 hover:shadow-xl hover:shadow-forest/30 cursor-pointer group"
    >
      Explora el Destino
      <svg class="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
      </svg>
    </button>
  </div>

  <!-- Scroll Indicator -->
  <div class="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce">
    <svg class="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
    </svg>
  </div>

  <!-- Floating Booking Button -->
  <button
    onclick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
    class="fixed bottom-8 right-8 z-50 w-14 h-14 bg-terra text-white rounded-full shadow-xl shadow-terra/30 flex items-center justify-center hover:bg-terra-dark transition-all duration-300 hover:scale-110 cursor-pointer"
    aria-label="Reservar"
  >
    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  </button>
</section>
