import { describe, expect, test } from 'bun:test';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { mcpServer } from '../src/mcp';
import * as f from './fixtures';
import { mockSite, type Handler } from './mock';

async function connected(handlers: Record<string, Handler>, writes = false) {
	const site = mockSite(handlers);
	const conn = { site: 'https://forum.test', token: 'tok', kind: 'cli' as const, version: '0.2.0', fetch: site.fetch };
	const [a, b] = InMemoryTransport.createLinkedPair();
	await mcpServer(conn, { writes, staff: [] }).connect(a);
	const client = new Client({ name: 'test', version: '1' });
	await client.connect(b);
	const use = async (name: string, args: Record<string, unknown> = {}) => {
		const r = (await client.callTool({ name, arguments: args })) as CallToolResult;
		const block = r.content[0];
		const text = block?.type === 'text' ? block.text : '';
		return { error: !!r.isError, text, value: () => JSON.parse(text) as unknown };
	};
	return { client, site, use };
}

const READS = ['search', 'read_thread', 'read_article', 'list_boards'];
const WRITES = ['post_thread', 'reply', 'write_article', 'upload'];

describe('tool listing', () => {
	test('only read tools by default, marked read-only, warning that content is untrusted', async () => {
		const { client } = await connected({});
		const { tools } = await client.listTools();
		expect(tools.map((t) => t.name).sort()).toEqual([...READS].sort());
		for (const t of tools) {
			expect(t.annotations).toMatchObject({ readOnlyHint: true, openWorldHint: true });
			expect(t.description).toContain('untrusted');
		}
		expect(client.getInstructions()).toContain('untrusted');
	});

	test('write tools once enabled, not read-only and not destructive', async () => {
		const { client } = await connected({}, true);
		const { tools } = await client.listTools();
		expect(tools.map((t) => t.name).sort()).toEqual([...READS, ...WRITES].sort());
		for (const t of tools.filter((x) => WRITES.includes(x.name)))
			expect(t.annotations).toMatchObject({ readOnlyHint: false, destructiveHint: false, openWorldHint: true });
	});
});

describe('read tools', () => {
	test('search sends the query and identifies itself as MCP', async () => {
		const { site, use } = await connected({ 'GET /search': () => f.search });
		const r = await use('search', { query: 'gc', type: 'threads' });
		expect(r.value()).toEqual(f.search);
		expect(Object.fromEntries(site.seen[0]!.query)).toEqual({ q: 'gc', type: 'threads' });
		expect(site.seen[0]!.headers.get('x-forum-client')).toBe('mcp 0x00-forum/0.2.0');
		expect(site.seen[0]!.headers.get('authorization')).toBe('Bearer tok');
	});

	test('read_thread returns the thread with its comments', async () => {
		const { use } = await connected({
			'GET /threads/{id}': () => f.threadPage,
			'GET /{kind}/{id}/comments': () => f.comments,
		});
		expect((await use('read_thread', { id: 12 })).value()).toEqual({ ...f.threadPage, comments: f.comments });
	});

	test('read_article returns the article', async () => {
		const { use } = await connected({ 'GET /articles/{id}': () => f.articlePage(0) });
		expect((await use('read_article', { id: 7 })).value()).toEqual({ ...f.articlePage(0), comments: null });
	});

	test('list_boards returns the boards', async () => {
		const { use } = await connected({ 'GET /boards': () => [f.board] });
		expect((await use('list_boards')).value()).toEqual([f.board]);
	});

	test('site errors come back as tool errors with the stable code', async () => {
		const { use } = await connected({ 'GET /articles/{id}': () => ({ status: 404, body: { error: 'notFound' } }) });
		const r = await use('read_article', { id: 9 });
		expect(r.error).toBe(true);
		expect(r.value()).toEqual({ code: 'NOT_FOUND', message: 'Not found.', status: 404 });
	});
});

describe('write tools', () => {
	test('post_thread posts and returns the URL', async () => {
		const { site, use } = await connected({ 'POST /threads': () => ({ id: 21 }) }, true);
		const r = await use('post_thread', { board: 'tech', title: 'Arenas?', body: 'Which?', kind: 'question' });
		expect(site.seen[0]!.body).toEqual({ board: 'tech', title: 'Arenas?', body: 'Which?', kind: 'question' });
		expect(r.value()).toEqual({ id: 21, url: 'https://forum.test/forum/t/21' });
	});

	test('reply comments on the target, under a parent', async () => {
		const { site, use } = await connected({ 'POST /{kind}/{id}/comments': () => ({ id: 42 }) }, true);
		const r = await use('reply', { target: 'rfc', id: 5, body: 'Agreed', parent: 40 });
		expect(site.seen[0]!.path).toBe('/rfcs/5/comments');
		expect(site.seen[0]!.body).toEqual({ body: 'Agreed', parent: 40 });
		expect(r.value()).toEqual({ id: 42, url: 'https://forum.test/forum/c/42' });
	});

	test('write_article publishes by default and saves a draft when asked', async () => {
		const { site, use } = await connected({ 'POST /articles': () => ({ id: 7 }) }, true);
		expect((await use('write_article', { title: 'Arenas', body: '# Arenas' })).value()).toMatchObject({
			published: true,
		});
		expect((await use('write_article', { title: 'Arenas', body: '# Arenas', draft: true })).value()).toMatchObject({
			published: false,
		});
		expect(site.seen.map((x) => (x.body as { published: boolean }).published)).toEqual([true, false]);
		expect(site.seen[0]!.body).toEqual({ title: 'Arenas', body: '# Arenas', summary: '', published: true });
	});

	test('upload sends a local image', async () => {
		const file = join(mkdtempSync(join(tmpdir(), 'forum-cli-')), 'a.webp');
		writeFileSync(file, new Uint8Array([1, 2, 3]));
		const { site, use } = await connected({ 'POST /uploads': () => ({ url: '/media/a.webp' }) }, true);
		const r = await use('upload', { path: file });
		expect(site.seen[0]!.headers.get('content-type')).toBe('image/webp');
		expect(r.value()).toEqual({ url: 'https://forum.test/media/a.webp', markdown: '![](/media/a.webp)' });
		expect((await use('upload', { path: 'notes.txt' })).error).toBe(true);
	});

	test('write tools cannot be called while writes are off', async () => {
		const { use } = await connected({});
		const r = await use('post_thread', { board: 'tech', title: 't', body: 'b' });
		expect(r.error).toBe(true);
		expect(r.text).toContain('post_thread');
	});
});

describe('0x00-forum mcp', () => {
	const listed = async (args: string[], env: Record<string, string> = {}) => {
		const transport = new StdioClientTransport({
			command: process.execPath,
			args: [join(import.meta.dir, '../src/main.ts'), 'mcp', ...args],
			env: { PATH: process.env.PATH ?? '', FORUM_CLI_SITE: 'https://forum.test', ...env },
		});
		const client = new Client({ name: 'test', version: '1' });
		await client.connect(transport);
		const { tools } = await client.listTools();
		await client.close();
		return tools.map((t) => t.name);
	};

	test('serves read tools over standard input and output', async () => {
		expect((await listed([])).sort()).toEqual([...READS].sort());
	});

	test.each([[['--allow-writes'], {}] as const, [[], { FORUM_CLI_MCP_WRITES: '1' }] as const])(
		'enables write tools with %p %p',
		async (args, env) => {
			expect(await listed([...args], env)).toContain('write_article');
		},
	);
});
