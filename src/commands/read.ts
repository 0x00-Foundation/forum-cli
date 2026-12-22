import type { operations } from '../api/schema';
import { every, id, oneOf, page, required } from '../args';
import { call } from '../client';
import type { Command } from '../cli';
import { absolute, date, plain } from '../format';
import { articleLine, comments, more, rfcLine, threadLine } from '../render';

type ThreadQuery = NonNullable<operations['getThreads']['parameters']['query']>;
type SearchQuery = operations['getSearch']['parameters']['query'];
type RfcQuery = NonNullable<operations['getRfcs']['parameters']['query']>;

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
const RFC_STATUSES = every<NonNullable<RfcQuery['status']>>()([
	'draft',
	'discussion',
	'accepted',
	'rejected',
	'implemented',
	'withdrawn',
]);

export const readCommands: Command[] = [
	{
		name: 'boards',
		group: 'Reading',
		usage: '',
		summary: 'List boards',
		run: async ({ api, s, print }) => {
			const rows = await call(api.GET('/boards'));
			print(rows, (list) =>
				list.map(
					(b) =>
						`${s.accent(b.slug.padEnd(16))} ${s.bold(b.name)}  ${s.dim(`${b.thread_count} threads · ${b.article_count} articles`)}\n${' '.repeat(17)}${s.dim(b.description)}`,
				),
			);
		},
	},
	{
		name: 'board',
		group: 'Reading',
		usage: '<slug>',
		summary: 'A board: its introduction, topics and projects',
		run: async ({ api, args, s, print }) => {
			const r = await call(
				api.GET('/boards/{board}', { params: { path: { board: required(args[0], 'board slug') } } }),
			);
			print(r, ({ board, spaces, topics }) => [
				s.bold(board.name),
				s.dim(board.description),
				'',
				board.intro || s.dim('(no introduction)'),
				...(topics.length ? ['', `Topics: ${topics.map((t) => `#${t.slug}`).join(' ')}`] : []),
				...(spaces.length
					? [
							'',
							s.bold('Projects'),
							...spaces.map((p) => `  ${s.accent(p.slug.padEnd(20))} ${p.name}  ${s.dim(p.summary)}`),
						]
					: []),
			]);
		},
	},
	{
		name: 'topics',
		group: 'Reading',
		usage: '',
		summary: 'List topics',
		run: async ({ api, s, print }) => {
			const rows = await call(api.GET('/topics'));
			print(rows, (list) =>
				list.map(
					(t) =>
						`${s.accent(`#${t.slug}`.padEnd(20))} ${s.bold(t.name)}  ${s.dim(`${t.thread_count} threads · ${t.article_count} articles`)}`,
				),
			);
		},
	},
	{
		name: 'topic',
		group: 'Reading',
		usage: '<slug>',
		summary: 'What carries a topic',
		run: async ({ api, args, s, print }) => {
			const r = await call(api.GET('/topics/{slug}', { params: { path: { slug: required(args[0], 'topic slug') } } }));
			print(r, (p) => [
				s.bold(p.topic.name),
				s.dim(p.topic.description),
				...(p.boards.length ? ['', s.bold('Boards'), ...p.boards.map((b) => `  ${s.accent(b.slug)} ${b.name}`)] : []),
				...(p.articles.length ? ['', s.bold('Articles'), ...p.articles.map((a) => articleLine(s, a))] : []),
				...(p.threads.rows.length ? ['', s.bold('Threads'), ...p.threads.rows.map((t) => threadLine(s, t))] : []),
			]);
		},
	},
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
		name: 'thread',
		group: 'Reading',
		usage: '<id> [--page n]',
		summary: 'A thread and its comments',
		run: async ({ api, args, opts, s, print }) => {
			const n = id(args[0]);
			const [t, c] = await Promise.all([
				call(api.GET('/threads/{id}', { params: { path: { id: n } } })),
				call(
					api.GET('/{kind}/{id}/comments', {
						params: { path: { kind: 'threads', id: n }, query: { page: page(opts.page) } },
					}),
				),
			]);
			print({ ...t, comments: c }, ({ thread }) => [threadLine(s, thread), '', thread.body, ...comments(s, c)]);
		},
	},
	{
		name: 'articles',
		group: 'Reading',
		usage: '[--board b] [--topic t] [--user name] [--sort s] [--page n]',
		summary: 'List articles',
		run: async ({ api, opts, s, print }) => {
			const query = {
				board: opts.board,
				topic: opts.topic,
				user: opts.user,
				sort: oneOf(SORTS, opts.sort, '--sort'),
				page: page(opts.page),
			};
			const r = await call(api.GET('/articles', { params: { query } }));
			print(r, ({ rows, more: next }) => [...rows.map((a) => articleLine(s, a)), ...more(s, next)]);
		},
	},
	{
		name: 'article',
		group: 'Reading',
		usage: '<id> [--page n]',
		summary: 'An article and its comments',
		run: async ({ api, args, opts, s, print }) => {
			const n = id(args[0]);
			const a = await call(api.GET('/articles/{id}', { params: { path: { id: n } } }));
			const c = a.article.published
				? await call(
						api.GET('/{kind}/{id}/comments', {
							params: { path: { kind: 'articles', id: n }, query: { page: page(opts.page) } },
						}),
					)
				: null;
			print({ ...a, comments: c }, ({ article, boards }) => [
				articleLine(s, article),
				...(boards.length ? [s.dim(`in ${boards.map((b) => b.slug).join(', ')}`)] : []),
				...(article.summary ? ['', s.dim(article.summary)] : []),
				'',
				article.body,
				...(c ? comments(s, c) : []),
			]);
		},
	},
	{
		name: 'rfcs',
		group: 'Reading',
		usage: '[--status s] [--page n]',
		summary: 'List RFCs',
		run: async ({ api, opts, s, print }) => {
			const query = { status: oneOf(RFC_STATUSES, opts.status, '--status'), page: page(opts.page) };
			const r = await call(api.GET('/rfcs', { params: { query } }));
			print(r, ({ rows, more: next }) => [...rows.map((x) => rfcLine(s, x)), ...more(s, next)]);
		},
	},
	{
		name: 'rfc',
		group: 'Reading',
		usage: '<id> [--page n]',
		summary: 'An RFC, its history and comments',
		run: async ({ api, args, opts, s, print }) => {
			const n = id(args[0]);
			const [r, c] = await Promise.all([
				call(api.GET('/rfcs/{id}', { params: { path: { id: n } } })),
				call(
					api.GET('/{kind}/{id}/comments', {
						params: { path: { kind: 'rfcs', id: n }, query: { page: page(opts.page) } },
					}),
				),
			]);
			print({ ...r, comments: c }, ({ rfc, events }) => [
				`${s.accent(`RFC #${rfc.id}`)} ${s.warn(rfc.status)} ${s.bold(rfc.title)} ${s.dim(`${rfc.author ?? '?'} · ${date(rfc.created_at)} · v${rfc.version}`)}`,
				'',
				rfc.body,
				...(events.length
					? [
							'',
							s.bold('History'),
							...events.map(
								(e) =>
									`  ${s.dim(date(e.created_at))} ${e.previous} → ${e.status} ${s.dim(e.author ?? '?')}  ${e.note}`,
							),
						]
					: []),
				...comments(s, c),
			]);
		},
	},
	{
		name: 'user',
		group: 'Reading',
		usage: '<name>',
		summary: 'A member profile',
		run: async ({ api, args, s, print }) => {
			const p = await call(api.GET('/users/{name}', { params: { path: { name: required(args[0], 'name') } } }));
			print(p, ({ user, projects, articles, threads }) => [
				`${s.bold(user.name)} ${s.dim(`member since ${date(user.created_at)}${user.github_login ? ` · github.com/${user.github_login}` : ''}`)}`,
				...(projects.length
					? ['', s.bold('Projects'), ...projects.map((x) => `  ${s.accent(`${x.board_slug}/${x.slug}`)} ${x.name}`)]
					: []),
				...(articles.length ? ['', s.bold('Articles'), ...articles.map((a) => articleLine(s, a))] : []),
				...(threads.length ? ['', s.bold('Threads'), ...threads.map((t) => threadLine(s, t))] : []),
			]);
		},
	},
	{
		name: 'announcements',
		group: 'Reading',
		usage: '',
		summary: 'Site announcements',
		run: async ({ api, s, print }) => {
			const r = await call(api.GET('/announcements'));
			print(r, ({ rows }) =>
				rows.map((a) => `${s.bold(a.title)} ${s.dim(`${a.author ?? '?'} · ${date(a.created_at)}`)}\n${plain(a.html)}`),
			);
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
