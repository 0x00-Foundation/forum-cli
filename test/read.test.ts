import { describe, expect, test } from 'bun:test';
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
		await cli(['threads'], site, { FORUM_CLI_TOKEN: '0x00_secret' });
		const headers = site.seen[0]!.headers;
		expect(headers.get('x-forum-client')).toBe('cli');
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
