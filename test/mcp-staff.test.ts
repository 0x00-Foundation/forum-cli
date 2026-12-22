import { afterAll, describe, expect, test } from 'bun:test';
import { join } from 'node:path';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js';
import type { CallToolResult } from '@modelcontextprotocol/sdk/types.js';
import { save } from '../src/config';
import type { StaffScope } from '../src/forum';
import { mcpServer } from '../src/mcp';
import * as f from './fixtures';
import { home, mockSite, type Handler } from './mock';

const MODERATE = [
	'moderate_thread',
	'create_topic',
	'edit_topic',
	'lock_article',
	'feature_article',
	'pin_article',
	'decide_rfc',
	'update_ticket',
	'restore_revision',
];
const ADMIN = [
	'announce',
	'delete_announcement',
	'create_board',
	'edit_board',
	'set_board_topics',
	'edit_project',
	'delete_project',
	'read_access',
	'create_group',
	'edit_group',
	'delete_group',
	'bind_policy',
	'unbind_policy',
	'add_member',
	'remove_member',
];
const DESTRUCTIVE = [
	'moderate_thread',
	'lock_article',
	'restore_revision',
	'delete_announcement',
	'delete_project',
	'delete_group',
	'bind_policy',
	'unbind_policy',
	'add_member',
	'remove_member',
];

async function connected(handlers: Record<string, Handler>, staff: StaffScope[]) {
	const site = mockSite(handlers);
	const conn = { site: 'https://forum.test', token: 'tok', kind: 'cli' as const, version: '0.2.1', fetch: site.fetch };
	const [a, b] = InMemoryTransport.createLinkedPair();
	await mcpServer(conn, { writes: false, staff }).connect(a);
	const client = new Client({ name: 'test', version: '1' });
	await client.connect(b);
	const use = async (name: string, args: Record<string, unknown> = {}) => {
		const r = (await client.callTool({ name, arguments: args })) as CallToolResult;
		const block = r.content[0];
		return { error: !!r.isError, value: JSON.parse(block?.type === 'text' ? block.text : 'null') as unknown };
	};
	return { client, site, use };
}

const names = async (staff: StaffScope[]) =>
	(await (await connected({}, staff)).client.listTools()).tools.map((t) => t.name);

describe('staff tool listing', () => {
	test('each scope brings its own tools, independent of the write switch', async () => {
		expect((await names([])).filter((n) => [...MODERATE, ...ADMIN].includes(n))).toEqual([]);
		expect((await names(['moderate'])).filter((n) => MODERATE.includes(n)).sort()).toEqual([...MODERATE].sort());
		expect((await names(['moderate'])).some((n) => ADMIN.includes(n))).toBe(false);
		expect((await names(['admin'])).filter((n) => ADMIN.includes(n)).sort()).toEqual([...ADMIN].sort());
		expect(await names(['admin'])).not.toContain('post_thread');
	});

	test('annotations say what each tool does, and descriptions mark them as staff tools', async () => {
		const { client } = await connected({}, ['moderate', 'admin']);
		const tools = (await client.listTools()).tools.filter((t) => [...MODERATE, ...ADMIN].includes(t.name));
		for (const t of tools) {
			expect(t.description).toContain('staff tool');
			const want = t.name === 'read_access' ? { readOnlyHint: true } : { readOnlyHint: false };
			expect([t.name, t.annotations]).toMatchObject([t.name, want]);
			if (t.name !== 'read_access')
				expect([t.name, t.annotations?.destructiveHint]).toEqual([t.name, DESTRUCTIVE.includes(t.name)]);
		}
	});
});

