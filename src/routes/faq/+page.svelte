<script lang="ts" context="module">
	import { faqGroups } from '$lib/faq';

	const allFaqs = faqGroups.flatMap((g) => g.faqs);
	const strip = (html: string) => html.replace(/<[^>]+>/g, '');

	const faqSchema = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: allFaqs.map((f) => ({
			'@type': 'Question',
			name: f.q,
			acceptedAnswer: { '@type': 'Answer', text: strip(f.a) }
		}))
	};
</script>

<script lang="ts">
	let open: Record<string, boolean> = {};
	const toggle = (id: string) => (open[id] = !open[id]);
</script>

<svelte:head>
	<title>FAQ | Mobile Bar Victoria BC | Tap Truck Vancouver Island</title>
	<meta
		name="description"
		content="Answers about hiring Tap Truck, Vancouver Island's 1932 mobile bar: what's included, how kegs and cocktails work, service areas, pricing, peak season, deposits and liquor permits."
	/>
	<meta property="og:title" content="FAQ | Tap Truck Vancouver Island Mobile Bar" />
	<meta property="og:description" content="Everything you need to know about booking a mobile bar tap truck for your Victoria BC wedding or event." />
	<link rel="canonical" href="https://taptruckvi.ca/faq" />
	{@html `<script type="application/ld+json">${JSON.stringify(faqSchema)}<\/script>`}
</svelte:head>

<div class="vintage bg-[#f4f1ea] text-[#1e1a15]">
	<!-- Header -->
	<section class="relative overflow-hidden bg-black text-white">
		<img
			src="/landing/taps-900.jpg"
			srcset="/landing/taps-900.jpg 900w, /landing/taps-1800.jpg 1800w"
			sizes="100vw"
			alt=""
			class="absolute inset-0 h-full w-full object-cover object-[50%_60%] opacity-45"
		/>
		<div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/40"></div>
		<div class="grain"></div>
		<div class="relative z-[2] mx-auto max-w-4xl px-5 pb-14 pt-36 md:px-10 md:pb-16 md:pt-44">
			<p class="eyebrow text-[#e6de7a]">Questions & answers</p>
			<h1 class="display mt-3 text-[clamp(2.25rem,11vw,3rem)] leading-none md:text-6xl lg:text-7xl">Good questions.</h1>
			<p class="script mt-3 text-3xl text-[#e6de7a]">Straight answers.</p>
			<p class="mt-5 max-w-xl leading-7 text-white/80">
				Everything you need to know about booking the tap truck for your wedding or event.
			</p>
			<nav aria-label="FAQ topics" class="mt-8 flex flex-wrap gap-2">
				{#each faqGroups as g, gi}
					<a href="#faq-{gi}" class="condensed border border-white/40 px-3 py-1.5 text-xs uppercase tracking-[0.15em] text-white/90 transition hover:border-[#e6de7a] hover:text-[#e6de7a]">{g.group}</a>
				{/each}
			</nav>
		</div>
	</section>

	<!-- Questions -->
	<section class="mx-auto max-w-4xl px-5 py-14 md:px-10 md:py-20">
		{#each faqGroups as g, gi}
			<div id="faq-{gi}" class="scroll-mt-28 {gi > 0 ? 'mt-14' : ''}">
				<h2 class="section-label">{g.group}</h2>
				<ul class="border-t border-[#1e1a15]/20">
					{#each g.faqs as f, i}
						{@const id = `${gi}-${i}`}
						<li class="border-b border-[#1e1a15]/20">
							<h3>
								<button
									type="button"
									class="flex w-full items-center justify-between gap-4 py-5 text-left"
									aria-expanded={!!open[id]}
									aria-controls="faq-a-{id}"
									on:click={() => toggle(id)}
								>
									<span class="condensed text-lg font-semibold uppercase leading-snug tracking-wide md:text-xl">{f.q}</span>
									<span class="shrink-0 text-2xl leading-none text-[#966a0b] transition-transform duration-300 {open[id] ? 'rotate-45' : ''}" aria-hidden="true">+</span>
								</button>
							</h3>
							<!-- Answers stay in the HTML for search engines, AI and screen readers; only visibility toggles -->
							<div id="faq-a-{id}" class="answer grid transition-[grid-template-rows] duration-300 {open[id] ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}">
								<div class="overflow-hidden">
									<p class="pb-6 pr-8 leading-7 text-[#1e1a15]/80">{@html f.a}</p>
								</div>
							</div>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</section>

	<!-- Closing CTA -->
	<section class="border-t border-[#1e1a15]/15 px-5 py-16 text-center md:py-20">
		<p class="section-label centered">Still have questions?</p>
		<h2 class="display text-4xl leading-none md:text-5xl">We're happy to help.</h2>
		<p class="mx-auto mt-4 max-w-xl leading-7 text-[#1e1a15]/75">
			Serving Victoria to Campbell River and everywhere in between - and the Lower Mainland too.
		</p>
		<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
			<a href="/pricing" class="cta-dark">Build your quote</a>
			<a href="tel:+12505892665" data-track-location="faq_cta" class="condensed inline-flex items-center justify-center border border-[#1e1a15]/40 px-7 py-4 text-sm font-semibold uppercase tracking-[0.15em] transition hover:border-[#1e1a15]">Call 250-589-2665</a>
		</div>
	</section>
</div>

<style>
	:global(.vintage .faq-link) {
		text-decoration: underline;
		text-underline-offset: 3px;
		color: #966a0b;
	}
	@media (prefers-reduced-motion: reduce) {
		.answer {
			transition: none;
		}
	}
</style>
