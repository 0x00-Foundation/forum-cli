import type { components } from '../src/api/schema';

type S = components['schemas'];

export const thread: S['ThreadRow'] = {
	id: 12,
	board_slug: 'tech',
	board_name: 'Tech',
	space_slug: null,
	space_name: null,
	user_id: 3,
	title: 'Bump allocation versus free lists',
	cover: null,
	created_at: 1_797_800_000,
	last_post_at: 1_797_900_000,
	comment_count: 3,
	pinned: 0,
	locked: 0,
	kind: 'discussion',
	accepted_comment_id: null,
	author: 'ada',
	author_avatar: null,
	last_author: 'ada',
	topics: [],
	excerpt: 'Which allocator wins for short-lived objects?',
	participants: [],
};

export const threads: S['Threads'] = { rows: [thread], more: true };

export const search: S['Search'] = {
	hits: [
		{
			kind: 'thread',
			title: 'GC <b>tuning</b>',
			snippet: 'about <mark>gc</mark> &amp; more',
			href: '/forum/t/12',
			localized: true,
		},
	],
	members: [{ name: 'ada', avatar_url: null, bio: 'Runtime hacker' }],
	more: false,
};

const T0 = 1_797_800_000;
const rights: S['CommentRights'] = { comment: true, moderate: false, editAny: false, maxDepth: null };
const signals: S['Signals'] = { upvotes: 2, thanks: 0, upvoted: false, thanked: false, bookmarked: false };
const topic: S['TopicRef'] = { slug: 'gc', name: 'Garbage collection' };

export const user: S['User'] = {
	id: 3,
	email: 'ada@example.com',
	name: 'ada',
	avatar_url: null,
	banned: 0,
	created_at: T0,
	totp_enabled: 0,
	github_id: null,
	github_login: 'ada',
	unread_notifications: 2,
	notify_upvotes: 1,
	notify_email: 0,
};

export const session = (u: S['User'] | null = user): S['Session'] => ({
	user: u,
	turnstileSiteKey: '',
	githubEnabled: true,
});

export const board: S['Board'] = {
	id: 1,
	slug: 'tech',
	name: 'Tech',
	description: 'Runtimes and tools',
	cover: null,
	position: 0,
	kind: 0,
	owner_policies: [],
	thread_count: 4,
	article_count: 2,
	space_count: 1,
};

export const boardPage: S['BoardPage'] = {
	board: { ...board, intro: 'Talk shop.', intro_html: '<p>Talk shop.</p>' },
	spaces: [
		{
			id: 1,
			board_id: 1,
			slug: 'acdev',
			name: 'acdev',
			summary: 'The emulator',
			repo_url: null,
			homepage: null,
			position: 0,
			created_at: T0,
			thread_count: 1,
			owners: [],
		},
	],
	topics: [topic],
};

export const topics: S['TopicCounts'][] = [
	{ id: 1, ...topic, description: 'Collectors', board_count: 1, thread_count: 1, article_count: 1 },
];

export const articleRow: S['ArticleRow'] = {
	id: 7,
	user_id: 3,
	title: 'Notes on arenas',
	summary: 'Why arenas',
	cover: null,
	published: 1,
	created_at: T0,
	updated_at: T0,
	published_at: T0,
	featured_at: null,
	comment_count: 1,
	locked: 0,
	author: 'ada',
	author_avatar: null,
	project: 'acdev',
	series: 'Memory',
	series_id: 4,
	series_order: 2,
	topics: [topic],
};

export const topicPage: S['TopicPage'] = {
	topic: { id: 1, ...topic, description: 'Collectors' },
	boards: [{ slug: 'tech', name: 'Tech', description: '' }],
	articles: [articleRow],
	threads: { rows: [thread], more: false },
};

export const articles: S['Articles'] = { rows: [articleRow], more: false };

export const comments: S['Comments'] = {
	rows: [
		{
			id: 40,
			target_kind: 0,
			target_id: 12,
			parent_id: null,
			root_id: null,
			depth: 0,
			user_id: 4,
			created_at: T0,
			edited_at: null,
			deleted: 0,
			reply_count: 1,
			author: 'lin',
			author_avatar: null,
			author_role: 0,
			reply_to_name: null,
			html: '<p>Arenas, every time.</p>',
			replies: [
				{
					id: 41,
					target_kind: 0,
					target_id: 12,
					parent_id: 40,
					root_id: 40,
					depth: 1,
					user_id: 3,
					created_at: T0,
					edited_at: null,
					deleted: 0,
					reply_count: 0,
					author: 'ada',
					author_avatar: null,
					author_role: 0,
					reply_to_name: 'lin',
					html: '<p>Agreed.</p>',
				},
			],
		},
	],
	total: 2,
	page: 1,
	order: 'top',
};

