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
