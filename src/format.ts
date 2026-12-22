export interface Style {
	bold: (s: string) => string;
	dim: (s: string) => string;
	accent: (s: string) => string;
	warn: (s: string) => string;
}

export function style(color: boolean): Style {
	const paint = (code: number) => (s: string) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
	return { bold: paint(1), dim: paint(2), accent: paint(36), warn: paint(33) };
}

export const date = (ts: number | null | undefined) =>
	ts ? new Date(ts * 1000).toISOString().slice(0, 16).replace('T', ' ') : '-';

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'", '#x27': "'", nbsp: ' ' };

export function plain(html: string): string {
	return html
		.replace(/<br\s*\/?>/gi, '\n')
		.replace(/<\/(p|div|li|h\d|pre|blockquote)>/gi, '\n')
		.replace(/<li>/gi, '- ')
		.replace(/<[^>]+>/g, '')
		.replace(/&(#?\w+);/g, (m, e: string) => ENTITIES[e] ?? m)
		.replace(/\n{3,}/g, '\n\n')
		.trim();
}

export const absolute = (site: string, href: string) => (href.startsWith('/') ? `${site}${href}` : href);