export const threadPage: S['Thread'] = {
	thread: { ...thread, board_id: 1, space_id: null, body: 'Which allocator wins?', html: '', edited_at: null },
	rights,
	accepted: null,
	authorMaintainer: false,
	canAccept: false,
	signals,
	watch: null,
};

export const articlePage = (published = 1): S['Article'] => ({
	article: { ...articleRow, published, body: 'Arenas free in bulk.', html: '', toc: [] },
	parts: [],
	author: { bio: '', website: null, maintainer: [] },
	boards: [{ slug: 'tech', name: 'Tech', pinned: 0 }],
	publishable: [],
	canEdit: true,
	canFeature: false,
	rights,
	signals,
	watch: null,
	seriesWatch: null,
});

export const rfcRow: S['RfcRow'] = {
	id: 5,
	status: 'discussion',
	version: 2,
	updated_at: T0,
	title: 'Scoped tokens',
	project: null,
	user_id: 3,
	author: 'ada',
	created_at: T0,
	comment_count: 0,
};

export const rfcs: S['Rfcs'] = { rows: [rfcRow], more: false };

export const rfcPage: S['Rfc'] = {
	rfc: { ...rfcRow, body: 'Tokens carry scopes.', author_avatar: null, edited_at: null, locked: 0, html: '' },
	events: [
		{ id: 1, status: 'discussion', previous: 'draft', note: 'Open for comments', author: 'ada', created_at: T0 },
	],
	rights,
	signals,
	watch: null,
};

export const profile: S['Profile'] = {
	user: { name: 'ada', avatar_url: null, role: 0, created_at: T0, github_login: 'ada' },
	threads: [thread],
	articles: [articleRow],
	comments: [],
	projects: [{ slug: 'acdev', name: 'acdev', summary: '', board_slug: 'tech' }],
	creator: { bio: '', website: null, maintainer: [] },
	pins: [],
	subscribed: false,
};

export const announcements: S['Announcements'] = {
	rows: [{ id: 1, title: 'Welcome', html: '<p>Hello &amp; welcome</p>', author: 'ada', created_at: T0 }],
};

export const notifications: S['Notifications'] = {
	rows: [
		{
			id: 9,
			type: 'reply',
			target_kind: 0,
			target_id: 12,
			comment_id: 40,
			actor: 'lin',
			actor_avatar: null,
			detail: '',
			count: 2,
			title: 'Bump allocation versus free lists',
			path: '/t/12#c40',
			updated_at: T0,
			read: false,
		},
	],
	filter: 'unread',
	unread: 1,
	more: false,
};

export const drafts: S['Drafts'] = { articles: [{ ...articleRow, published: 0 }], rfcs: [] };

export const ticket: S['Ticket'] = {
	id: 3,
	user_id: 3,
	title: 'Cannot upload',
	body: 'The upload fails.',
	status: 'open',
	assignee_id: null,
	version: 4,
	created_at: T0,
	updated_at: T0,
	author: 'ada',
	assignee: null,
};

export const ticketPage: S['TicketPage'] = {
	ticket,
	messages: [{ id: 1, kind: 'reply', body: 'Looking into it.', previous: null, author: 'lin', created_at: T0 }],
	more: false,
	staff: false,
	agents: [],
};

export const ok: S['Ok'] = { ok: true };

export const access: S['Access'] = {
	scope: 'site:root:main',
	groups: [
		{
			id: 4,
			board_id: null,
			space_id: null,
			space_slug: null,
			space_name: null,
			builtin: null,
			name: 'Helpers',
			description: '',
			scope: 'site:root:main',
			bindings: [{ id: 9, policy: 'board:role:moderator', resource: 'forum:board:tech' }],
			members: [{ name: 'lin', avatar_url: null }],
		},
	],
	spaces: [],
};

export const token = (scopes: S['AccessTokenInfo']['scopes'], fixed = false): S['AccessTokenInfo'] => ({
	id: 5,
	name: 'agent',
	scopes,
	client: 'CLI',
	created_at: T0,
	last_used_at: T0,
	expires_at: T0 + 7 * 86400,
	fixed_expiry: fixed,
	staff: scopes.some((s) => s === 'moderate' || s === 'admin'),
});
