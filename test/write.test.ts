import { describe, expect, test } from 'bun:test';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { EXIT_STATUS } from '../src/errors';
import * as f from './fixtures';
import { cli, mockSite } from './mock';

const created = { id: 21 };

describe('threads', () => {
	test('post sends the thread with its body from standard input', async () => {
		const site = mockSite({ 'POST /threads': () => created });
		const argv = ['post', '-b', 'tech', '-t', 'Arenas?', '--kind', 'question', '--topics', 'gc, alloc', '--json'];
		const r = await cli(argv, site, { stdin: 'Which is faster?' });
		expect(site.seen[0]!.body).toEqual({
			board: 'tech',
			title: 'Arenas?',
			body: 'Which is faster?',
			kind: 'question',
			topics: ['gc', 'alloc'],
		});
		expect(r.json()).toEqual({ id: 21, url: 'https://forum.test/forum/t/21' });
	});

	test('post without a body is a usage error and sends nothing', async () => {
		const site = mockSite({});
		const r = await cli(['post', '-b', 'tech', '-t', 'x', '--json'], site);
		expect(r.status).toBe(EXIT_STATUS.usage);
		expect(site.seen).toEqual([]);
	});

	test('edit-thread keeps what is left out', async () => {
		const site = mockSite({ 'GET /threads/{id}': () => f.threadPage, 'PATCH /threads/{id}': () => f.ok });
		await cli(['edit-thread', '12', '--title', 'Arenas win'], site);
		expect(site.seen[1]!.body).toEqual({
			title: 'Arenas win',
			body: 'Which allocator wins?',
			kind: 'discussion',
			topics: [],
		});
	});

	test.each([
		[['delete-thread', '12'], 'DELETE /threads/12', undefined],
		[['mod', '12', 'lock'], 'POST /threads/12/moderate', { action: 'lock' }],
		[['accept', '12', 'c40'], 'POST /threads/12/accepted', { comment: 40 }],
		[['accept', '12', 'none'], 'POST /threads/12/accepted', { comment: null }],
		[['publish', '7', 'tech'], 'PUT /articles/7/boards/tech', undefined],
		[['unpublish', '7', 'tech'], 'DELETE /articles/7/boards/tech', undefined],
		[['delete-article', '7'], 'DELETE /articles/7', undefined],
		[['delete-comment', 'c40'], 'DELETE /comments/40', undefined],
	])('%p sends %s', async (argv, call, body) => {
		const [method, path] = call.split(' ');
		const template = path!.replace(/\/\d+/g, '/{id}').replace(/\/tech$/, '/{board}');
		const site = mockSite({ [`${method} ${template}`]: () => f.ok });
		const r = await cli([...argv, '--json'], site);
		expect(r.status).toBe(0);
		expect(`${site.seen[0]!.method} ${site.seen[0]!.path}`).toBe(call);
		expect(site.seen[0]!.body).toEqual(body);
		expect(r.json()).toEqual(f.ok);
	});

	test('mod refuses an action the contract does not have', async () => {
		const r = await cli(['mod', '12', 'ban', '--json'], mockSite({}));
		expect(r.status).toBe(EXIT_STATUS.usage);
	});
});

