<script lang="ts">
  import '../app.css';
  import Nav from '$lib/components/Nav.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import CookieBanner from '$lib/components/CookieBanner.svelte';
  import CallBar from '$lib/components/CallBar.svelte';

  let { children } = $props();

  import { afterNavigate } from '$app/navigation';
  import { browser } from '$app/environment';
  import { onMount } from 'svelte';
  import { captureAttribution, trackPhoneClick } from '$lib/utils/analytics';
  let firstNavigation = true;

  onMount(() => {
    captureAttribution();

    // One listener for every tel: link on the site (call bar, footer, thank-you page...)
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.('a[href^="tel:"]');
      if (link) trackPhoneClick(link.getAttribute('data-track-location') ?? window.location.pathname);
    };
    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  });

  if (browser) {
    afterNavigate(() => {
      if (firstNavigation) {
        firstNavigation = false;
        return;
      }

      if (window.fbq) {
        window.fbq('track', 'PageView');
      }
    });
  }
</script>

<svelte:head>
  <!-- CLOUDFLARE TURNSTILE -->
  <script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script> 
</svelte:head>

<Nav />

<main class="min-h-[70vh] bg-bg text-fg">
  {@render children()}
</main>

<Footer />
<CookieBanner />
<CallBar />