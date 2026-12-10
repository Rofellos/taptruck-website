<script lang="ts">
	import { reveal } from '$lib/actions/reveal';
	import { weddingPackages, privatePackages, fmtMoney, FREE_KM } from '$lib/pricing';

	// --- Photos -------------------------------------------------------------
	// Swap these for the black & white film shots. Each photo needs a ~1000px
	// and a ~2000px wide version in /static/landing/.
	const photos = {
		hero: { src: '/landing/hero', alt: 'Restored 1932 Chevrolet tap truck parked on the grass under blossoming trees' },
		dryHire: { src: '/landing/winter', alt: 'The 1932 Chevy tap truck in the snow, framed by evergreens' },
		break1: { src: '/landing/winter', alt: 'Tap Truck VI vintage mobile bar on Vancouver Island' },
		truck: { src: '/landing/hero', alt: 'Side view of the 1932 Chevrolet with its wood-panelled tap bar' },
		weddings: { src: '/landing/hero', alt: 'Tap Truck VI set up for a wedding' },
		corporate: { src: '/landing/winter', alt: 'Tap Truck VI at a corporate event' },
		private: { src: '/landing/hero', alt: 'Tap Truck VI at a backyard celebration' },
		closing: { src: '/landing/winter', alt: 'The tap truck waiting for the next party' }
	};
	const srcset = (p: { src: string }) => `${p.src}-1000.jpg 1000w, ${p.src}-2000.jpg 2000w`;

	const fromPrivate = Math.min(...privatePackages.map((p) => p.normalPrice));
	const fromWedding = Math.min(...weddingPackages.map((p) => p.normalPrice));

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
			title: 'For beer & cider',
			body: 'Have your kegs cold and ready to pour at the venue. We hook them up, balance the lines and pour every glass. Not sure where to start? We love pointing people to Island breweries.'
		},
		{
			title: 'For cocktails',
			body: 'Simply supply the spirits. We bring every other ingredient - mixers, syrups and fresh garnishes - mix your cocktails fresh on site before the festivities begin, then pour them straight from the tap.'
		},
		{
			title: 'For wine & bubbly',
			body: 'Every wedding package includes bottled wine and bubbly service from our side bar, so the toast is covered too.'
		},
		{
			title: 'For everyone else',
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
		{
			title: 'Build your quote',
			body: 'Pick a package and add-ons on our pricing page and see your exact price before you ever pick up the phone.'
		},
		{
			title: 'Lock in your date',
			body: 'We confirm the details, send your agreement, and a deposit secures the truck for your day.'
		},
		{
			title: 'Line up the drinks',
			body: 'You buy the beverages at cost - no bar markup. Need a Special Event Permit? We can take care of it for you.'
		},
		{
			title: 'We roll in & pour',
			body: 'We arrive early, set up the truck and side bar, pour all event long, and pack everything away when the party’s over.'
		}
	];

	const events = [
		{
			tag: 'Weddings',
			title: 'The bar your guests remember',
			body: 'A vintage centrepiece for cocktail hour and the reception, with bartenders who keep the line moving and the photos looking good.',
			photo: photos.weddings
		},
		{
			tag: 'Corporate',
			title: 'Professional with personality',
			body: 'Staff parties, client nights and launches where presentation matters and service needs to run smoothly from first pour to last call.',
			photo: photos.corporate
		},
		{
			tag: 'Private',
			title: 'Built for good times',
			body: 'Birthdays, anniversaries and backyard parties. If the truck can get there, we can pour there - farms, vineyards and beaches included.',
			photo: photos.private
		}
	];

	const stats = [
		{ value: '1932', label: 'Chevrolet, restored' },
		{ value: '4', label: 'Taps on board' },
		{ value: '0', label: 'Hookups needed' },
		{ value: `${FREE_KM} km`, label: 'Travel included' }
	];

	const packageGroups = [
		{ label: 'Weddings', pkgs: weddingPackages },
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
		image: 'https://taptruckvi.ca/Truck_on_grass.jpg',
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
	<link rel="preload" as="image" href="{photos.hero.src}-1000.jpg" imagesrcset={srcset(photos.hero)} imagesizes="100vw" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Yellowtail&display=swap" rel="stylesheet" />
	<title>Tap Truck VI | Mobile Bar Victoria BC | Weddings & Events Vancouver Island</title>
	<meta
		name="description"
		content="A restored 1932 Chevy tap truck for weddings, private parties and corporate events across Victoria and Vancouver Island. You bring the drinks, we bring the bar. Private events from {fmtMoney(fromPrivate)}, weddings from {fmtMoney(fromWedding)} + GST."
	/>
	<meta property="og:title" content="Tap Truck VI | Mobile Bar Victoria BC" />
	<meta property="og:description" content="Vancouver Island's vintage 1932 tap truck for weddings, private events and corporate functions. You bring the drinks, we bring the bar." />
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://taptruckvi.ca" />
	<meta property="og:image" content="https://taptruckvi.ca{photos.hero.src}-2000.jpg" />
	<link rel="canonical" href="https://taptruckvi.ca" />
	{@html schemaTag}
</svelte:head>

<div class="landing bg-[#f4f1ea] text-[#1e1a15]">
	<!-- HERO ---------------------------------------------------------------->
	<section class="relative flex min-h-[100svh] items-end overflow-hidden bg-black text-white">
		<img
			src="{photos.hero.src}-1000.jpg"
			srcset={srcset(photos.hero)}
			sizes="100vw"
			alt={photos.hero.alt}
			fetchpriority="high"
			class="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
		/>
		<div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/50"></div>
		<div class="grain"></div>

		<div class="relative mx-auto w-full max-w-6xl px-5 pb-28 pt-32 sm:pb-24 md:px-8">
			<p class="eyebrow text-white/80">Mobile tap bar &middot; Vancouver Island</p>
			<h1 class="display mt-4 text-[3.25rem] leading-[0.95] sm:text-7xl lg:text-8xl">
				A bar worth<br />gathering around.
			</h1>
			<p class="mt-5 max-w-md text-base leading-7 text-white/85 sm:text-lg">
				A restored 1932 Chevy with a wood-panelled tap bar, rolled out for weddings, parties and
				corporate events across the Island. <span class="script text-2xl text-[#e6de7a]">You bring the drinks - we bring the bar.</span>
			</p>

			<div class="mt-8 flex flex-col gap-3 sm:flex-row">
				<a href="/pricing" class="cta-light">Build your quote</a>
				<a href="tel:+12505892665" data-track-location="landing_hero" class="cta-ghost">Call 250-589-2665</a>
			</div>
			<p class="mt-5 text-sm text-white/70">
				Private events from <strong class="text-white">{fmtMoney(fromPrivate)}</strong> &middot; Weddings from
				<strong class="text-white">{fmtMoney(fromWedding)}</strong> + GST
			</p>
		</div>
	</section>

	<!-- NOW POURING --------------------------------------------------------->
	<section class="overflow-hidden border-y-4 border-double border-[#1e1a15] bg-[#1e1a15] py-4 text-[#f4f1ea]" aria-label="Now pouring">
		<div class="marquee flex w-max gap-8">
			{#each [0, 1] as copy}
				<ul class="flex shrink-0 items-center gap-8" aria-hidden={copy === 1}>
					<li class="eyebrow text-[#e6de7a]">&#9670; Now pouring &#9670;</li>
					{#each nowPouring as drink}
						<li class="condensed text-lg uppercase tracking-[0.12em] whitespace-nowrap">{drink}</li>
						<li class="text-[#e6de7a]" aria-hidden="true">&middot;</li>
					{/each}
				</ul>
			{/each}
		</div>
	</section>

	<!-- DRY HIRE ------------------------------------------------------------>
	<section class="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
		<div class="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
			<div use:reveal>
				<p class="eyebrow text-[#966a0b]">How we pour</p>
				<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">You bring the drinks.<br />We bring the bar.</h2>
				<p class="mt-5 text-base leading-7 text-[#1e1a15]/75">
					Our packages cover the truck, the taps and the people behind them - never the drinks. You buy
					exactly what you love at cost, with no bar markup, and return what you don't open.
				</p>
			</div>
			<figure use:reveal={100} class="photo aspect-[4/5] md:aspect-[4/5]">
				<img src="{photos.dryHire.src}-1000.jpg" srcset={srcset(photos.dryHire)} sizes="(min-width: 768px) 50vw, 100vw" alt={photos.dryHire.alt} loading="lazy" class="h-full w-full object-cover" />
			</figure>
		</div>

		<div class="mt-14 grid gap-px overflow-hidden rounded-sm border border-[#1e1a15] bg-[#1e1a15] sm:grid-cols-2">
			{#each drinks as d, i}
				<article use:reveal={i * 80} class="bg-[#f4f1ea] p-6 sm:p-8">
					<p class="condensed text-sm font-semibold tracking-[0.2em] text-[#966a0b]">0{i + 1}</p>
					<h3 class="script mt-2 text-3xl">{d.title}</h3>
					<div class="mt-3 w-14 border-t border-[#1e1a15]"></div>
					<p class="mt-4 text-[0.95rem] leading-7 text-[#1e1a15]/80">{d.body}</p>
				</article>
			{/each}
		</div>
	</section>

	<!-- PHOTO BREAK --------------------------------------------------------->
	<section class="relative h-[70svh] min-h-[420px] overflow-hidden bg-black">
		<img src="{photos.break1.src}-1000.jpg" srcset={srcset(photos.break1)} sizes="100vw" alt={photos.break1.alt} loading="lazy" class="absolute inset-0 h-full w-full object-cover" />
		<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
		<div class="grain"></div>
		<p use:reveal class="display absolute bottom-10 left-5 right-5 mx-auto max-w-6xl text-3xl leading-tight text-white sm:text-5xl md:px-8">
			Guests gather. Glasses fill.<br /><span class="script normal-case text-[#e6de7a]">The truck does the rest.</span>
		</p>
	</section>

	<!-- INCLUDED ------------------------------------------------------------>
	<section class="bg-[#1e1a15] px-5 py-20 text-[#f4f1ea] md:py-28">
		<div class="mx-auto max-w-6xl md:px-3">
			<div use:reveal class="max-w-2xl">
				<p class="eyebrow text-[#e6de7a]">Every booking includes</p>
				<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">Fully self-contained. Fully taken care of.</h2>
				<p class="mt-5 leading-7 text-[#f4f1ea]/70">
					No power, no water, no extra rentals to chase. The truck carries everything it needs to pour,
					so all your venue has to provide is a spot to park.
				</p>
			</div>
			<ul class="mt-10 grid gap-x-10 sm:grid-cols-2">
				{#each included as item, i}
					<li use:reveal={i * 40} class="flex items-center gap-4 border-b border-[#f4f1ea]/15 py-4">
						<span class="text-[#e6de7a]" aria-hidden="true">&#9670;</span>
						<span class="text-[1.05rem]">{item}</span>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- HOW IT WORKS -------------------------------------------------------->
	<section class="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
		<div use:reveal class="text-center">
			<p class="eyebrow text-[#966a0b]">How it works</p>
			<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">Four steps to last call</h2>
		</div>
		<ol class="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
			{#each steps as s, i}
				<li use:reveal={i * 100} class="relative border-t-2 border-[#1e1a15] pt-5">
					<p class="display text-5xl text-[#966a0b]">0{i + 1}</p>
					<h3 class="mt-3 condensed text-xl font-semibold uppercase tracking-wide">{s.title}</h3>
					<p class="mt-2 leading-7 text-[#1e1a15]/75">{s.body}</p>
				</li>
			{/each}
		</ol>
		<div class="mt-12 text-center">
			<a href="/pricing" class="cta-dark">Start with step one</a>
		</div>
	</section>

	<!-- EVENTS -------------------------------------------------------------->
	<section class="border-t border-[#1e1a15]/15 px-5 py-20 md:py-28">
		<div class="mx-auto max-w-6xl md:px-3">
			<div use:reveal class="max-w-2xl">
				<p class="eyebrow text-[#966a0b]">Where we pour</p>
				<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">Made for the moments that matter</h2>
			</div>
			<div class="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
				{#each events as e, i}
					<article use:reveal={i * 100} class="group">
						<figure class="photo aspect-[4/3]">
							<img src="{e.photo.src}-1000.jpg" alt={e.photo.alt} loading="lazy" class="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
						</figure>
						<p class="eyebrow mt-5 text-[#966a0b]">{e.tag}</p>
						<h3 class="mt-2 condensed text-2xl font-semibold uppercase leading-tight">{e.title}</h3>
						<p class="mt-2 leading-7 text-[#1e1a15]/75">{e.body}</p>
					</article>
				{/each}
			</div>
		</div>
	</section>

	<!-- THE TRUCK ----------------------------------------------------------->
	<section class="relative overflow-hidden bg-black text-white">
		<div class="grid md:grid-cols-2">
			<figure class="relative aspect-[4/3] md:aspect-auto md:min-h-[640px]">
				<img src="{photos.truck.src}-1000.jpg" srcset={srcset(photos.truck)} sizes="(min-width: 768px) 50vw, 100vw" alt={photos.truck.alt} loading="lazy" class="absolute inset-0 h-full w-full object-cover" />
				<div class="grain"></div>
			</figure>
			<div class="px-5 py-16 md:px-12 md:py-24">
				<div use:reveal>
					<p class="eyebrow text-[#e6de7a]">The truck</p>
					<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">Born in 1932.<br />Rebuilt for the party.</h2>
					<p class="mt-5 leading-7 text-white/75">
						Ours is a 1932 Chevrolet with a custom wood-panelled tap bar on the back and a small-block V8
						up front. It's a genuine conversation piece - the spot where guests end up, glasses in hand,
						asking how old it is.
					</p>
				</div>
				<dl class="mt-10 grid grid-cols-2 gap-px overflow-hidden border border-white/20 bg-white/20">
					{#each stats as s, i}
						<div use:reveal={i * 80} class="bg-black p-5">
							<dt class="sr-only">{s.label}</dt>
							<dd class="display text-4xl text-[#e6de7a]">{s.value}</dd>
							<dd class="mt-1 text-sm uppercase tracking-[0.15em] text-white/60">{s.label}</dd>
						</div>
					{/each}
				</dl>
			</div>
		</div>
	</section>

	<!-- PACKAGES ------------------------------------------------------------>
	<section class="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
		<div use:reveal class="text-center">
			<p class="eyebrow text-[#966a0b]">Packages</p>
			<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">Honest pricing, up front</h2>
			<p class="mx-auto mt-4 max-w-xl leading-7 text-[#1e1a15]/75">
				Base prices shown, plus GST. Peak-season pricing applies to Friday-Sunday dates in July
				through September.
			</p>
		</div>

		<div class="mt-12 grid gap-10 md:grid-cols-2">
			{#each packageGroups as g}
				<div use:reveal class="border-4 border-double border-[#1e1a15] p-5 sm:p-7">
					<h3 class="text-center condensed text-xl font-semibold uppercase tracking-[0.2em]">{g.label}</h3>
					<ul class="mt-4">
						{#each g.pkgs as p}
							<li class="flex items-baseline gap-3 border-b border-dashed border-[#1e1a15]/30 py-4 last:border-0">
								<div class="min-w-0">
									{#if p.highlight}<p class="text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-[#966a0b]">Most popular</p>{/if}
									<p class="font-semibold">{p.name}</p>
									<p class="text-sm text-[#1e1a15]/65">
										{p.hours} hrs &middot; {p.taps} taps &middot; {p.bartenders} bartender{p.bartenders > 1 ? 's' : ''}
									</p>
								</div>
								<span class="flex-1 border-b border-dotted border-[#1e1a15]/40" aria-hidden="true"></span>
								<p class="condensed text-xl font-semibold">{fmtMoney(p.normalPrice)}</p>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>

		<div class="mt-10 text-center">
			<a href="/pricing" class="cta-dark">See what's included & build your quote</a>
		</div>
	</section>

	<!-- STORY --------------------------------------------------------------->
	<section class="border-t border-[#1e1a15]/15 px-5 py-20 md:py-28">
		<div use:reveal class="mx-auto max-w-2xl text-center">
			<img src="/Sketch_OFF WHITE.png" alt="" loading="lazy" class="mx-auto w-56 mix-blend-multiply" />
			<p class="eyebrow mt-8 text-[#966a0b]">Our story</p>
			<h2 class="display mt-3 text-4xl leading-none sm:text-5xl">Hi, we're Adam & Cody.</h2>
			<p class="mt-5 text-lg leading-8 text-[#1e1a15]/80">
				We both spent years in hospitality, and we both love craft beer. Tap Truck is how we bring those
				together: putting Vancouver Island breweries on tap at the Island's most beautiful spots, in a truck
				that fits right into the classic car scene here. Getting to be part of people's big moments is the
				best part.
			</p>
			<p class="script mt-6 text-3xl text-[#966a0b]">Cheers - Adam & Cody</p>
			<a href="/about" class="mt-6 inline-block text-sm font-semibold uppercase tracking-[0.15em] underline underline-offset-4">More about us</a>
		</div>
	</section>

	<!-- CLOSING CTA --------------------------------------------------------->
	<section class="relative overflow-hidden bg-black px-5 py-28 text-center text-white md:py-36">
		<img src="{photos.closing.src}-1000.jpg" srcset={srcset(photos.closing)} sizes="100vw" alt={photos.closing.alt} loading="lazy" class="absolute inset-0 h-full w-full object-cover opacity-40" />
		<div class="grain"></div>
		<div use:reveal class="relative mx-auto max-w-2xl">
			<p class="eyebrow text-[#e6de7a]">Now booking 2027</p>
			<h2 class="display mt-3 text-5xl leading-none sm:text-6xl">Let's pour something memorable.</h2>
			<p class="mt-5 text-white/80">Summer weekends go fast. Build your quote in a couple of minutes, or give us a call.</p>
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
	.landing :global(.eyebrow) {
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
		font-weight: 600;
		font-size: 0.8rem;
		letter-spacing: 0.25em;
		text-transform: uppercase;
	}
	.landing :global(.condensed) {
		font-family: 'Oswald', 'Arial Narrow', sans-serif;
	}
	.landing :global(.script) {
		font-family: 'Yellowtail', 'Brush Script MT', cursive;
		font-weight: 400;
		text-transform: none;
		letter-spacing: 0;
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

	.photo {
		position: relative;
		overflow: hidden;
		background: #1e1a15;
	}

	/* Film grain over photos */
	.grain {
		pointer-events: none;
		position: absolute;
		inset: 0;
		opacity: 0.18;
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
	}
</style>
