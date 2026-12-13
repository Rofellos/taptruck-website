<script lang="ts">
	import { onMount } from 'svelte';
	import { reveal } from '$lib/actions/reveal';
	import { weddingPackages, privatePackages, FREE_KM } from '$lib/pricing';

	// Film photos live in /static/landing as <name>-900.jpg and <name>-1800.jpg
	const img = (name: string) => ({
		src: `/landing/${name}-900.jpg`,
		srcset: `/landing/${name}-900.jpg 900w, /landing/${name}-1800.jpg 1800w`
	});

	// Expandable sections: phones only. Tablet and desktop always show everything.
	let isPhone = $state(true);
	let open = $state<Record<string, boolean>>({});
	const toggle = (id: string) => (open[id] = !open[id]);
	const collapsed = (id: string) => isPhone && !open[id];

	onMount(() => {
		const mq = window.matchMedia('(max-width: 767px)');
		const update = () => (isPhone = mq.matches);
		update();
		mq.addEventListener('change', update);
		return () => mq.removeEventListener('change', update);
	});

	const drinks = [
		{
			title: 'Cocktails',
			body: 'Simply supply the spirits. We bring every other ingredient - mixers, syrups and fresh garnishes - mix your cocktails fresh on site before the festivities begin, then pour them straight from the tap.'
		},
		{
			title: 'Beer & cider',
			body: 'Have your kegs cold and ready to pour at the venue. We hook them up, balance the lines and pour every glass. Not sure where to start? We love pointing people to Island breweries.'
		},
		{
			title: 'Wine & bubbly',
			body: 'Every wedding package includes bottled wine and bubbly service from our side bar, so the toast is covered too. Found kegged bubbly? If you can source the kegs, we can pour it on tap.'
		},
		{
			title: 'Everyone else',
			body: 'Taps aren’t just for beer. Nitro cold brew, Italian sodas and non-alcoholic options keep every guest in the round.'
		}
	];

	const included = [
		'Full truck setup & breakdown',
		'All tap equipment & dispensing hardware',
		'Ice & cooling for kegs',
		'Bar tools, towels & serving essentials',
		'Full side bar setup for service',
		'Licensed, professional bartenders',
		`First ${FREE_KM} km of travel from Esquimalt`,
		'No power or water hookups needed'
	];

	const steps = [
		{ title: 'Build your quote', body: 'Pick a package and add-ons online and see exactly what your day looks like before you pick up the phone.' },
		{ title: 'Lock in your date', body: 'We confirm the details, send your agreement, and a deposit secures the truck for your day.' },
		{ title: 'Line up the drinks', body: 'You buy the beverages at cost - no bar markup. Need a Special Event Permit? We can take care of it.' },
		{ title: 'We roll in & pour', body: 'We arrive early, set up, pour all event long, and leave your site just as we found it.' }
	];

	const events = [
		{ tag: 'Weddings', body: 'A vintage centrepiece for cocktail hour and the reception, with bartenders who keep the line moving and the photos looking good.' },
		{ tag: 'Corporate', body: 'Staff parties, client nights and launches where presentation matters and service runs smoothly from first pour to last call.' },
		{ tag: 'Private', body: 'Birthdays, anniversaries and backyard parties. Lawn, orchard, barn or beach - if the truck can park there, we can pour there.' }
	];

	const stats = [
		{ value: '1932', label: 'Chevrolet, restored' },
		{ value: '4', label: 'Taps on board' },
		{ value: '0', label: 'Hookups needed' },
		{ value: `${FREE_KM} km`, label: 'Travel included' }
	];

	const packageGroups = [
		{ label: 'Weddings & celebrations', pkgs: weddingPackages },
		{ label: 'Private events', pkgs: privatePackages }
	];

	// --- SEO ----------------------------------------------------------------
	const cities = [
		'Victoria', 'Saanich', 'Langford', 'Sidney', 'Sooke', 'Duncan', 'Cowichan Valley',
		'Shawnigan Lake', 'Cowichan Lake', 'Ladysmith', 'Nanaimo', 'Parksville', 'Qualicum Beach',
		'Comox', 'Courtenay', 'Campbell River', 'Tofino', 'Port Renfrew', 'Salt Spring Island',
		'Galiano Island', 'Saturna Island', 'Quadra Island', 'Vancouver', 'North Vancouver',
		'West Vancouver', 'Richmond', 'Surrey', 'Langley', 'Coquitlam', 'Maple Ridge', 'Abbotsford',
		'Bowen Island'
	];
	const schema = {
		'@context': 'https://schema.org',
		'@type': 'LocalBusiness',
		name: 'Tap Truck Vancouver Island',
		alternateName: 'Tap Truck VI',
		description:
			"Vancouver Island's vintage 1932 mobile bar tap truck for weddings, private events, and corporate functions across Victoria BC, Nanaimo, the Cowichan Valley and all of Vancouver Island.",
		url: 'https://taptruckvi.ca',
		telephone: '+1-250-589-2665',
		email: 'info@taptruckvi.ca',
		address: { '@type': 'PostalAddress', addressLocality: 'Esquimalt', addressRegion: 'BC', addressCountry: 'CA' },
		image: 'https://taptruckvi.ca/landing/flowers-1800.jpg',
		logo: 'https://taptruckvi.ca/badge_final.png',
		priceRange: '$$',
		areaServed: [
			...cities.map((name) => ({ '@type': 'City', name, addressRegion: 'BC', addressCountry: 'CA' })),
			{ '@type': 'AdministrativeArea', name: 'Vancouver Island', addressRegion: 'BC', addressCountry: 'CA' }
		],
		serviceType: [
			'Mobile Bar Service',
			'Tap Truck Rental',
			'Wedding Bar Service',
			'Corporate Event Bar',
			'Private Event Bar',
			'Mobile Bartending',
			'Event Bartending',
			'Draught Truck',
			'Draught Service',
			'Mobile Bar Victoria'
		],
		sameAs: ['https://www.instagram.com/taptruckvi']
	};
	const schemaTag = `<script type="application/ld+json">${JSON.stringify(schema)}</` + 'script>';
