import type { components } from './api/schema';
import { absolute, date, plain, type Style } from './format';

type S = components['schemas'];

const topics = (s: Style, list: S['TopicRef'][]) =>
	list.length ? ` ${s.dim(list.map((t) => `#${t.slug}`).join(' '))}` : '';

const tag = (s: Style, id: string) => s.accent(id.padEnd(7));

export function threadLine(s: Style, t: S['ThreadRow']): string {
	const flags = `${t.pinned ? s.warn('[pinned] ') : ''}${t.locked ? s.warn('[locked] ') : ''}`;
	const where = t.space_slug ? `${t.board_slug}/${t.space_slug}` : t.board_slug;
	const meta = `${where} · ${t.author ?? '?'} · ${t.comment_count} comments · ${date(t.last_post_at)}`;
	return `${tag(s, `#${t.id}`)} ${flags}${s.bold(t.title)}${topics(s, t.topics)}\n        ${s.dim(meta)}`;
}

export function articleLine(s: Style, a: S['ArticleRow']): string {
	const flags = `${a.pinned ? s.warn('[pinned] ') : ''}${a.published ? '' : s.warn('[draft] ')}`;
	const meta = `${a.author ?? '?'} · ${a.comment_count} comments · ${date(a.published_at ?? a.updated_at)}`;
	return `${tag(s, `#${a.id}`)} ${flags}${s.bold(a.title)}${topics(s, a.topics)}\n        ${s.dim(meta)}`;
}

export function rfcLine(s: Style, r: S['RfcRow']): string {
	const meta = `${r.author ?? '?'} · v${r.version} · ${r.comment_count} comments`;
	return `${tag(s, `#${r.id}`)} ${s.warn(r.status.padEnd(12))} ${s.bold(r.title)} ${s.dim(meta)}`;
}

function comment(s: Style, c: S['RenderedComment'], indent: string): string {
	const to = c.reply_to_name ? s.dim(` → ${c.reply_to_name}`) : '';
	const head = `${s.accent(`c${c.id}`)} ${s.bold(c.author ?? '?')}${to} ${s.dim(date(c.created_at))}${c.edited_at ? s.dim(' (edited)') : ''}`;
	const body = c.deleted ? s.dim('[deleted]') : plain(c.html);
	return [head, ...body.split('\n')].map((line) => indent + line).join('\n');
}

export function comments(s: Style, list: S['Comments']): string[] {
	const blocks = list.rows.map((c) => [comment(s, c, ''), ...c.replies.map((r) => comment(s, r, '    '))].join('\n\n'));
	return ['', s.dim(`── ${list.total} comments ──`), ...(blocks.length ? ['', blocks.join('\n\n')] : [])];
}

export const forumPath = (path: string) => (path.startsWith('/blog/') ? path : `/forum${path}`);

export const forumUrl = (site: string, path: string) => absolute(site, forumPath(path));

export function noticeLine(s: Style, site: string, n: S['Notice']): string {
	const mark = n.read ? ' ' : s.warn('*');
	const who = n.actor ? `${n.actor}${n.count > 1 ? ` +${n.count - 1}` : ''}` : '';
	return `${mark} ${tag(s, String(n.id))} ${s.bold(n.title)} ${s.dim(`${n.type}${who ? ` · ${who}` : ''} · ${date(n.updated_at)}`)}\n          ${s.dim(forumUrl(site, n.path))}`;
}

export const more = (s: Style, next: boolean) => (next ? [s.dim('more: --page n')] : []);
