// Central tracking for GA4, Google Ads and Meta Pixel.
// The tags themselves load in src/app.html; this file only sends events.

export const GA4_ID = 'G-ELR58BTS7E';
export const GOOGLE_ADS_ID = 'AW-18063905165';
const ADS_QUOTE_SUBMITTED = `${GOOGLE_ADS_ID}/0NvNCPTEi8QdEI2jxaVD`;
const ADS_PHONE_CALL_CLICK = `${GOOGLE_ADS_ID}/LMI3CO6RjMQdEI2jxaVD`;

const ATTR_KEY = 'tt_attribution';
const QUOTE_START_KEY = 'tt_quote_started';
const URL_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'];

const isBrowser = () => typeof window !== 'undefined';

function gtag(...args: unknown[]) {
	if (isBrowser() && window.gtag) window.gtag(...args);
}

function fbq(...args: unknown[]) {
	if (isBrowser() && window.fbq) window.fbq(...args);
}

/** GA4-only event (existing helper, used by the footer, giveaway popup etc.). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
	gtag('event', name, { ...params, send_to: GA4_ID });
}

// --- Attribution ---------------------------------------------------------------

/**
 * Run once on first page load. Saves UTM tags / click IDs so the lead source
 * survives people browsing a few pages before they quote. A newer tagged visit
 * replaces an older one.
 */
export function captureAttribution() {
	if (!isBrowser()) return;
	try {
		const url = new URL(window.location.href);
		const found: Record<string, string> = {};
		for (const p of URL_PARAMS) {
			const v = url.searchParams.get(p);
			if (v) found[p] = v.slice(0, 200);
		}
		const ref = document.referrer;
		const external = !!ref && !ref.includes(window.location.hostname);
		const stamp = { landing_page: url.pathname, captured_at: new Date().toISOString() };

		if (Object.keys(found).length) {
			localStorage.setItem(ATTR_KEY, JSON.stringify({ ...found, ...stamp }));
		} else if (external && !localStorage.getItem(ATTR_KEY)) {
			localStorage.setItem(ATTR_KEY, JSON.stringify({ referrer: ref.slice(0, 200), ...stamp }));
		}
	} catch {
		/* storage blocked: tracking still works, just without a saved source */
	}
}

export function getAttribution(): Record<string, string> {
	if (!isBrowser()) return {};
	try {
		return JSON.parse(localStorage.getItem(ATTR_KEY) || '{}');
	} catch {
		return {};
	}
}

/** Readable source, e.g. "facebook / paid_social / leadform", "google ads", "direct". */
export function leadSourceLabel(): string {
	const a = getAttribution();
	if (a.utm_source) return [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(' / ');
	if (a.gclid) return 'google ads';
	if (a.fbclid) return 'facebook / instagram (untagged link)';
	if (a.referrer) {
		try {
			return new URL(a.referrer).hostname;
		} catch {
			return a.referrer;
		}
	}
	return 'direct / unknown';
}

// --- Quote builder ---------------------------------------------------------------

export function newQuoteId(): string {
	return `Q-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`.toUpperCase();
}

/** Someone opened the quote builder. Fires once per browser session. */
export function trackQuoteStart(packageName: string) {
	if (!isBrowser()) return;
	try {
		if (sessionStorage.getItem(QUOTE_START_KEY)) return;
		sessionStorage.setItem(QUOTE_START_KEY, '1');
	} catch {
		/* ignore */
	}
	trackEvent('quote_start', { quote_package: packageName, lead_source: leadSourceLabel() });
}

/** Google wants phone numbers in E.164 (+12505551234). Returns undefined if unsure. */
function toE164(phone: string): string | undefined {
	const digits = phone.replace(/\D/g, '');
	if (digits.length === 10) return `+1${digits}`;
	if (digits.length === 11 && digits.startsWith('1')) return `+${digits}`;
	return undefined;
}

export interface QuoteSubmit {
	quoteId: string;
	total: number; // CAD, before GST
	packageName: string;
	eventDate?: string;
	email?: string;
	phone?: string;
}

/**
 * The main conversion. Call only after the server accepted the quote.
 * - GA4: generate_lead (mark as key event in GA4)
 * - Google Ads: "Quote Submitted" with value + enhanced conversions
 * - Meta: custom event QuoteSubmitted (kept separate from instant-form "Lead")
 */
export function trackQuoteSubmit(q: QuoteSubmit) {
	const value = Math.round(q.total * 100) / 100;
	const source = leadSourceLabel();

	// Enhanced conversions: gtag hashes these before sending.
	const userData: Record<string, string> = {};
	if (q.email) userData.email = q.email.trim().toLowerCase();
	const phone = q.phone ? toE164(q.phone) : undefined;
	if (phone) userData.phone_number = phone;
	if (Object.keys(userData).length) gtag('set', 'user_data', userData);

	gtag('event', 'generate_lead', {
		send_to: GA4_ID,
		value,
		currency: 'CAD',
		transaction_id: q.quoteId,
		quote_package: q.packageName,
		quote_event_date: q.eventDate ?? '',
		lead_source: source
	});

	gtag('event', 'conversion', {
		send_to: ADS_QUOTE_SUBMITTED,
		value,
		currency: 'CAD',
		transaction_id: q.quoteId
	});

	fbq(
		'trackCustom',
		'QuoteSubmitted',
		{ value, currency: 'CAD', content_name: q.packageName },
		{ eventID: q.quoteId }
	);
}

/** Any tap on a tel: link. Wired up globally in +layout.svelte. */
export function trackPhoneClick(location: string) {
	trackEvent('call_click', { link_location: location, lead_source: leadSourceLabel() });
	gtag('event', 'conversion', { send_to: ADS_PHONE_CALL_CLICK, value: 1, currency: 'CAD' });
	fbq('track', 'Contact');
}