</script>

<svelte:head>
	<title>Tap Truck VI | Mobile Bar Victoria BC | Weddings & Events Vancouver Island</title>
	<meta
		name="description"
		content="A restored 1932 Chevy tap truck for weddings, private parties and corporate events across Victoria and Vancouver Island. You bring the drinks, we bring the bar - fully self-contained, no hookups needed."
	/>
	<meta property="og:title" content="Tap Truck VI | Mobile Bar Victoria BC" />
	<meta property="og:description" content="Vancouver Island's vintage 1932 tap truck for weddings, private events and corporate functions. You bring the drinks, we bring the bar." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://taptruckvi.ca" />
	<meta property="og:image" content="https://taptruckvi.ca/landing/front-1800.jpg" />
	<link rel="canonical" href="https://taptruckvi.ca" />
	{@html schemaTag}
</svelte:head>

<!-- Expand / collapse control, phones only -->
{#snippet more(id: string, label = 'Read more')}
	<button
		type="button"
		class="more-btn md:hidden"
		aria-expanded={!!open[id]}
		aria-controls="more-{id}"
		onclick={() => toggle(id)}
	>
		<span>{open[id] ? 'Show less' : label}</span>
		<span class="more-icon" class:rotate-45={open[id]} aria-hidden="true">+</span>
	</button>
{/snippet}

<div class="landing vintage bg-[#f4f1ea] text-[#1e1a15]">
	<!-- HERO ---------------------------------------------------------------->
	<section class="relative flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
		<picture>
			<source media="(min-width: 1024px)" srcset={img('front').srcset} sizes="100vw" />
			<img
				src={img('lights').src}
				srcset={img('lights').srcset}
				sizes="100vw"
				alt="The 1932 Chevy tap truck pouring under string lights at a barn wedding"
				fetchpriority="high"
				class="absolute inset-0 h-full w-full object-cover object-[60%_50%] lg:object-[70%_60%]"
			/>
		</picture>
		<div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/50 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/40 lg:to-transparent"></div>
		<div class="grain"></div>

		<div class="relative z-[2] mx-auto w-full max-w-6xl px-5 pb-28 pt-32 md:px-10 lg:pb-32">
			<p class="eyebrow text-white/80">Mobile tap bar &middot; Vancouver Island</p>
			<h1 class="display mt-4 text-[clamp(2.4rem,12.5vw,3.25rem)] leading-[0.95] md:text-7xl lg:text-8xl">
				A bar worth<br />gathering around.
			</h1>
			<p class="mt-5 max-w-md text-base leading-7 text-white/85 md:text-lg">
				A restored 1932 Chevy with a wood-panelled tap bar, rolled out for weddings, parties and
				corporate events across the Island.
			</p>
			<p class="script mt-2 text-3xl text-[#e6de7a]">You bring the drinks - we bring the bar.</p>

			<div class="mt-8 flex flex-col gap-3 sm:flex-row">
				<a href="/pricing" class="cta-light">Build your quote</a>
				<a href="tel:+12505892665" data-track-location="landing_hero" class="cta-ghost">Call 250-589-2665</a>
			</div>
		</div>
	</section>

	<!-- CHAPTER 1: DRY HIRE -------------------------------------------------->
	<section class="chapter">
		<figure class="chapter-photo">
			<img src={img('bride-pour').src} srcset={img('bride-pour').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="A bride in a white gown pulling a pour from the Tap Truck's taps under a leafy tree" loading="lazy" class="object-[62%_55%] lg:object-[55%_62%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h2 class="display caption-title">Pour it<br />your way.</h2>
				<p class="caption-line">Your drinks, at cost. No bar markup. Ever.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">How we pour</p>
			<p class="lead">
				Our packages cover the truck, the taps and the people behind them - never the drinks. You buy
				exactly what you love at cost, and return what you don't open.
			</p>
			{@render more('drinks', 'How it works for each drink')}
			<div id="more-drinks" class="expand" class:is-open={!collapsed('drinks')} inert={collapsed('drinks')}>
				<div class="overflow-hidden">
					<div class="mt-6 grid gap-px overflow-hidden border border-[#1e1a15] bg-[#1e1a15] sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
						{#each drinks as d, i}
							<article class="bg-[#f4f1ea] p-5 lg:p-6">
								<p class="condensed text-sm font-semibold tracking-[0.2em] text-[#966a0b]">0{i + 1}</p>
								<h3 class="script mt-1 text-[1.7rem] leading-tight">For {d.title.toLowerCase()}</h3>
								<p class="mt-2 text-[0.95rem] leading-7 text-[#1e1a15]/80">{d.body}</p>
							</article>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- CHAPTER 2: SELF-CONTAINED ------------------------------------------->
	<section class="chapter chapter-dark lg:[&>figure]:order-2">
		<figure class="chapter-photo">
			<img src={img('taps-day').src} srcset={img('taps-day').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="Close-up of the four taps on the truck's weathered wood bar, parked beside an old barn" loading="lazy" class="object-[35%_45%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h2 class="display caption-title">No power. No water.<br />No problem.</h2>
				<p class="caption-line">Lawn, orchard, barn or beach - if the truck can park there, we can pour there.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">Every booking includes</p>
			<p class="lead text-[#f4f1ea]/80">
				The truck carries everything it needs to pour. All your venue has to provide is a spot to park.
			</p>
			{@render more('included', "See what's included")}
			<div id="more-included" class="expand" class:is-open={!collapsed('included')} inert={collapsed('included')}>
				<div class="overflow-hidden">
					<ul class="mt-4">
						{#each included as item}
							<li class="flex items-center gap-4 border-b border-[#f4f1ea]/15 py-3.5">
								<span class="text-[#e6de7a]" aria-hidden="true">&#9670;</span>
								<span>{item}</span>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		</div>
	</section>

	<!-- CHAPTER 3: HOW IT WORKS --------------------------------------------->
	<section class="chapter">
		<figure class="chapter-photo caption-top">
			<img src={img('valley').src} srcset={img('valley').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="The tap truck parked on a roadside above a farm valley with orchards, barns and forest" loading="lazy" class="object-[55%_88%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h2 class="display caption-title">Four steps<br />to last call.</h2>
				<p class="caption-line">Easy as one, two, three, pour.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">How it works</p>
			<p class="lead">
				From first quote to final glass, it's as easy as one, two, three, four.
			</p>
			{@render more('steps', 'See the four steps')}
			<div id="more-steps" class="expand" class:is-open={!collapsed('steps')} inert={collapsed('steps')}>
				<div class="overflow-hidden">
					<ol class="mt-4 space-y-5">
						{#each steps as s, i}
							<li class="flex gap-4">
								<span class="display flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#1e1a15] text-lg">{i + 1}</span>
								<div>
									<h3 class="condensed text-lg font-semibold uppercase tracking-wide">{s.title}</h3>
									<p class="mt-1 leading-7 text-[#1e1a15]/75">{s.body}</p>
								</div>
							</li>
						{/each}
					</ol>
				</div>
			</div>
			<a href="/pricing" class="cta-dark mt-8">Start with step one</a>
		</div>
	</section>

	<!-- INTERSTITIAL -------------------------------------------------------->
	<section class="relative h-[70svh] min-h-[460px] overflow-hidden bg-black md:h-[70vh] lg:h-[85vh]">
		<img src={img('hill').src} srcset={img('hill').srcset} sizes="(min-width: 768px) 60vw, 100vw" alt="Front view of the 1932 Chevy tap truck parked outside a roadside restaurant, mountains behind" loading="lazy" class="absolute inset-0 h-full w-full object-cover object-[55%_75%] md:left-auto md:right-0 md:w-[60%] md:object-[55%_60%]" />
		<div class="absolute inset-0 bg-gradient-to-b from-black/80 via-black/10 to-transparent md:bg-[linear-gradient(to_right,black_40%,transparent_62%)]"></div>
		<div class="grain"></div>
		<p use:reveal class="display absolute inset-x-0 top-10 z-[2] mx-auto max-w-6xl px-5 text-4xl leading-tight text-white md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:px-10 md:text-5xl lg:text-7xl">
			Have taps,<br /><span class="script normal-case text-[#e6de7a]">will travel.</span>
		</p>
	</section>

	<!-- CHAPTER 4: EVENTS --------------------------------------------------->
	<section class="chapter lg:[&>figure]:order-2">
		<figure class="chapter-photo">
			<img src={img('cheers').src} srcset={img('cheers').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="Two guests clinking glasses of cider and beer in front of the truck's taps" loading="lazy" class="object-[55%_55%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h2 class="display caption-title">Made for the<br />moments that matter.</h2>
				<p class="caption-line">Glasses up - this one's for you.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">Where we pour</p>
			<p class="lead">Weddings, company nights and backyard birthdays - the truck dresses up or down for all of them.</p>
			{@render more('events', 'Weddings, corporate & private')}
			<div id="more-events" class="expand" class:is-open={!collapsed('events')} inert={collapsed('events')}>
				<div class="overflow-hidden">
					<div class="mt-4 space-y-5">
						{#each events as e}
							<div class="border-l-2 border-[#966a0b] pl-4">
								<h3 class="condensed text-lg font-semibold uppercase tracking-wide">{e.tag}</h3>
								<p class="mt-1 leading-7 text-[#1e1a15]/75">{e.body}</p>
							</div>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- CHAPTER 5: THE TRUCK ------------------------------------------------>
	<section class="chapter chapter-dark">
		<figure class="chapter-photo">
			<img src={img('flowers').src} srcset={img('flowers').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="The 1932 Chevrolet tap truck dressed with wedding flowers, chalkboard tap list above the taps" loading="lazy" class="object-[50%_55%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h2 class="display caption-title">Born in 1932.<br />Rebuilt for the party.</h2>
				<p class="caption-line">Ninety-odd years old, and still the life of it.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">The truck</p>
			<p class="lead text-[#f4f1ea]/80">
				A genuine conversation piece - the spot where guests end up, glass in hand, asking how old it is.
			</p>
			{@render more('truck', 'Meet the truck')}
			<div id="more-truck" class="expand" class:is-open={!collapsed('truck')} inert={collapsed('truck')}>
				<div class="overflow-hidden">
					<p class="mt-4 leading-7 text-[#f4f1ea]/75">
						Ours is a 1932 Chevrolet with a custom wood-panelled tap bar on the back, chalkboard tap
						list up top and a small-block V8 up front. It photographs beautifully, and it never needs a
						plug.
					</p>
					<dl class="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-white/20 bg-white/20">
						{#each stats as s}
							<div class="flex flex-col-reverse bg-[#1e1a15] p-4">
								<dt class="mt-1 text-xs uppercase tracking-[0.15em] text-white/60">{s.label}</dt>
								<dd class="display text-3xl text-[#e6de7a]">{s.value}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</div>
		</div>
	</section>

	<!-- PACKAGES (no prices) ------------------------------------------------>
	<section class="mx-auto max-w-6xl px-5 py-16 md:px-10 md:py-20 lg:py-28">
		<div use:reveal class="text-center">
			<p class="section-label centered">The packages</p>
			<h2 class="display text-4xl leading-none lg:text-5xl">Choose your pour.</h2>
			<p class="mx-auto mt-4 max-w-xl leading-7 text-[#1e1a15]/75">
				Five packages, from a two-hour get-together to an eight-hour wedding. See every price and build
				your exact quote in a couple of minutes.
			</p>
		</div>

		<div class="mt-8 text-center md:hidden">
			{@render more('packages', 'Compare packages')}
		</div>
		<div id="more-packages" class="expand" class:is-open={!collapsed('packages')} inert={collapsed('packages')}>
			<div class="overflow-hidden">
				<div class="mt-8 grid gap-6 md:grid-cols-2 lg:gap-10">
					{#each packageGroups as g}
						<div class="border-4 border-double border-[#1e1a15] p-5 lg:p-7">
							<h3 class="condensed text-center text-lg font-semibold uppercase tracking-[0.2em]">{g.label}</h3>
							<ul class="mt-3">
								{#each g.pkgs as p}
									<li class="border-b border-dashed border-[#1e1a15]/30 py-4 last:border-0">
										{#if p.highlight}<p class="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-[#966a0b]">Most popular</p>{/if}
										<p class="script text-2xl leading-tight">{p.name}</p>
										<p class="mt-1 text-sm text-[#1e1a15]/65">
											Up to {p.hours} hours &middot; {p.taps} taps &middot; {p.bartenders} bartender{p.bartenders > 1 ? 's' : ''}
										</p>
									</li>
								{/each}
							</ul>
						</div>
					{/each}
				</div>
			</div>
		</div>

		<div class="mt-10 text-center">
			<a href="/pricing" class="cta-dark">See pricing & build your quote</a>
		</div>
	</section>

	<!-- CLOSING CTA --------------------------------------------------------->
	<section class="relative overflow-hidden bg-black px-5 py-28 text-center text-white md:py-32 lg:py-40">
		<img src={img('barn-door').src} srcset={img('barn-door').srcset} sizes="100vw" alt="The tap truck in silhouette under string lights at the barn door" loading="lazy" class="absolute inset-0 h-full w-full object-cover object-[60%_60%] opacity-60" />
		<div class="absolute inset-0 bg-black/40"></div>
		<div class="grain"></div>
		<div use:reveal class="relative z-[2] mx-auto max-w-2xl">
			<p class="eyebrow text-[#e6de7a]">Now booking 2027</p>
			<h2 class="display mt-3 text-[clamp(2.25rem,11vw,3rem)] leading-none lg:text-6xl">Let's pour something memorable.</h2>
			<p class="mt-5 text-white/80">Summer Saturdays go fast. Build your quote in a couple of minutes, or give us a call.</p>
			<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
				<a href="/pricing" class="cta-light">Build your quote</a>
				<a href="tel:+12505892665" data-track-location="landing_footer_cta" class="cta-ghost">Call 250-589-2665</a>
			</div>
		</div>
	</section>
</div>

<style>
	/* Read-more button and expanding panels: phones only */
	.more-btn {
		margin-top: 1.25rem;
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		border-bottom: 1px solid currentColor;
		padding-bottom: 0.25rem;
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
		font-weight: 600;
		font-size: 0.85rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}
	.more-icon {
		display: inline-block;
		font-size: 1.4rem;
		line-height: 1;
		color: #966a0b;
		transition: transform 300ms ease;
	}
	:global(.chapter-dark) .more-icon {
		color: #e6de7a;
	}

	/* Smooth expand: animates grid row from 0 to content height */
	.expand {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 450ms ease;
	}
	.expand.is-open {
		grid-template-rows: 1fr;
	}

	@media (min-width: 768px) {
		.more-btn {
			display: none;
		}
		.expand {
			grid-template-rows: 1fr;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.expand,
		.more-icon {
			transition: none;
		}
	}
</style>
