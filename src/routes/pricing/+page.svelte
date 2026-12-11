<script lang="ts">
	import { slide } from 'svelte/transition';
	import { enhance } from '$app/forms';
	import { page } from '$app/stores';
	import Turnstile from '$lib/components/Turnstile.svelte';
	import { PUBLIC_TURNSTILE_SITE_KEY } from '$env/static/public';
	import {
		weddingPackages,
		privatePackages,
		PEAK_MULTIPLIER,
		FREE_KM,
		PER_KM_RATE,
		BARTENDER_RATE,
		TAP_LINE_RATE,
		COCKTAIL_RATE,
		peakOf,
		fmtMoney,
		isPeakDate,
		mileageFee,
		freshCalc,
		calcTotal
	} from '$lib/pricing';
	import type { CalcState, Package } from '$lib/pricing';
	import type { SubmitFunction } from '@sveltejs/kit';
	import {
		newQuoteId,
		trackQuoteStart,
		trackQuoteSubmit,
		leadSourceLabel,
		getAttribution
	} from '$lib/utils/analytics';

	let selected: 'wedding' | 'private' | null = 'wedding';
	let expandedPackage: string | null = null;
	let calcOpen: string | null = null;

	function togglePackage(name: string) {
		expandedPackage = expandedPackage === name ? null : name;
	}

	$: packages = selected === 'wedding' ? weddingPackages : selected === 'private' ? privatePackages : [];

	// Grouped by category, used for the crawler-readable block and schema.
	const packageGroups: { group: string; pkgs: Package[] }[] = [
		{ group: 'Wedding Packages', pkgs: weddingPackages },
		{ group: 'Private Event Packages', pkgs: privatePackages }
	];

	type AddOnItem = { label: string; detail: string; price?: number };
	type AddOnGroup =
		| { category: string; permitting?: false; note?: string; items: AddOnItem[] }
		| { category: string; permitting: true; description: string };

	const addOns: AddOnGroup[] = [
		{
			category: 'Time & Logistics',
			items: [
				{
					label: 'Additional service hours',
					detail: 'Need some more time? Tack it on - $200/hr on one-bartender packages, $400/hr on two-bartender packages.'
				},
				{
					label: 'Early setup / late breakdown',
					detail:
						'Logistics issue? No problem - we can set up and break down anytime before or after an event.'
				},
				{
					label: 'Travel outside Greater Victoria',
					detail: `First ${FREE_KM} km from our Esquimalt base is included. $${PER_KM_RATE}/km additional, one-way.`
				},
				{
					label: 'Is your event on the mainland?',
					detail: "No problem at all - we'll add the ferry fare for our vehicle to your quote."
				},
				{
					label: 'Additional bartender',
					detail: 'An additional bartender will keep the drinks flowing non-stop.',
					price: BARTENDER_RATE
				}
			]
		},
		{
			category: 'Beverages',
			note: 'You supply the beverages — these are the services we layer on top.',
			items: [
				{
					label: 'Extra tap line',
					detail: 'For your additional keg, cider, or kombucha (available on our 2-tap packages).',
					price: TAP_LINE_RATE
				},
				{
					label: 'Additional tap cocktail',
					detail: 'We build, pour, and garnish a prebatched cocktail from one of your taps, including custom cocktails to match your theme.',
					price: COCKTAIL_RATE
				},
				{
					label: 'Glassware',
					detail: 'Just let us know and we can take care of glassware rentals from start to finish.'
				}
			]
		},
		{
			category: 'Styling & Experience',
			items: [
				{ label: 'Custom drink menu signage', detail: 'Printed or chalkboard style' },
				{ label: 'Branded cup sleeves or napkins', detail: 'Minimum order applies' },
				{ label: 'Floral or greenery bar styling', detail: 'Coordinated with your florist' }
			]
		},
		{
			category: 'Permitting',
			permitting: true,
			description:
				"Don't want to deal with the paperwork? We've got it covered. If you'd prefer not to handle the liquor permitting for your event, we can manage the Special Event Permit (SEP) application on your behalf and use our names on the application - one less thing to worry about."
		}
	];

	// --- Price calculator + booking form state --------------------------------
	let calc: Record<string, CalcState> = {};
	let turnstileTokens: Record<string, string> = {};

	function ensureCalc(name: string) {
		if (!calc[name]) {
			calc[name] = freshCalc();
			calc = calc;
		}
	}

	function toggleCalc(name: string) {
		ensureCalc(name);
		calcOpen = calcOpen === name ? null : name;
		if (calcOpen) trackQuoteStart(name);
	}

	// Adds a quote ID + lead source to the submission, then fires the conversion
	// only once the server has accepted it (result = redirect to /thank-you).
	function quoteSubmit(pkg: Package): SubmitFunction {
		return ({ formData }) => {
			const quoteId = newQuoteId();
			const attribution = getAttribution();
			formData.set('quoteId', quoteId);
			formData.set('leadSource', leadSourceLabel());
			formData.set('landingPage', attribution.landing_page ?? '');
			formData.set('utmContent', attribution.utm_content ?? '');

			const email = String(formData.get('email') ?? '');
			const phone = String(formData.get('phone') ?? '');
			const state = calc[pkg.name];

			return async ({ result, update }) => {
				if (result.type === 'redirect') {
					trackQuoteSubmit({
						quoteId,
						total: state ? calcTotal(pkg, state) : pkg.normalPrice,
						packageName: pkg.name,
						eventDate: state?.date,
						email,
						phone
					});
				}
				await update();
			};
		};
	}
	// ----------------------------------------------------------------------------

	// schema.org structured data so AI/search can parse prices + inclusions.
	const offerSchema = {
		'@context': 'https://schema.org',
		'@type': 'Service',
		name: 'Tap Truck VI — Mobile Tap & Bar Service',
		serviceType: 'Mobile bartending and tap truck service',
		areaServed: 'Greater Victoria, Vancouver Island, BC',
		provider: {
			'@type': 'LocalBusiness',
			name: 'Tap Truck Vancouver Island Inc.',
			url: 'https://taptruckvi.ca'
		},
		hasOfferCatalog: {
			'@type': 'OfferCatalog',
			name: 'Event Packages',
			itemListElement: packageGroups.flatMap((g) =>
				g.pkgs.map((p) => ({
					'@type': 'Offer',
					name: p.name,
					description: `${p.snippet} Includes: ${p.items.join('; ')}. Peak-season rate (Saturdays, Jul-Sep): ${fmtMoney(peakOf(p.normalPrice))} + GST.`,
					category: g.group,
					price: p.normalPrice.toFixed(2),
					priceCurrency: 'CAD',
					eligibleRegion: 'Greater Victoria, BC',
					priceSpecification: {
						'@type': 'PriceSpecification',
						price: p.normalPrice.toFixed(2),
						priceCurrency: 'CAD',
						valueAddedTaxIncluded: false
					}
				}))
			)
		}
	};
