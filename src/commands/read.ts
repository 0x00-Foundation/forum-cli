import type { components, operations } from '../api/schema';
import { every, oneOf, page, required } from '../args';
import { call } from '../client';
import type { Command } from '../cli';
import { absolute, date, plain, type Style } from '../format';

type ThreadRow = components['schemas']['ThreadRow'];
type ThreadQuery = NonNullable<operations['getThreads']['parameters']['query']>;
type SearchQuery = operations['getSearch']['parameters']['query'];

const SORTS = every<NonNullable<ThreadQuery['sort']>>()(['active', 'new', 'top-week', 'top-month', 'top-all']);
const SEARCH_TYPES = every<NonNullable<SearchQuery['type']>>()([
	'all',
	'docs',
	'articles',
	'threads',
	'rfcs',
	'comments',
	'members',
]);
const LANGS = every<NonNullable<SearchQuery['lang']>>()(['en', 'zh-CN']);

export function threadLine(s: Style, t: ThreadRow): string {
	const flags = `${t.pinned ? s.warn('[pinned] ') : ''}${t.locked ? s.warn('[locked] ') : ''}`;
	const where = t.space_slug ? `${t.board_slug}/${t.space_slug}` : t.board_slug;
	const meta = `${where} · ${t.author ?? '?'} · ${t.comment_count} comments · ${date(t.last_post_at)}`;
	return `${s.accent(`#${t.id}`.padEnd(7))} ${flags}${s.bold(t.title)}\n        ${s.dim(meta)}`;
}

export const more = (s: Style, more: boolean) => (more ? [s.dim('more: --page n')] : []);

export const readCommands: Command[] = [
	{
		name: 'threads',
		group: 'Reading',
		usage: '[--board b] [--space s] [--topic t] [--sort s] [--unsolved] [--page n]',
		summary: 'List threads',
		run: async ({ api, opts, s, print }) => {
			const query = {
				board: opts.board,
				space: opts.space,
				topic: opts.topic,
				sort: oneOf(SORTS, opts.sort, '--sort'),
				view: opts.unsolved ? ('unsolved' as const) : undefined,
				page: page(opts.page),
			};
			const r = await call(api.GET('/threads', { params: { query } }));
			print(r, ({ rows, more: next }) => [...rows.map((t) => threadLine(s, t)), ...more(s, next)]);
		},
	},
	{
		name: 'search',
		group: 'Reading',
		usage: '<query> [--type t] [--lang l] [--page n]',
		summary: 'Search threads, articles, RFCs, comments, docs and members',
		run: async ({ api, args, opts, s, site, print }) => {
			const query = {
				q: required(args.join(' ').trim(), 'search query'),
				type: oneOf(SEARCH_TYPES, opts.type, '--type'),
				lang: oneOf(LANGS, opts.lang, '--lang'),
				page: page(opts.page),
			};
			const r = await call(api.GET('/search', { params: { query } }));
			print(r, ({ hits, members, more: next }) => [
				...hits.map(
					(h) =>
						`${s.accent(h.kind.padEnd(8))} ${s.bold(h.title)}\n         ${s.dim(absolute(site, h.href))}\n         ${plain(h.snippet)}`,
				),
				...members.map((m) => `${s.accent('member'.padEnd(8))} ${s.bold(m.name)}${m.bio ? `  ${s.dim(m.bio)}` : ''}`),
				...(hits.length || members.length ? [] : [s.dim('Nothing found.')]),
				...more(s, next),
			]);
		},
	},
];