describe('staff tools', () => {
	test('moderation tools send the documented requests with the mcp client header', async () => {
		const { site, use } = await connected(
			{
				'POST /threads/{id}/moderate': () => f.ok,
				'POST /topics': () => ({ slug: 'gc' }),
				'GET /topics/{slug}': () => f.topicPage,
				'PATCH /topics/{slug}': () => f.ok,
				'POST /articles/{id}/lock': () => f.ok,
				'POST /articles/{id}/featured': () => ({ featured_at: 1_797_800_000 }),
				'POST /articles/{id}/boards/{board}/pin': () => f.ok,
				'GET /rfcs/{id}': () => f.rfcPage,
				'PATCH /rfcs/{id}/status': () => f.ok,
				'GET /tickets/{id}': () => f.ticketPage,
				'PATCH /tickets/{id}': () => f.ok,
				'POST /revisions/{id}/restore': () => ({ ok: true, href: '/forum/t/12' }),
			},
			['moderate'],
		);
		expect((await use('moderate_thread', { id: 12, action: 'lock' })).value).toEqual(f.ok);
		expect((await use('create_topic', { slug: 'gc', name: 'GC' })).value).toEqual({ slug: 'gc' });
		expect((await use('edit_topic', { slug: 'gc', name: 'Collectors' })).value).toEqual(f.ok);
		expect((await use('lock_article', { id: 7 })).value).toEqual(f.ok);
		expect((await use('feature_article', { id: 7 })).value).toEqual({ featured_at: 1_797_800_000 });
		expect((await use('pin_article', { id: 7, board: 'tech', pinned: false })).value).toEqual(f.ok);
		expect((await use('decide_rfc', { id: 5, status: 'accepted', note: 'Agreed' })).value).toEqual(f.ok);
		expect((await use('update_ticket', { id: 3, status: 'resolved' })).value).toEqual(f.ok);
		expect((await use('restore_revision', { id: 30 })).value).toEqual({ ok: true, href: '/forum/t/12' });
		const body = (path: string) => site.seen.findLast((x) => x.path === path)?.body;
		expect(body('/threads/12/moderate')).toEqual({ action: 'lock' });
		expect(body('/articles/7/lock')).toEqual({ locked: true });
		expect(body('/articles/7/boards/tech/pin')).toEqual({ pinned: false });
		expect(body('/rfcs/5/status')).toEqual({ status: 'accepted', note: 'Agreed', version: 2 });
		expect(body('/tickets/3')).toEqual({ status: 'resolved', version: 4, assignee: null });
		expect(site.seen.every((x) => x.headers.get('x-forum-client') === 'mcp 0x00-forum/0.2.1')).toBe(true);
	});

	test('administration tools send the documented requests', async () => {
		const { site, use } = await connected(
			{
				'POST /announcements': () => ({ id: 2 }),
				'DELETE /announcements/{id}': () => f.ok,
				'POST /boards': () => ({ slug: 'agents' }),
				'GET /boards/{board}': () => f.boardPage,
				'PATCH /boards/{board}': () => f.ok,
				'PUT /boards/{board}/topics': () => [{ slug: 'gc', name: 'GC' }],
				'PATCH /boards/{board}/{space}': () => f.ok,
				'DELETE /boards/{board}/{space}': () => f.ok,
				'GET /site/access': () => f.access,
				'POST /boards/{board}/groups': () => f.ok,
				'PATCH /site/groups/{id}': () => f.ok,
				'DELETE /site/groups/{id}': () => f.ok,
				'POST /site/groups/{id}/policies': () => f.ok,
				'DELETE /site/groups/{id}/policies/{binding}': () => f.ok,
				'POST /site/groups/{id}/members': () => f.ok,
				'DELETE /site/groups/{id}/members/{name}': () => f.ok,
			},
			['admin'],
		);
		const calls: [string, Record<string, unknown>][] = [
			['announce', { title: 'Hi', body: 'Hello' }],
			['delete_announcement', { id: 2 }],
			['create_board', { slug: 'agents', name: 'Agents', kind: 'projects' }],
			['edit_board', { board: 'tech', intro: 'New intro' }],
			['set_board_topics', { board: 'tech', topics: ['gc'] }],
			['edit_project', { board: 'projects', project: 'acdev', name: 'acdev', summary: 'Emulator' }],
			['delete_project', { board: 'projects', project: 'acdev' }],
			['read_access', {}],
			['create_group', { board: 'tech', name: 'Helpers', project: 'acdev' }],
			['edit_group', { group: 4, name: 'Helpers' }],
			['delete_group', { group: 4 }],
			['bind_policy', { group: 4, policy: 'board:role:moderator', resource: 'forum:board:tech' }],
			['unbind_policy', { group: 4, binding: 9 }],
			['add_member', { group: 4, name: 'lin' }],
			['remove_member', { group: 4, name: 'lin' }],
		];
		for (const [tool, args] of calls) expect([tool, (await use(tool, args)).error]).toEqual([tool, false]);
		const body = (path: string) => site.seen.findLast((x) => x.path === path)?.body;
		expect(body('/boards')).toEqual({ slug: 'agents', name: 'Agents', description: '', kind: 2 });
		expect(body('/boards/tech')).toEqual({ name: 'Tech', description: 'Runtimes and tools', intro: 'New intro' });
		expect(body('/boards/tech/groups')).toEqual({ name: 'Helpers', description: '', space: 'acdev' });
	});

	test('a refused staff action comes back as a tool error with its stable code', async () => {
		const { use } = await connected(
			{ 'POST /threads/{id}/moderate': () => ({ status: 403, body: { error: 'forbidden' } }) },
			['moderate'],
		);
		expect(await use('moderate_thread', { id: 12, action: 'pin' })).toEqual({
			error: true,
			value: { code: 'FORBIDDEN', message: 'You may not do that.', status: 403 },
		});
	});
});

describe('0x00-forum mcp --allow-staff', () => {
	const site = Bun.serve({
		port: 0,
		fetch: (req) => {
			const scopes = (req.headers.get('authorization') ?? '').replace('Bearer ', '').split('-');
			return new URL(req.url).pathname === '/api/token'
				? Response.json(f.token(scopes.filter((s) => s !== 'none') as StaffScope[], true))
				: Response.json({ error: 'notFound' }, { status: 404 });
		},
	});
	afterAll(() => site.stop());

	const listed = async (args: string[], staff: StaffScope[], env: Record<string, string> = {}) => {
		const config = home();
		save(config, { site: site.url.origin, token: ['none', ...staff].join('-') });
		const transport = new StdioClientTransport({
			command: process.execPath,
			args: [join(import.meta.dir, '../src/main.ts'), 'mcp', ...args],
			env: { PATH: process.env.PATH ?? '', FORUM_CLI_SITE: site.url.origin, ...config, ...env },
		});
		const client = new Client({ name: 'test', version: '1' });
		await client.connect(transport);
		const { tools } = await client.listTools();
		await client.close();
		return tools.map((t) => t.name);
	};

	test('staff tools need both the switch and the scope', async () => {
		expect(await listed([], ['moderate'])).not.toContain('moderate_thread');
		expect(await listed(['--allow-staff'], [])).not.toContain('moderate_thread');
		expect(await listed(['--allow-staff'], ['moderate'])).toContain('moderate_thread');
		const byEnv = await listed([], ['admin'], { FORUM_CLI_MCP_STAFF: '1' });
		expect(byEnv).toContain('bind_policy');
		expect(byEnv).not.toContain('moderate_thread');
	});
});
