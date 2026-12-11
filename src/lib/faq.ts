import {
	weddingPackages,
	privatePackages,
	findPackage,
	fmtMoney,
	FREE_KM,
	PER_KM_RATE,
	PEAK_MULTIPLIER
} from '$lib/pricing';

// Prices come from $lib/pricing so the FAQ never drifts from the quote builder.
const fromPrivate = fmtMoney(Math.min(...privatePackages.map((p) => p.normalPrice)));
const fromWedding = fmtMoney(Math.min(...weddingPackages.map((p) => p.normalPrice)));
const signature = findPackage('Tap Truck Signature') ?? weddingPackages[1];
const peakPct = Math.round((PEAK_MULTIPLIER - 1) * 100);
const link = (href: string, text: string) => `<a href="${href}" class="faq-link">${text}</a>`;

// Single source of truth for all FAQ content. The visible list and the
// FAQPage JSON-LD schema are both generated from this array.
export const faqGroups = [
	{
		group: 'The truck & our service',
		faqs: [
			{
				q: 'What is Tap Truck Vancouver Island?',
				a: 'Tap Truck is a mobile bar built into a restored 1932 Chevrolet. The back of the truck is a custom wood-panelled tap bar with four taps, and we bring it - with licensed bartenders - to weddings, private parties and corporate events across Vancouver Island and the Lower Mainland. It pours cocktails, craft beer, cider and non-alcoholic drinks, and it’s a genuine conversation piece guests love to gather around.'
			},
			{
				q: 'What areas do you serve?',
				a: `All of Vancouver Island - Victoria, Saanich, Langford, Oak Bay, Sidney, Sooke, the Cowichan Valley, Nanaimo, Parksville, Comox, Courtenay, Campbell River and everywhere in between - plus the Gulf Islands and the Lower Mainland. The first ${FREE_KM} km of travel from our Esquimalt base is included in every package; beyond that it’s $${PER_KM_RATE}/km one way. For Lower Mainland and Gulf Island events, the ferry fare for the truck is added to your quote.`
			},
			{
				q: 'What’s included in every package?',
				a: 'Full truck setup and breakdown, all tap equipment and dispensing hardware, ice and cooling for the kegs, bar tools, towels and serving essentials, a full side bar for service, licensed bartenders, and the first ' + FREE_KM + ' km of travel. Wedding packages also include bottled wine and bubbly service from the side bar.'
			},
			{
				q: 'Does the truck need power or water hookups?',
				a: 'No. The truck is fully self-contained, so there’s nothing to plug in and no water line needed. All your venue has to provide is a spot to park.'
			},
			{
				q: 'Can the truck come to a backyard, farm or private property?',
				a: 'Absolutely - backyards, farms, vineyards, beaches and barns all work. The truck just needs a safe, reasonably level spot it can drive to. Send us your venue details and we’ll confirm access before you book.'
			},
			{
				q: 'Are your bartenders licensed?',
				a: 'Yes. Every package includes licensed, professional bartenders who serve responsibly and keep the line moving. Larger events can add a second bartender to any package.'
			}
		]
	},
	{
		group: 'Drinks',
		faqs: [
			{
				q: 'Do you provide the alcohol?',
				a: 'No - our packages cover the truck, the taps and the people behind them, never the drinks. You buy exactly what you love at cost, with no bar markup. The person named on the Special Event Permit (if your event needs one) must be the one who buys the alcohol. Alcohol cost is always separate from your package.'
			},
			{
				q: 'What can go on tap?',
				a: 'Cocktails, craft beer, cider, kombucha, nitro cold brew, Italian sodas and other non-alcoholic options. Bubbly can go on tap too if you can source it in a keg. Wine isn\u2019t poured on tap - our wedding packages include bottled wine and bubbly service from the side bar instead. We love showcasing Vancouver Island breweries and producers, and we’re happy to point you to our favourites.'
			},
			{
				q: 'Can you pour bubbly on tap?',
				a: 'Yes, if you can get it in a keg. Kegged sparkling wine depends heavily on what suppliers have available, so it isn\u2019t always an option - but if you can source the kegs, we\u2019ll pour it. Otherwise, our wedding packages include bottled wine and bubbly service from the side bar.'
			},
			{
				q: 'How do cocktails on tap work?',
				a: 'Simply supply the spirits. We bring every other ingredient - mixers, syrups and fresh garnishes - mix your cocktails fresh on site before the festivities begin, then pour them straight from the tap. The Signature package includes one cocktail tap and the Premium includes two; any other package can add one.'
			},
			{
				q: 'How do kegs work?',
				a: 'Order your kegs from a brewery or liquor store and have them cold and ready to pour at the venue. We hook them up, balance the lines and pour every glass. Not sure what to order? Tell us your guest count and timeline and we’ll help you work out how much you need.'
			},
			{
				q: 'How much should I order?',
				a: 'A common rule of thumb is about one drink per guest per hour, adjusted for your crowd and how many drink options you’re offering. We’ll help you plan quantities once your date is booked, so you’re not left short or stuck with too much.'
			},
			{
				q: 'Do you provide glassware?',
				a: 'Glassware isn’t included in the packages, but we can arrange rentals and take care of it from start to finish - just ask and we’ll add it to your quote.'
			}
		]
	},
	{
		group: 'Pricing & booking',
		faqs: [
			{
				q: 'How much does it cost to hire the Tap Truck?',
				a: `Private event packages start at ${fromPrivate} + GST for up to 2 hours. Wedding packages start at ${fromWedding} + GST for up to 4 hours. Our most popular wedding package, the Tap Truck Signature, is ${fmtMoney(signature.normalPrice)} + GST and includes 6 hours, four taps, a cocktail tap and two licensed bartenders. See every price on our ${link('/pricing', 'pricing page')}.`
			},
			{
				q: 'What is peak season?',
				a: `Saturdays from July through September. Packages booked for those dates are ${peakPct}% higher. Every other day of the year - including Fridays and Sundays in summer - is our base price.`
			},
			{
				q: 'How do I book?',
				a: `Head to our ${link('/pricing', 'pricing & booking page')}, pick a package, choose your date and any add-ons, and you’ll see your exact price. Send the request with your details and we’ll get back to you within 24 hours to confirm availability.`
			},
			{
				q: 'How far in advance should I book?',
				a: 'As early as you can, especially for summer. Weekends from May through September fill up fast, and for weddings 6 to 12 months ahead is ideal.'
			},
			{
				q: 'Is there a deposit?',
				a: 'Yes - a 50% non-refundable deposit secures your date. The balance is due before your event, and all the details are laid out in your agreement.'
			}
		]
	},
	{
		group: 'Permits',
		faqs: [
			{
				q: 'Do I need a liquor permit?',
				a: 'Private events on private property generally don’t need a Special Event Permit (SEP). Events at public or commercial venues in BC do. If your event needs one, apply as early as possible - we recommend at least 4 weeks ahead.'
			},
			{
				q: 'Can you handle the Special Event Permit for us?',
				a: 'Yes. If you’d rather skip the paperwork, we can manage the SEP application on your behalf - one less thing to think about. Just mention it when you request your quote.'
			}
		]
	}
];