</script>

<svelte:head>
	<title>Pricing & Booking | Tap Truck Vancouver Island</title>
	<meta
		name="description"
		content="Tap Truck VI pricing & booking: wedding packages from $1,600 and private event packages from $900 (+GST). Peak-season rates apply to Saturdays, July-September. Build your exact quote and request to book right on this page."
	/>
	<meta property="og:title" content="Pricing & Booking | Tap Truck Vancouver Island" />
	<meta property="og:description" content="Mobile bar packages for weddings and private events on Vancouver Island. Build your exact quote and request to book." />
	<meta property="og:image" content="https://taptruckvi.ca/landing/flowers-1800.jpg" />
	<link rel="canonical" href="https://taptruckvi.ca/pricing" />
	{@html `<script type="application/ld+json">${JSON.stringify(offerSchema)}<\/script>`}
</svelte:head>

<div class="vintage bg-[#f4f1ea] text-[#1e1a15]">
	<!-- Header -->
	<section class="relative overflow-hidden bg-black text-white">
		<img
			src="/landing/flowers-900.jpg"
			srcset="/landing/flowers-900.jpg 900w, /landing/flowers-1800.jpg 1800w"
			sizes="100vw"
			alt=""
			class="absolute inset-0 h-full w-full object-cover object-[50%_55%] opacity-45"
		/>
		<div class="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/40"></div>
		<div class="grain"></div>
		<div class="relative z-[2] mx-auto max-w-4xl px-5 pb-14 pt-36 text-center md:px-10 md:pb-16 md:pt-44">
			<p class="eyebrow text-[#e6de7a]">Pricing & booking</p>
			<h1 class="display mt-3 text-[clamp(2.25rem,11vw,3rem)] leading-none md:text-6xl lg:text-7xl">Choose your pour.</h1>
			<p class="script mt-3 text-3xl text-[#e6de7a]">Honest pricing, up front.</p>
			<p class="mx-auto mt-5 max-w-xl leading-7 text-white/80">
				Pick your event type, choose a package and build your exact quote - then request to book, all
				in one place.
			</p>
			<p class="mx-auto mt-3 max-w-xl text-sm leading-6 text-white/60">
				Prices + GST. First {FREE_KM} km of travel from Esquimalt included. Saturdays in July-September
				carry a {Math.round((PEAK_MULTIPLIER - 1) * 100)}% peak-season rate.
			</p>
		</div>
	</section>

	<section class="mx-auto max-w-7xl px-4 pb-20 pt-12 md:px-8 md:pt-16">
		<div class="sr-only">
			<h2>Tap Truck VI Pricing</h2>
			<p>
				Mobile tap truck and bartending service for weddings and private events
				across Greater Victoria and Vancouver Island, BC. Clients supply their own
				beverages; Tap Truck VI provides the truck, tap system, equipment, and
				licensed bartenders. Prices below are in Canadian dollars and exclude GST.
				The first {FREE_KM} km of travel from our Esquimalt base is included; ${PER_KM_RATE}/km
				one-way applies beyond that. Peak-season pricing (a {Math.round((PEAK_MULTIPLIER - 1) * 100)}%
				premium) applies to Saturday events, July through September.
			</p>
			{#each packageGroups as group}
				<h3>{group.group}</h3>
				<ul>
					{#each group.pkgs as pkg}
						<li>
							<strong>{pkg.name}</strong> — {fmtMoney(pkg.normalPrice)} + GST off-peak,
							{fmtMoney(peakOf(pkg.normalPrice))} + GST peak season. {pkg.snippet} Includes:
							{pkg.items.join('; ')}.
						</li>
					{/each}
				</ul>
			{/each}
			<h3>Add-ons and extras</h3>
			<ul>
				{#each addOns as group}
					{#if group.permitting}
						<li><strong>{group.category}:</strong> {group.description}</li>
					{:else}
						{#each group.items as item}
							<li>
								<strong>{item.label}</strong>{#if item.price} — {fmtMoney(item.price)}{/if}:
								{item.detail}
							</li>
						{/each}
					{/if}
				{/each}
			</ul>
		</div>

		<!-- Event type toggle -->
		<div id="choose-package" class="mx-auto grid max-w-3xl scroll-mt-28 gap-4 sm:grid-cols-2">
			{#each [
				{ key: 'wedding', tag: 'Grand & celebratory', title: 'Large events', body: 'Full-service packages for weddings, corporate events, festivals and other large gatherings.' },
				{ key: 'private', tag: 'Relaxed & intimate', title: 'Small events', body: 'Flexible options for backyard parties, birthdays, get-togethers and smaller celebrations.' }
			] as cat}
				<button
					type="button"
					aria-pressed={selected === cat.key}
					on:click={() => (selected = selected === cat.key ? null : (cat.key as 'wedding' | 'private'))}
					class="p-5 text-left transition md:p-6 {selected === cat.key
						? 'border-4 border-double border-[#1e1a15] bg-white'
						: 'border border-[#1e1a15]/25 bg-transparent hover:border-[#1e1a15]/60'}"
				>
					<div class="flex items-start justify-between gap-3">
						<div>
							<p class="eyebrow text-[#966a0b]">{cat.tag}</p>
							<h2 class="display mt-2 text-3xl leading-none">{cat.title}</h2>
							<p class="mt-3 text-sm leading-6 text-[#1e1a15]/70">{cat.body}</p>
						</div>
						<span class="mt-1 shrink-0 text-2xl leading-none text-[#966a0b] transition-transform duration-300 {selected === cat.key ? 'rotate-45' : ''}" aria-hidden="true">+</span>
					</div>
				</button>
			{/each}
		</div>

		<!-- Packages -->
		{#if selected}
			<div transition:slide={{ duration: 300 }} class="mt-12">
				<p class="section-label centered text-center">
					{selected === 'wedding' ? 'Large event packages' : 'Small event packages'}
				</p>

				<div class="mt-8 grid items-start gap-6 {selected === 'wedding' ? 'lg:grid-cols-3' : 'md:grid-cols-2 lg:mx-auto lg:max-w-4xl'}">
					{#each packages as pkg}
						<article class="relative flex min-w-0 flex-col self-start bg-white p-5 md:p-6 {pkg.highlight ? 'border-4 border-double border-[#1e1a15]' : 'border border-[#1e1a15]/25'}">
							{#if pkg.highlight}
								<span class="condensed absolute -top-3 left-5 bg-[#1e1a15] px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#e6de7a]">Most popular</span>
							{/if}

							<h3 class="script text-[2rem] leading-tight">{pkg.name}</h3>
							<p class="mt-1 text-sm leading-6 text-[#1e1a15]/65">{pkg.snippet}</p>

							<div class="mt-4 flex items-baseline gap-2 border-t border-dashed border-[#1e1a15]/30 pt-4">
								<p class="display text-4xl">{fmtMoney(pkg.normalPrice)}</p>
								<p class="text-sm text-[#1e1a15]/60">+ GST</p>
							</div>
							<p class="mt-1 text-xs text-[#1e1a15]/55">
								Peak season (Saturdays, Jul-Sep): {fmtMoney(peakOf(pkg.normalPrice))} + GST
							</p>

							<!-- Inclusions -->
							<button
								type="button"
								on:click={() => togglePackage(pkg.name)}
								aria-expanded={expandedPackage === pkg.name}
								class="condensed mt-5 flex w-full items-center justify-between border border-[#1e1a15]/25 px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] transition hover:border-[#1e1a15]"
							>
								<span>What's included</span>
								<span class="text-xl leading-none text-[#966a0b] transition-transform duration-300 {expandedPackage === pkg.name ? 'rotate-45' : ''}" aria-hidden="true">+</span>
							</button>

							{#if expandedPackage === pkg.name}
								<div transition:slide={{ duration: 250 }}>
									<ul class="mt-3 space-y-2 text-sm leading-6 text-[#1e1a15]/80">
										{#each pkg.items as item}
											<li class="flex gap-3">
												<span class="mt-0.5 shrink-0 text-[#966a0b]" aria-hidden="true">&#9670;</span>
												<span>{item}</span>
											</li>
										{/each}
									</ul>
								</div>
							{/if}

							<!-- Quote builder -->
							<button
								type="button"
								on:click={() => toggleCalc(pkg.name)}
								aria-expanded={calcOpen === pkg.name}
								class="condensed mt-3 flex w-full items-center justify-between bg-[#1e1a15] px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-[#f4f1ea] transition hover:bg-[#966a0b]"
							>
								<span>Build my quote & book</span>
								<span class="text-xl leading-none transition-transform duration-300 {calcOpen === pkg.name ? 'rotate-45' : ''}" aria-hidden="true">+</span>
							</button>

							{#if calcOpen === pkg.name && calc[pkg.name]}
								<div transition:slide={{ duration: 250 }} class="mt-4 min-w-0 space-y-5 border border-[#1e1a15]/15 bg-[#f4f1ea] p-4">
									<div class="min-w-0">
										<label class="condensed text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1a15]/65" for="date-{pkg.name}">Event date</label>
										<input
											id="date-{pkg.name}"
											type="date"
											bind:value={calc[pkg.name].date}
											class="mt-1 block min-w-0 max-w-full appearance-none w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none"
										/>
										{#if !calc[pkg.name].date}
											<p class="mt-1 text-xs text-[#1e1a15]/55">
												Saturdays in July-September are peak season: {fmtMoney(peakOf(pkg.normalPrice))} instead of {fmtMoney(pkg.normalPrice)}.
											</p>
										{:else}
											<p class="mt-1 text-xs {isPeakDate(calc[pkg.name].date) ? 'font-semibold text-[#966a0b]' : 'text-[#1e1a15]/55'}">
												{isPeakDate(calc[pkg.name].date)
													? `Peak season date: package is ${fmtMoney(peakOf(pkg.normalPrice))} (Saturdays, Jul-Sep)`
													: `Off-peak date: package is ${fmtMoney(pkg.normalPrice)}`}
											</p>
										{/if}
									</div>

									{#if pkg.taps === 2}
										<div>
											<label class="condensed text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1a15]/65" for="taps-{pkg.name}">Extra tap lines ({fmtMoney(TAP_LINE_RATE)} each)</label>
											<select id="taps-{pkg.name}" bind:value={calc[pkg.name].extraTaps} class="mt-1 w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none">
												<option value={0}>None (2 taps)</option>
												<option value={1}>+1 (3 taps)</option>
												<option value={2}>+2 (4 taps)</option>
											</select>
										</div>
									{/if}

									<div class="grid grid-cols-2 gap-3">
										<div>
											<label class="condensed text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1a15]/65" for="hours-{pkg.name}">Extra hours ({fmtMoney(pkg.hourRate)}/hr)</label>
											<select id="hours-{pkg.name}" bind:value={calc[pkg.name].extraHours} class="mt-1 w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none">
												{#each [0, 1, 2, 3, 4, 5] as n}
													<option value={n}>{n === 0 ? 'None' : n}</option>
												{/each}
											</select>
										</div>
										<fieldset>
											<legend class="condensed text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1a15]/65">Extra bartender</legend>
											<div class="mt-1.5 space-y-1.5 text-sm">
												<label class="flex items-center gap-2">
													<input type="radio" name="bartenders-{pkg.name}" value={0} bind:group={calc[pkg.name].extraBartenders} class="h-4 w-4 accent-[#1e1a15]" />
													None
												</label>
												<label class="flex items-center gap-2">
													<input type="radio" name="bartenders-{pkg.name}" value={1} bind:group={calc[pkg.name].extraBartenders} class="h-4 w-4 accent-[#1e1a15]" />
													+1 ({fmtMoney(BARTENDER_RATE)})
												</label>
											</div>
										</fieldset>
									</div>

									{#if pkg.name !== 'Tap Truck Premium'}
										<label class="flex items-center gap-2 text-sm">
											<input type="checkbox" bind:checked={calc[pkg.name].cocktail} class="h-4 w-4 accent-[#1e1a15]" />
											Add a prebatched cocktail tap ({fmtMoney(COCKTAIL_RATE)})
										</label>
									{/if}

									<div>
										<div class="flex items-center justify-between condensed text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1a15]/65">
											<label for="km-{pkg.name}">Distance from Esquimalt</label>
											<span>{calc[pkg.name].km} km</span>
										</div>
										<input id="km-{pkg.name}" type="range" min="0" max="500" step="5" bind:value={calc[pkg.name].km} class="mt-2 w-full accent-[#1e1a15]" />
										<p class="mt-1 text-xs text-[#1e1a15]/55">
											First {FREE_KM} km included.
											{#if calc[pkg.name].km > FREE_KM}
												{fmtMoney(mileageFee(calc[pkg.name].km))} travel fee ({calc[pkg.name].km - FREE_KM} km beyond the free zone at ${PER_KM_RATE}/km).
											{:else}
												No travel fee at this distance.
											{/if}
										</p>
									</div>

									<div class="bg-[#1e1a15] px-4 py-4 text-center text-[#f4f1ea]">
										<p class="eyebrow text-[#e6de7a]">Your estimated price</p>
										<p class="display mt-1 text-4xl">
											{fmtMoney(calcTotal(pkg, calc[pkg.name]))} <span class="text-sm font-normal normal-case text-[#f4f1ea]/60">+ GST</span>
										</p>
									</div>

									<!-- Booking request form: submits the package + calculator selections
									     straight to our booking inbox. The server recomputes the total
									     itself rather than trusting the hidden fields below. -->
									<form method="POST" use:enhance={quoteSubmit(pkg)} class="space-y-3 border-t border-[#1e1a15]/15 pt-4">
										<input type="hidden" name="packageName" value={pkg.name} />
										<input type="hidden" name="date" value={calc[pkg.name].date} />
										<input type="hidden" name="extraTaps" value={calc[pkg.name].extraTaps} />
										<input type="hidden" name="extraHours" value={calc[pkg.name].extraHours} />
										<input type="hidden" name="extraBartenders" value={calc[pkg.name].extraBartenders} />
										<input type="hidden" name="cocktail" value={calc[pkg.name].cocktail ? 'yes' : 'no'} />
										<input type="hidden" name="km" value={calc[pkg.name].km} />
										<input type="hidden" name="cf-turnstile-response" value={turnstileTokens[pkg.name] ?? ''} />

										<!-- Honeypot - left empty by real visitors, hidden from view -->
										<div class="hidden" aria-hidden="true">
											<label>
												Company
												<input type="text" name="company" tabindex="-1" autocomplete="off" />
											</label>
										</div>

										<p class="condensed text-xs font-semibold uppercase tracking-[0.15em] text-[#1e1a15]/65">Your details</p>
										<input type="text" name="name" placeholder="Full name" autocomplete="name" required class="w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none" />
										<input type="email" name="email" placeholder="Email" autocomplete="email" required class="w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none" />
										<input type="tel" name="phone" placeholder="Phone (optional)" autocomplete="tel" class="w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none" />
										<input type="text" name="location" placeholder="Event location / venue (optional)" class="w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none" />
										<textarea name="details" placeholder="Anything else we should know? (optional)" rows="2" class="w-full border border-[#1e1a15]/25 bg-white px-3 py-2.5 text-sm focus:border-[#966a0b] focus:outline-none"></textarea>

										<Turnstile siteKey={PUBLIC_TURNSTILE_SITE_KEY} bind:token={turnstileTokens[pkg.name]} />

										{#if $page.form?.packageName === pkg.name && $page.form?.message}
											<p class="text-sm font-medium text-red-700">{$page.form.message}</p>
										{/if}

										<button type="submit" class="cta-dark w-full">Submit request</button>
									</form>
								</div>
							{/if}
						</article>
					{/each}
				</div>
			</div>
		{/if}

		<!-- Add-ons - always visible -->
		<div class="mt-20">
			<div class="text-center">
				<p class="section-label centered">Customize your experience</p>
				<h2 class="display text-4xl leading-none md:text-5xl">Add-ons & extras</h2>
				<p class="mx-auto mt-4 max-w-xl leading-7 text-[#1e1a15]/70">
					Mix and match across packages to build the bar you have in mind. Priced add-ons can be added
					right in your quote; everything else we'll quote for you.
				</p>
			</div>

			<div class="mt-10 grid gap-px border border-[#1e1a15]/25 bg-[#1e1a15]/25 sm:grid-cols-2 lg:grid-cols-4">
				{#each addOns as group}
					<div class="bg-[#f4f1ea] p-6">
						<p class="eyebrow text-[#966a0b]">{group.category}</p>
						{#if group.permitting}
							<p class="mt-4 text-sm leading-6 text-[#1e1a15]/75">{group.description}</p>
						{:else}
							{#if group.note}
								<p class="mt-3 text-xs italic leading-5 text-[#1e1a15]/55">{group.note}</p>
							{/if}
							<ul class="mt-4 space-y-4">
								{#each group.items as item}
									<li class="border-b border-dashed border-[#1e1a15]/20 pb-4 last:border-0 last:pb-0">
										<p class="flex items-baseline justify-between gap-3 text-sm font-semibold">
											<span>{item.label}</span>
											{#if item.price}<span class="condensed shrink-0 text-[#966a0b]">{fmtMoney(item.price)}</span>{/if}
										</p>
										<p class="mt-1 text-xs leading-5 text-[#1e1a15]/65">{item.detail}</p>
									</li>
								{/each}
							</ul>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Dry hire reminder -->
	<section class="chapter-dark px-5 py-16 text-center md:py-20">
		<p class="eyebrow text-[#e6de7a]">You bring the drinks. We bring the bar.</p>
		<h2 class="display mt-3 text-4xl leading-none md:text-5xl">No bar markup. Ever.</h2>
		<p class="mx-auto mt-4 max-w-xl leading-7 text-[#f4f1ea]/75">
			You buy your drinks at cost - we bring the 1932 truck, the taps and the bartenders. Questions about
			kegs, cocktails or permits? <a href="/faq" class="text-[#e6de7a] underline underline-offset-4">Read the FAQ</a> or call
			<a href="tel:+12505892665" data-track-location="pricing_cta" class="text-[#e6de7a] underline underline-offset-4">250-589-2665</a>.
		</p>
	</section>
</div>
