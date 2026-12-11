<script lang="ts">
import { trackEvent } from '$lib/utils/analytics';

	let email = '';
	let status: 'idle' | 'loading' | 'success' | 'error' = 'idle';
	let message = '';

	async function submitNewsletter(event: SubmitEvent) {
		event.preventDefault();

		status = 'loading';
		message = '';

		const formData = new FormData();
		formData.set('email', email);
		formData.set('company', '');

		try {
			const response = await fetch('/newsletter', {
				method: 'POST',
				body: formData
			});

			const result = await response.json();

			if (!response.ok || !result.ok) {
				status = 'error';
				message = result.error ?? 'Something went wrong.';
				return;
			}

			status = 'success';
			message = result.message ?? 'Thanks — you’re on the list.';
			email = '';

			trackEvent('newsletter_signup', {
				event_category: 'engagement',
				event_label: 'footer_newsletter'
			});
		} catch (error) {
			status = 'error';
			message = 'Network error. Please try again.';
		}
	}
</script>

<footer class="vintage relative overflow-hidden bg-[#1e1a15] text-[#f4f1ea]">
	<div class="grain"></div>
	<div class="relative z-[2] mx-auto max-w-6xl px-5 pb-10 pt-14 md:px-10 md:pt-16 lg:pb-12">
		<!-- Brand + CTA -->
		<div class="flex flex-col gap-6 border-b border-[#f4f1ea]/15 pb-10 md:flex-row md:items-end md:justify-between">
			<div>
				<a href="/" class="inline-block" aria-label="Tap Truck Vancouver Island - home">
					<img src="/nav logo bw.svg" alt="Tap Truck Vancouver Island" class="h-16 w-auto" loading="lazy" />
				</a>
				<p class="script mt-3 text-2xl text-[#e6de7a]">You bring the drinks - we bring the bar.</p>
				<p class="mt-2 max-w-sm text-sm leading-6 text-[#f4f1ea]/65">
					A restored 1932 Chevy tap truck for weddings, private parties and corporate events across
					Victoria and Vancouver Island.
				</p>
			</div>
			<a href="/pricing" class="cta-light self-start md:self-auto">Build your quote</a>
		</div>

		<!-- Columns -->
		<div class="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.4fr] [&>*]:min-w-0">
			<nav aria-label="Footer">
				<p class="eyebrow text-[#e6de7a]">Explore</p>
				<ul class="mt-4 space-y-2.5 text-sm">
					<li><a class="footer-link" href="/">Home</a></li>
					<li><a class="footer-link" href="/about">About us</a></li>
					<li><a class="footer-link" href="/pricing">Pricing & booking</a></li>
					<li><a class="footer-link" href="/faq">FAQ</a></li>
					<li><a class="footer-link" href="/contact">Contact</a></li>
				</ul>
			</nav>

			<div>
				<p class="eyebrow text-[#e6de7a]">Contact</p>
				<ul class="mt-4 space-y-2.5 text-sm">
					<li><a class="footer-link" href="tel:+12505892665" data-track-location="footer">(250) 589-2665</a></li>
					<li><a class="footer-link" href="mailto:info@taptruckvi.ca">info@taptruckvi.ca</a></li>
					<li class="text-[#f4f1ea]/65">Based in Esquimalt, serving all of Vancouver Island</li>
				</ul>
			</div>

			<div>
				<p class="eyebrow text-[#e6de7a]">Follow along</p>
				<a
					href="https://instagram.com/taptruckvi"
					target="_blank"
					rel="noopener noreferrer"
					class="footer-link mt-4 inline-flex items-center gap-3 text-sm"
				>
					<svg class="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
						<path d="M7.75 2C4.678 2 2 4.678 2 7.75v8.5C2 19.322 4.678 22 7.75 22h8.5C19.322 22 22 19.322 22 16.25v-8.5C22 4.678 19.322 2 16.25 2h-8.5zm0 2h8.5C18.216 4 20 5.784 20 7.75v8.5c0 1.966-1.784 3.75-3.75 3.75h-8.5C5.784 20 4 18.216 4 16.25v-8.5C4 5.784 5.784 4 7.75 4zm8.75 1.5a.75.75 0 100 1.5.75.75 0 000-1.5zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
					</svg>
					<span>@taptruckvi</span>
				</a>
			</div>

			<div>
				<p class="eyebrow text-[#e6de7a]">Newsletter</p>
				<p class="mt-4 text-sm leading-6 text-[#f4f1ea]/65">Event ideas, new taps and the odd giveaway. No spam.</p>
				<form class="mt-3 flex" on:submit={submitNewsletter}>
					<input type="text" name="company" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
					<label for="footer-email" class="sr-only">Email address</label>
					<input
						id="footer-email"
						type="email"
						bind:value={email}
						required
						placeholder="you@example.com"
						class="w-full min-w-0 flex-1 border border-[#f4f1ea]/30 bg-transparent px-3 py-2.5 text-sm text-[#f4f1ea] placeholder:text-[#f4f1ea]/40 focus:border-[#e6de7a] focus:outline-none"
					/>
					<button
						type="submit"
						class="condensed shrink-0 bg-[#e6de7a] px-4 text-sm font-semibold uppercase tracking-[0.12em] text-[#1e1a15] transition hover:bg-[#f4f1ea] disabled:opacity-60"
						disabled={status === 'loading'}
					>
						{status === 'loading' ? '...' : 'Sign up'}
					</button>
				</form>
				{#if status !== 'idle'}
					<p class="mt-2 text-xs {status === 'success' ? 'text-[#e6de7a]' : 'text-red-300'}" role="status">{message}</p>
				{/if}
			</div>
		</div>

		<!-- Bottom bar -->
		<div class="flex flex-col gap-3 border-t border-[#f4f1ea]/15 pt-6 text-xs text-[#f4f1ea]/55 sm:flex-row sm:items-center sm:justify-between">
			<p>&copy; {new Date().getFullYear()} Tap Truck Vancouver Island Inc.</p>
			<a class="footer-link" href="/privacy">Privacy policy</a>
		</div>
	</div>
</footer>

<style>
	.footer-link {
		color: rgb(244 241 234 / 0.85);
		transition: color 200ms ease;
	}
	.footer-link:hover {
		color: #e6de7a;
	}
</style>
