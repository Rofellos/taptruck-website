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

	const nowPouring = [
		'Craft draft beer',
		'Cider',
		'Sparkling wine',
		'Nitro cold brew',
		'Italian sodas',
		'Non-alcoholic',
		'Cocktails on tap'
	];

	const drinks = [
		{
			title: 'Beer & cider',
			body: 'Have your kegs cold and ready to pour at the venue. We hook them up, balance the lines and pour every glass. Not sure where to start? We love pointing people to Island breweries.'
		},
		{
			title: 'Cocktails',
			body: 'Simply supply the spirits. We bring every other ingredient - mixers, syrups and fresh garnishes - mix your cocktails fresh on site before the festivities begin, then pour them straight from the tap.'
		},
		{
			title: 'Wine & bubbly',
			body: 'Every wedding package includes bottled wine and bubbly service from our side bar, so the toast is covered too.'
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
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Yellowtail&display=swap" rel="stylesheet" />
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

<div class="landing bg-[#f4f1ea] text-[#1e1a15]">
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
			<h1 class="display mt-4 text-[3.25rem] leading-[0.95] md:text-7xl lg:text-8xl">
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

	<!-- NOW POURING --------------------------------------------------------->
	<section class="overflow-hidden border-y-4 border-double border-[#1e1a15] bg-[#1e1a15] py-4 text-[#f4f1ea]" aria-label="Now pouring">
		<div class="marquee flex w-max gap-8">
			{#each [0, 1] as copy}
				<ul class="flex shrink-0 items-center gap-8" aria-hidden={copy === 1}>
					<li class="eyebrow text-[#e6de7a]">&#9670; Now pouring &#9670;</li>
					{#each nowPouring as drink}
						<li class="condensed whitespace-nowrap text-lg uppercase tracking-[0.12em]">{drink}</li>
						<li class="text-[#e6de7a]" aria-hidden="true">&middot;</li>
					{/each}
				</ul>
			{/each}
		</div>
	</section>

	<!-- CHAPTER 1: DRY HIRE -------------------------------------------------->
	<section class="chapter">
		<figure class="chapter-photo">
			<img src={img('taps').src} srcset={img('taps').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="Four chrome taps on the truck's wood-panelled bar, wedding guests behind" loading="lazy" class="object-[50%_60%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<p class="eyebrow text-[#e6de7a]">How we pour</p>
				<h2 class="display caption-title">You bring the drinks.<br />We bring the bar.</h2>
				<p class="caption-line">No bar markup. Ever.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="lead">
				Our packages cover the truck, the taps and the people behind them - never the drinks. You buy
				exactly what you love at cost, and return what you don't open.
			</p>
			{@render more('drinks', 'How it works for each drink')}
			<div id="more-drinks" class="expand" class:is-open={!collapsed('drinks')} inert={collapsed('drinks')}>
				<div class="overflow-hidden">
					<div class="mt-6 grid gap-px overflow-hidden border border-[#1e1a15] bg-[#1e1a15] sm:grid-cols-2">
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
			<img src={img('side-bar').src} srcset={img('side-bar').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="Two Tap Truck bartenders smiling behind the side bar next to the truck" loading="lazy" class="object-[60%_55%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<p class="eyebrow text-[#e6de7a]">Every booking includes</p>
				<h2 class="display caption-title">No power. No water.<br />No problem.</h2>
				<p class="caption-line">Lawn, orchard, barn or beach - if the truck can park there, we can pour there.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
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
				<p class="eyebrow text-[#e6de7a]">How it works</p>
				<h2 class="display caption-title">Four steps<br />to last call.</h2>
				<p class="caption-line">Easy as one, two, three, pour.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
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
			<img src={img('photographed').src} srcset={img('photographed').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="A guest snapping the tap truck on her phone beside an old barn" loading="lazy" class="object-[58%_55%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<p class="eyebrow text-[#e6de7a]">Where we pour</p>
				<h2 class="display caption-title">Made for the<br />moments that matter.</h2>
				<p class="caption-line">Fair warning: everyone wants a photo with it.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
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
				<p class="eyebrow text-[#e6de7a]">The truck</p>
				<h2 class="display caption-title">Born in 1932.<br />Rebuilt for the party.</h2>
				<p class="caption-line">Ninety-odd years old, and still the life of it.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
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
			<p class="eyebrow text-[#966a0b]">The packages</p>
			<h2 class="display mt-3 text-4xl leading-none lg:text-5xl">Choose your pour.</h2>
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

	<!-- CHAPTER 6: STORY ---------------------------------------------------->
	<section class="chapter border-t border-[#1e1a15]/15 lg:[&>figure]:order-2">
		<figure class="chapter-photo">
			<img src={img('owners').src} srcset={img('owners').srcset} sizes="(min-width: 1024px) 50vw, 100vw" alt="Adam and Cody smiling behind the Tap Truck side bar" loading="lazy" class="object-[50%_62%]" />
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<p class="eyebrow text-[#e6de7a]">Our story</p>
				<h2 class="display caption-title">Hi, we're<br />Adam & Cody.</h2>
				<p class="caption-line">Two hospitality lifers with a soft spot for craft beer and old trucks.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="lead">
				We both spent years in hospitality, and getting to be part of people's big moments is still our
				favourite part.
			</p>
			{@render more('story', 'Read our story')}
			<div id="more-story" class="expand" class:is-open={!collapsed('story')} inert={collapsed('story')}>
				<div class="overflow-hidden">
					<p class="mt-4 leading-7 text-[#1e1a15]/75">
						Tap Truck is how we bring it all together: putting Vancouver Island breweries on tap at the
						Island's most beautiful spots, in a truck that fits right into the classic car scene here.
					</p>
					<p class="script mt-4 text-3xl text-[#966a0b]">Cheers - Adam & Cody</p>
					<a href="/about" class="mt-3 inline-block text-sm font-semibold uppercase tracking-[0.15em] underline underline-offset-4">More about us</a>
				</div>
			</div>
		</div>
	</section>

	<!-- CLOSING CTA --------------------------------------------------------->
	<section class="relative overflow-hidden bg-black px-5 py-28 text-center text-white md:py-32 lg:py-40">
		<img src={img('barn-door').src} srcset={img('barn-door').srcset} sizes="100vw" alt="The tap truck in silhouette under string lights at the barn door" loading="lazy" class="absolute inset-0 h-full w-full object-cover object-[60%_60%] opacity-60" />
		<div class="absolute inset-0 bg-black/40"></div>
		<div class="grain"></div>
		<div use:reveal class="relative z-[2] mx-auto max-w-2xl">
			<p class="eyebrow text-[#e6de7a]">Now booking 2027</p>
			<h2 class="display mt-3 text-5xl leading-none lg:text-6xl">Let's pour something memorable.</h2>
			<p class="mt-5 text-white/80">Summer Saturdays go fast. Build your quote in a couple of minutes, or give us a call.</p>
			<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
				<a href="/pricing" class="cta-light">Build your quote</a>
				<a href="tel:+12505892665" data-track-location="landing_footer_cta" class="cta-ghost">Call 250-589-2665</a>
			</div>
		</div>
	</section>
</div>

<style>
	.landing :global(.display) {
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.01em;
	}
	.landing :global(.condensed) {
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
	}
	.landing :global(.eyebrow) {
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
		font-weight: 600;
		font-size: 0.8rem;
		letter-spacing: 0.25em;
		text-transform: uppercase;
	}
	.landing :global(.script) {
		font-family: 'Yellowtail', 'Brush Script MT', cursive;
		font-weight: 400;
		text-transform: none;
		letter-spacing: 0;
	}

	/* --- Chapters: photo with caption + body. Phone first. --- */
	.chapter {
		display: grid;
	}
	.chapter-dark {
		background: #1e1a15;
		color: #f4f1ea;
	}
	.chapter-photo {
		position: relative;
		overflow: hidden;
		background: #000;
		height: 82svh;
		min-height: 520px;
	}
	.chapter-photo img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.chapter-photo::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgb(0 0 0 / 0.85), rgb(0 0 0 / 0.15) 55%, transparent);
	}
	.chapter-caption {
		position: absolute;
		inset-inline: 0;
		bottom: 0;
		z-index: 2;
		padding: 0 1.25rem 2rem;
		color: white;
	}
	.caption-title {
		margin-top: 0.6rem;
		font-size: 2.4rem;
		line-height: 0.98;
	}
	.caption-line {
		margin-top: 0.75rem;
		font-family: 'Yellowtail', 'Brush Script MT', cursive;
		font-size: 1.6rem;
		line-height: 1.15;
		color: #e6de7a;
	}
	.chapter-body {
		padding: 2rem 1.25rem 3rem;
	}
	.lead {
		font-size: 1.1rem;
		line-height: 1.75;
	}

	/* Caption at the top for photos where the subject sits low in the frame */
	.caption-top::after {
		background: linear-gradient(to bottom, rgb(0 0 0 / 0.8), rgb(0 0 0 / 0.2) 50%, transparent 70%);
	}
	.caption-top .chapter-caption {
		top: 0;
		bottom: auto;
		padding-top: 6rem;
	}

	/* Read-more button (phones) */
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
	@media (min-width: 768px) {
		.more-btn {
			display: none;
		}
	}
	.chapter-dark .more-icon {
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

	/* Tablet: stacked, everything open */
	@media (min-width: 768px) {
		.chapter-photo {
			height: 70vh;
			min-height: 480px;
		}
		.chapter-caption {
			padding: 0 2.5rem 2.5rem;
		}
		.caption-title {
			font-size: 3.5rem;
		}
		.chapter-body {
			padding: 2.5rem 2.5rem 4rem;
			max-width: 48rem;
		}
		.expand {
			grid-template-rows: 1fr;
		}
	}

	/* Desktop: photo and story side by side */
	@media (min-width: 1024px) {
		.chapter {
			grid-template-columns: 1fr 1fr;
			align-items: center;
		}
		.chapter-photo {
			height: auto;
			min-height: 92vh;
			align-self: stretch;
		}
		.caption-title {
			font-size: 4rem;
		}
		.chapter-body {
			padding: 5rem 4.5rem;
			max-width: 40rem;
		}
	}

	.cta-light,
	.cta-ghost,
	.cta-dark {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 1rem 1.75rem;
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
		font-weight: 600;
		font-size: 0.95rem;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		transition: background-color 250ms ease, color 250ms ease;
	}
	.cta-light {
		background: #f4f1ea;
		color: #1e1a15;
	}
	.cta-light:hover {
		background: #e6de7a;
	}
	.cta-ghost {
		border: 1px solid rgb(255 255 255 / 0.6);
		color: white;
	}
	.cta-ghost:hover {
		background: rgb(255 255 255 / 0.12);
	}
	.cta-dark {
		background: #1e1a15;
		color: #f4f1ea;
	}
	.cta-dark:hover {
		background: #966a0b;
	}

	/* Film grain over photos */
	.grain {
		pointer-events: none;
		position: absolute;
		inset: 0;
		z-index: 1;
		opacity: 0.16;
		mix-blend-mode: overlay;
		background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
	}

	.marquee {
		animation: marquee 40s linear infinite;
	}
	@keyframes marquee {
		to {
			transform: translateX(calc(-50% - 1rem));
		}
	}

	:global(.reveal-init) {
		opacity: 0;
		transform: translateY(24px);
		transition: opacity 800ms ease, transform 800ms ease;
	}
	:global(.reveal-init.reveal-in) {
		opacity: 1;
		transform: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.marquee {
			animation: none;
			flex-wrap: wrap;
			width: auto;
			justify-content: center;
		}
		.marquee ul:last-child {
			display: none;
		}
		.expand,
		.more-icon {
			transition: none;
		}
	}
</style>
