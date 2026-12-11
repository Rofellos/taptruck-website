// /llms.txt - a plain-text summary of the business for AI assistants
// (see llmstxt.org). Prices and FAQs are pulled from the same sources the
// site uses, so this never goes out of date.
import {
	weddingPackages,
	privatePackages,
	fmtMoney,
	peakOf,
	FREE_KM,
	PER_KM_RATE,
	PEAK_MULTIPLIER,
	BARTENDER_RATE,
	TAP_LINE_RATE,
	COCKTAIL_RATE
} from '$lib/pricing';
import { faqGroups } from '$lib/faq';

export const prerender = true;

const strip = (html: string) => html.replace(/<[^>]+>/g, '');

export function GET() {
	const pkgLine = (p: (typeof weddingPackages)[number]) =>
		`- ${p.name}: ${fmtMoney(p.normalPrice)} + GST (peak ${fmtMoney(peakOf(p.normalPrice))}). ${p.snippet} Includes: ${p.items.join('; ')}.`;

	const body = `# Tap Truck Vancouver Island

> Mobile bar service built into a restored 1932 Chevrolet tap truck, for weddings, private parties and corporate events across Victoria, BC, all of Vancouver Island, the Gulf Islands and the Lower Mainland. Dry hire: clients supply the drinks; Tap Truck provides the truck, four taps, equipment and licensed bartenders.

- Phone: (250) 589-2665
- Email: info@taptruckvi.ca
- Based in: Esquimalt, BC, Canada
- Instagram: https://www.instagram.com/taptruckvi
- Fully self-contained: no power or water hookups needed.
- Pours cocktails on tap (client supplies spirits; Tap Truck brings mixers, syrups and garnishes and mixes on site), craft beer, cider, nitro cold brew, Italian sodas and non-alcoholic options.
- Wine is not served on tap. Wedding packages include bottled wine and bubbly service from the side bar. Bubbly can be poured on tap only if the client can source kegged sparkling wine (supplier-dependent).

## Pages

- [Home](https://taptruckvi.ca/): what the service is and how it works
- [Pricing & booking](https://taptruckvi.ca/pricing): all packages, add-ons and the online quote builder
- [About](https://taptruckvi.ca/about): the owners, Adam and Cody, and the truck
- [FAQ](https://taptruckvi.ca/faq): kegs, cocktails, permits, travel, deposits

## Pricing (CAD, plus GST)

Base prices shown. Peak season (Saturdays, July-September) is ${Math.round((PEAK_MULTIPLIER - 1) * 100)}% higher. The first ${FREE_KM} km of travel from Esquimalt is included; beyond that $${PER_KM_RATE}/km one way. Ferry fare for the truck is added for mainland events.

### Wedding packages
${weddingPackages.map(pkgLine).join('\n')}

### Private event packages
${privatePackages.map(pkgLine).join('\n')}

### Add-ons
- Extra hour: one-bartender packages ${fmtMoney(privatePackages[0].hourRate)}/hr, two-bartender packages ${fmtMoney(weddingPackages[weddingPackages.length - 1].hourRate)}/hr
- Extra bartender (max 1): ${fmtMoney(BARTENDER_RATE)}
- Extra tap line (2-tap packages): ${fmtMoney(TAP_LINE_RATE)} each
- Prebatched cocktail tap: ${fmtMoney(COCKTAIL_RATE)}
- Quoted on request: glassware rentals, early setup / late breakdown, drink menu signage, branded cup sleeves or napkins, floral bar styling, Special Event Permit handled for the client

## FAQ

${faqGroups
	.flatMap((g) => g.faqs)
	.map((f) => `### ${f.q}\n${strip(f.a)}`)
	.join('\n\n')}
`;
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
