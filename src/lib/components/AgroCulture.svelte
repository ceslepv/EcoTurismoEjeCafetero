<script lang="ts">
  import { agroCultureFeatures } from '../data/content';
  import { reveal } from '../actions';

  const iconPaths: Record<string, string> = {
    sugarcane: 'M3 3l2.5 9h13L21 3M5.5 12l2 4M12 12v7m4.5-7l-2 4M8 22l4-3 4 3',
    trees: 'M12 2L8 8h3v4H8l4 6 4-6h-3V8h3L12 2zM5 20h14',
    cow: 'M7 13l-1 5h2l1-4M17 13l1 5h-2l-1-4M9 13h6M7 9a5 5 0 0110 0v4H7V9z',
    fish: 'M2 12s3.5-4 6.5-4c2 0 3 1 3 1s1-1 3-1c3 0 6.5 4 6.5 4s-3.5 4-6.5 4c-2 0-3-1-3-1s-1 1-3 1c-3 0-6.5-4-6.5-4zm11.5 0a.5.5 0 100-1 .5.5 0 000 1z',
  };

  const productColors: Record<string, string> = {
    cafe: 'bg-terra/10 text-terra group-hover:bg-terra/20',
    panela: 'bg-gold/15 text-terra-dark group-hover:bg-gold/25',
    platano: 'bg-moss/10 text-moss group-hover:bg-moss/20',
    citricos: 'bg-moss/10 text-moss group-hover:bg-moss/20',
    ganaderia: 'bg-moss/10 text-moss group-hover:bg-moss/20',
    piscicultura: 'bg-mist/30 text-forest group-hover:bg-mist/50',
  };
</script>

<section id="agro" class="bg-cream py-24 lg:py-32">
  <div class="max-w-7xl mx-auto px-6 lg:px-8">
    <div class="max-w-2xl mb-14" use:reveal>
      <p class="text-terra font-semibold text-sm tracking-[0.2em] uppercase mb-4">Cultura agrícola</p>
      <h2 class="font-serif text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight">
        El Campo, Despensa de Risaralda
      </h2>
      <p class="text-stone text-lg leading-relaxed mt-5">
        Guática no vive solo de café. Panela, plátano, cítricos, ganadería y
        trucha dibujan un campo diverso donde cada finca es un ecosistema productivo.
      </p>
    </div>

    <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {#each agroCultureFeatures as feature, i}
        <div
          class="group bg-parchment rounded-[1.5rem] p-8 border border-espresso/15 shadow-sm shadow-espresso/5 hover:bg-white hover:shadow-xl hover:shadow-espresso/10 hover:-translate-y-1.5 transition-all duration-300"
          use:reveal={{ delay: 100 + i * 100 }}
        >
          <div
            class="w-14 h-14 rounded-2xl flex items-center justify-center transition-colors mb-5 {productColors[feature.producto]}"
          >
            <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d={iconPaths[feature.icon]} />
            </svg>
          </div>
          <h3 class="font-serif text-xl text-charcoal mb-2">{feature.title}</h3>
          <p class="text-stone text-sm leading-relaxed">{feature.description}</p>
        </div>
      {/each}
    </div>
  </div>
</section>
