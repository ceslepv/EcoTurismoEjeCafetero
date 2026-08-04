<script lang="ts">
  import Navbar from './lib/components/Navbar.svelte';
  import Hero from './lib/components/Hero.svelte';
  import Destinations from './lib/components/Destinations.svelte';
  import CoffeeCulture from './lib/components/CoffeeCulture.svelte';
  import AgroCulture from './lib/components/AgroCulture.svelte';
  import Biodiversity from './lib/components/Biodiversity.svelte';
  import Impact from './lib/components/Impact.svelte';
  import MapSection from './lib/components/MapSection.svelte';
  import SeasonalCTA from './lib/components/SeasonalCTA.svelte';
  import Community from './lib/components/Community.svelte';
  import Footer from './lib/components/Footer.svelte';
</script>

<Navbar />
<main>
  <Hero />
  <Destinations />
  <CoffeeCulture />
  <AgroCulture />
  <Biodiversity />
  <Impact />
  <MapSection />
  <SeasonalCTA />
  <Community />
</main>
<Footer />
