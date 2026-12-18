// Cloudflare Pages Function for "/" only (the home page).
//
// index.html is one static file for every language, so its <head> always says
// canonical = "/" and lang="en". Google reads the canonical from the HTML it
// downloads, so /?lang=de, /?lang=fr and /?lang=ja were treated as copies of
// the English home page ("Alternate page with proper canonical tag") and their
// hreflang tags were ignored. This rewrites the <head> on the server so each
// ?lang= variant names itself as canonical, in its own language.
import { T } from '../public/script.js';

const ORIGIN = 'https://candle-calculator.com';
const SERVER_LANGS = ['de', 'fr', 'ja']; // en is the default page, nothing to change

export async function onRequestGet(context) {
    const response = await context.next();
    const lang = new URL(context.request.url).searchParams.get('lang');
    const type = response.headers.get('content-type') || '';
    if (!SERVER_LANGS.includes(lang) || !type.includes('text/html')) return response;
    return localize(response, lang, HTMLRewriter);
}

export function localize(response, lang, Rewriter) {
    const url = `${ORIGIN}/?lang=${lang}`;
    const tr = T[lang];
    return new Rewriter()
        .on('html', { element: (el) => el.setAttribute('lang', lang) })
        .on('link[rel="canonical"]', { element: (el) => el.setAttribute('href', url) })
        .on('meta[property="og:url"]', { element: (el) => el.setAttribute('content', url) })
        .on('title', { element: (el) => el.setInnerContent(tr.title) })
        .on('meta[name="description"]', { element: (el) => el.setAttribute('content', tr.metaDesc) })
        .transform(response);
}
