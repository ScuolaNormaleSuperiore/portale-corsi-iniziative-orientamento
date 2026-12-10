import DOMPurify from 'isomorphic-dompurify';

export function sanitize(message: string): string {
	return DOMPurify?.sanitize(message, { ALLOWED_TAGS: ['#text'] }) || '';
}

export function sanitizeFormattedMessage(message: string): string {
	return (
		DOMPurify?.sanitize(message, {
			ALLOWED_TAGS: [
				'p',
				'br',
				'b',
				'i',
				'u',
				's',
				'a',
				'code',
				'pre',
				'ul',
				'ol',
				'li',
				'blockquote',
				'h1',
				'h2',
				'h3',
				'h4',
				'h5',
				'h6',
				'strong',
			],
			FORBID_TAGS: ['style', 'script'],
			FORBID_ATTR: ['style', 'script'],
		}) || ''
	);
}

// Testo semplice per l'anteprima letta dagli screen reader (etichetta sr-only del fumetto):
// niente tag HTML né sintassi markdown, altrimenti VoiceOver legge "asterisco asterisco".
// Il fumetto visibile continua a rendere il markdown con react-markdown.
export function toPlainText(message: string): string {
	if (!message) return '';
	const text = DOMPurify?.sanitize(message, { RETURN_DOM: true })?.textContent || '';
	return text
		.replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1') // immagini ![alt](url)
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // link [testo](url)
		.replace(/^[ \t]{0,3}#{1,6}[ \t]+/gm, '') // titoli
		.replace(/^[ \t]*>[ \t]?/gm, '') // citazioni
		.replace(/^[ \t]*[-+*][ \t]+/gm, '') // punti elenco
		.replace(/`+/g, '') // codice
		.replace(/~~/g, '') // barrato
		.replace(/\*+/g, '') // grassetto e corsivo con asterischi
		.replace(/(^|[^\p{L}\p{N}])_{1,2}([^_\n]+?)_{1,2}(?![\p{L}\p{N}])/gu, '$1$2') // grassetto e corsivo con underscore
		.replace(/\s+/g, ' ')
		.trim();
}
