import { describe, expect, test } from 'bun:test';
import { EXIT_STATUS } from '../src/errors';
import * as f from './fixtures';
import { search, threads } from './fixtures';
import { cli, mockSite } from './mock';

describe('threads', () => {
	test('lists threads as JSON, passing filters the contract declares', async () => {
		const site = mockSite({ 'GET /threads': () => threads });
		const r = await cli(['threads', '--board', 'tech', '--sort', 'new', '--unsolved', '--page', '2', '--json'], site);
		expect(r.status).toBe(0);
		expect(r.json()).toEqual(threads);
		const q = site.seen[0]!.query;
		expect(Object.fromEntries(q)).toEqual({ board: 'tech', sort: 'new', view: 'unsolved', page: '2' });
	});

	test('prints a line per thread and a hint for more', async () => {
		const r = await cli(['threads'], mockSite({ 'GET /threads': () => threads }));
		expect(r.stdout).toContain('#12');
		expect(r.stdout).toContain('Bump allocation versus free lists');
		expect(r.stdout).toContain('tech · ada · 3 comments');
		expect(r.stdout).toContain('more: --page n');
	});

	test('identifies itself to the site as the CLI', async () => {
		const site = mockSite({ 'GET /threads': () => threads });
		await cli(['threads'], site, { env: { FORUM_CLI_TOKEN: '0x00_secret' } });
		const headers = site.seen[0]!.headers;
		expect(headers.get('x-forum-client')).toMatch(/^cli 0x00-forum\/\d+\.\d+\.\d+$/);
		expect(headers.get('authorization')).toBe('Bearer 0x00_secret');
		expect(headers.get('user-agent')).toMatch(/^0x00-forum\//);
	});
});

describe('search', () => {
	test('searches with the whole query and prints JSON', async () => {
		const site = mockSite({ 'GET /search': () => search });
		const r = await cli(['search', 'gc', 'tuning', '--type', 'threads', '--json'], site);
		expect(r.status).toBe(0);
		expect(r.json()).toEqual(search);
		expect(site.seen[0]!.query.get('q')).toBe('gc tuning');
	});

	test('prints hits with absolute links and plain snippets', async () => {
		const r = await cli(['search', 'gc'], mockSite({ 'GET /search': () => search }));
		expect(r.stdout).toContain('https://forum.test/forum/t/12');
		expect(r.stdout).toContain('about gc & more');
		expect(r.stdout).toContain('Runtime hacker');
	});
});

describe('reading', () => {
	const site = () =>
		mockSite({
			'GET /boards': () => [f.board],
			'GET /boards/{board}': () => f.boardPage,
			'GET /topics': () => f.topics,
			'GET /topics/{slug}': () => f.topicPage,
			'GET /threads/{id}': () => f.threadPage,
			'GET /articles': () => f.articles,
			'GET /articles/{id}': ({ params }) => f.articlePage(params.id === '8' ? 0 : 1),
			'GET /rfcs': () => f.rfcs,
			'GET /rfcs/{id}': () => f.rfcPage,
			'GET /{kind}/{id}/comments': () => f.comments,
			'GET /users/{name}': () => f.profile,
			'GET /announcements': () => f.announcements,
		});

	test.each([
		[['boards'], 'GET /boards', 'Runtimes and tools'],
		[['board', 'tech'], 'GET /boards/tech', 'Talk shop.'],
		[['topics'], 'GET /topics', '#gc'],
		[['topic', 'gc'], 'GET /topics/gc', 'Notes on arenas'],
		[['articles', '--user', 'ada', '--sort', 'new'], 'GET /articles', 'Notes on arenas'],
		[['rfcs', '--status', 'discussion'], 'GET /rfcs', 'Scoped tokens'],
		[['user', 'ada'], 'GET /users/ada', 'tech/acdev'],
		[['announcements'], 'GET /announcements', 'Hello & welcome'],
	])('%p calls %s and prints it', async (argv, call, text) => {
		const s = site();
		const r = await cli(argv, s);
		expect(r.status).toBe(0);
		expect(`${s.seen[0]!.method} ${s.seen[0]!.path}`).toBe(call);
		expect(r.stdout).toContain(text);
		const j = await cli([...argv, '--json'], site());
		expect(j.status).toBe(0);
	});

	test('thread shows the body and nested comments, and --json carries both', async () => {
		const s = site();
		const r = await cli(['thread', '#12', '--page', '2'], s);
		expect(r.stdout).toContain('Which allocator wins?');
		expect(r.stdout).toContain('── 2 comments ──');
		expect(r.stdout).toContain('    c41 ada → lin');
		expect(s.seen.map((x) => x.path).sort()).toEqual(['/threads/12', '/threads/12/comments']);
		const j = (await cli(['thread', '12', '--json'], site())).json<{ comments: unknown; thread: unknown }>();
		expect(j.comments).toEqual(f.comments);
	});

	test('article loads comments only when published', async () => {
		const s = site();
		await cli(['article', '8'], s);
		expect(s.seen.map((x) => x.path)).toEqual(['/articles/8']);
		const r = await cli(['article', '7'], site());
		expect(r.stdout).toContain('in tech');
		expect(r.stdout).toContain('Arenas, every time.');
	});

	test('rfc shows its history', async () => {
		const r = await cli(['rfc', '5'], site());
		expect(r.stdout).toContain('draft → discussion');
		expect(r.stdout).toContain('Tokens carry scopes.');
	});

	test('rejects values the contract does not allow', async () => {
		const r = await cli(['rfcs', '--status', 'open', '--json'], site());
		expect(r.status).toBe(EXIT_STATUS.usage);
		expect(r.json()).toMatchObject({ code: 'USAGE' });
	});
});
