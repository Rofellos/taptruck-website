<script lang="ts">
	import { reveal } from '$lib/actions/reveal';

	const img = (name: string) => ({
		src: `/landing/${name}-900.jpg`,
		srcset: `/landing/${name}-900.jpg 900w, /landing/${name}-1800.jpg 1800w`
	});

	const values = [
		{
			title: 'Beautifully simple',
			text: 'Designed to serve beautifully. The truck keeps drinks flowing fast and effortlessly, while doubling as a standout feature your guests can’t help but gather around.'
		},
		{
			title: 'Full service',
			text: 'Let us handle the mess so you can enjoy your event. We take care of the bar from setup to cleanup and everything in between.'
		},
		{
			title: 'Island-driven',
			text: 'We support Island-made products wherever we can. Tell us what you like and we’ll happily show you the best of what the Island has to offer.'
		}
	];
</script>

<svelte:head>
	<title>About Tap Truck VI | Vintage Mobile Bar Vancouver Island</title>
	<meta
		name="description"
		content="Meet Adam and Cody, the team behind Tap Truck Vancouver Island - a vintage 1932 mobile bar tap truck serving weddings, private events, and corporate functions across Victoria BC and Vancouver Island."
	/>
	<meta property="og:title" content="About Tap Truck VI | Vintage Mobile Bar Vancouver Island" />
	<meta property="og:description" content="The story behind Vancouver Island's favourite vintage tap truck mobile bar." />
	<meta property="og:image" content="https://taptruckvi.ca/landing/owners-1800.jpg" />
	<link rel="canonical" href="https://taptruckvi.ca/about" />
</svelte:head>

<div class="vintage bg-[#f4f1ea] text-[#1e1a15]">
	<!-- OUR STORY ----------------------------------------------------------->
	<section class="chapter">
		<figure class="chapter-photo">
			<img
				src={img('owners').src}
				srcset={img('owners').srcset}
				sizes="(min-width: 1024px) 50vw, 100vw"
				alt="Adam and Cody smiling behind the Tap Truck side bar"
				fetchpriority="high"
				class="object-[50%_62%]"
			/>
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h1 class="display caption-title">Hi, we're<br />Adam & Cody.</h1>
				<p class="caption-line">Two hospitality lifers with a soft spot for craft beer and old trucks.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">Our story</p>
			<p class="lead">
				We started Tap Truck with one simple idea: create something people genuinely remember.
			</p>
			<div class="mt-5 space-y-5 leading-8 text-[#1e1a15]/80">
				<p>
					We both spent years in hospitality, and getting to be part of people's big moments is still
					our favourite part. After moving to Vancouver Island, we fell in love with the community, the
					events, the craft scene and the lifestyle here - and wanted to build something that brought
					all of it together.
				</p>
				<p>
					Today, Tap Truck puts Island breweries on tap at the Island's most beautiful spots, in a
					truck that fits right into the classic car scene here. A standout vintage truck, quality
					drinks, and an experience guests instantly connect with.
				</p>
			</div>
			<p class="script mt-6 text-3xl text-[#966a0b]">Cheers - Adam & Cody</p>
		</div>
	</section>

	<!-- MORE THAN A BAR ----------------------------------------------------->
	<section class="chapter border-t border-[#1e1a15]/15 lg:[&>figure]:order-2">
		<figure class="chapter-photo">
			<img
				src={img('magnolia').src}
				srcset={img('magnolia').srcset}
				sizes="(min-width: 1024px) 50vw, 100vw"
				alt="The restored 1932 Chevy tap truck parked on the grass under a blossoming magnolia tree"
				loading="lazy"
				class="object-[74%_60%] lg:object-[48%_62%]"
			/>
			<div class="grain"></div>
			<figcaption class="chapter-caption">
				<h2 class="display caption-title">More than<br />a bar setup.</h2>
				<p class="caption-line">A 1932 classic that steals the show.</p>
			</figcaption>
		</figure>
		<div class="chapter-body">
			<p class="section-label">What we do</p>
			<p class="lead">
				Tap Truck brings a one-of-a-kind mobile bar to weddings, private parties, corporate events and
				celebrations across Vancouver Island.
			</p>
			<div class="mt-5 space-y-5 leading-8 text-[#1e1a15]/80">
				<p>
					At the centre of it all is our restored 1932 truck - a statement piece that pours great drinks
					and instantly lifts the atmosphere of any event.
				</p>
				<p>
					From cocktails and local craft beer on tap to bottled wine and bubbly from the side bar, we help
					create an experience that feels seamless, memorable and uniquely yours.
				</p>
			</div>
		</div>
	</section>

	<!-- WHAT WE BELIEVE ----------------------------------------------------->
	<section class="chapter-dark px-5 py-16 md:px-10 md:py-20 lg:py-28">
		<div class="mx-auto max-w-6xl">
			<div use:reveal class="grid gap-10 lg:grid-cols-2 lg:gap-16">
				<div>
					<p class="section-label">Built for great events</p>
					<p class="text-lg leading-8 text-[#f4f1ea]/80">
						Service should feel polished, easy and stress-free from the first pour to the last. That
						means thoughtful setup, professional service, smooth flow, and a bar your guests talk about
						long after the night ends.
					</p>
				</div>
				<div>
					<p class="section-label">Proudly Vancouver Island</p>
					<p class="text-lg leading-8 text-[#f4f1ea]/80">
						The Island is home, and supporting the local community matters to us. We love showcasing
						the incredible craft beverage scene here, from local breweries to Island-made favourites.
					</p>
				</div>
			</div>

			<ul class="ruled ruled-light mt-14 grid md:grid-cols-3">
				{#each values as v, i}
					<li use:reveal={i * 100} class="bg-[#1e1a15] p-6 lg:p-8">
						<p class="display text-4xl text-[#e6de7a]">0{i + 1}</p>
						<h3 class="condensed mt-3 text-xl font-semibold uppercase tracking-wide">{v.title}</h3>
						<p class="mt-2 leading-7 text-[#f4f1ea]/75">{v.text}</p>
					</li>
				{/each}
			</ul>
		</div>
	</section>

	<!-- CLOSING CTA --------------------------------------------------------->
	<section class="relative overflow-hidden bg-black px-5 py-28 text-center text-white md:py-32 lg:py-40">
		<img
			src={img('front').src}
			srcset={img('front').srcset}
			sizes="100vw"
			alt="The 1932 Chevy tap truck parked in a barn, Tap Truck lettering on the door"
			loading="lazy"
			class="absolute inset-0 h-full w-full object-cover object-[65%_60%] opacity-55"
		/>
		<div class="absolute inset-0 bg-black/40"></div>
		<div class="grain"></div>
		<div use:reveal class="relative z-[2] mx-auto max-w-2xl">
			<p class="eyebrow text-[#e6de7a]">Weddings &middot; Parties &middot; Corporate</p>
			<h2 class="display mt-3 text-[clamp(2.25rem,11vw,3rem)] leading-none lg:text-6xl">Let's make it one to remember.</h2>
			<p class="mt-5 text-white/80">
				Elevated, approachable and memorable - built for events where atmosphere matters.
			</p>
			<div class="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
				<a href="/pricing" class="cta-light">View pricing & book</a>
				<a href="tel:+12505892665" data-track-location="about_cta" class="cta-ghost">Call 250-589-2665</a>
			</div>
		</div>
	</section>
</div>