describe('articles', () => {
	test('write publishes by default', async () => {
		const site = mockSite({ 'POST /articles': () => created });
		const r = await cli(['write', '-t', 'Arenas', '--body', '# Arenas', '--project', 'acdev'], site);
		expect(site.seen[0]!.body).toEqual({
			title: 'Arenas',
			summary: '',
			body: '# Arenas',
			project: 'acdev',
			published: true,
		});
		expect(r.stdout).toContain('Published #21: https://forum.test/forum/a/21');
	});

	test('write --draft saves it unpublished, with the body from a file', async () => {
		const file = join(mkdtempSync(join(tmpdir(), 'forum-cli-')), 'post.md');
		writeFileSync(file, 'From a file');
		const site = mockSite({ 'POST /articles': () => created });
		const r = await cli(['write', '-t', 'Arenas', '-f', file, '--draft'], site);
		expect(site.seen[0]!.body).toMatchObject({ body: 'From a file', published: false });
		expect(r.stdout).toContain('Saved draft #21');
	});

	test('edit-article keeps project, series and state unless told otherwise', async () => {
		const site = mockSite({ 'GET /articles/{id}': () => f.articlePage(), 'PATCH /articles/{id}': () => f.ok });
		await cli(['edit-article', '7', '--draft'], site);
		expect(site.seen[1]!.body).toEqual({
			title: 'Notes on arenas',
			summary: 'Why arenas',
			body: 'Arenas free in bulk.',
			topics: ['gc'],
			project: 'acdev',
			series: 'Memory',
			series_order: 2,
			published: false,
		});
	});

	test('edit-article refuses --publish with --draft', async () => {
		const r = await cli(['edit-article', '7', '--publish', '--draft'], mockSite({}));
		expect(r.status).toBe(EXIT_STATUS.usage);
	});
});

describe('comments', () => {
	test('comment replies on an article', async () => {
		const site = mockSite({ 'POST /{kind}/{id}/comments': () => ({ id: 42 }) });
		const r = await cli(['comment', 'article', '7', '--reply', 'c40', '--body', 'Same here'], site);
		expect(site.seen[0]!.path).toBe('/articles/7/comments');
		expect(site.seen[0]!.body).toEqual({ body: 'Same here', parent: 40 });
		expect(r.stdout).toContain('Commented c42: https://forum.test/forum/c/42');
	});

	test('comment rejects other targets', async () => {
		const r = await cli(['comment', 'constructor', '7', '--body', 'x'], mockSite({}));
		expect(r.status).toBe(EXIT_STATUS.usage);
	});

	test('edit-comment sends the new body', async () => {
		const site = mockSite({ 'PATCH /comments/{id}': () => f.ok });
		await cli(['edit-comment', '40', '--body', 'Edited'], site);
		expect(site.seen[0]!.body).toEqual({ body: 'Edited' });
	});
});

describe('upload', () => {
	test('sends the image bytes with their type and prints the URL and Markdown', async () => {
		const file = join(mkdtempSync(join(tmpdir(), 'forum-cli-')), 'shot.png');
		writeFileSync(file, new Uint8Array([137, 80, 78, 71]));
		const site = mockSite({ 'POST /uploads': () => ({ url: '/media/abc.png' }) });
		const r = await cli(['upload', file, '--json'], site);
		expect(site.seen[0]!.headers.get('content-type')).toBe('image/png');
		expect(site.seen[0]!.body).toEqual(new Uint8Array([137, 80, 78, 71]));
		expect(r.json()).toEqual({ url: 'https://forum.test/media/abc.png', markdown: '![](/media/abc.png)' });
	});

	test('refuses files that are not images', async () => {
		const r = await cli(['upload', 'notes.txt'], mockSite({}));
		expect(r.status).toBe(EXIT_STATUS.usage);
	});
});

describe('api', () => {
	test('calls any endpoint with JSON data', async () => {
		const site = mockSite({ 'PATCH /session': () => f.session() });
		const r = await cli(['api', 'patch', '/api/session', '-d', '{"name":"ada"}'], site);
		expect(site.seen[0]!.body).toEqual({ name: 'ada' });
		expect(JSON.parse(r.stdout)).toEqual(f.session());
	});

	test('maps site errors like every other command', async () => {
		const site = mockSite({ 'GET /drafts': () => ({ status: 401, body: { error: 'auth' } }) });
		const r = await cli(['api', 'GET', 'drafts', '--json'], site);
		expect(r.status).toBe(EXIT_STATUS.auth);
		expect(r.json()).toMatchObject({ code: 'AUTH_REQUIRED' });
	});
});
