import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';
import contract from '../contract/openapi.json' with { type: 'json' };
import { configPath, save } from '../src/config';
import { EXIT_STATUS } from '../src/errors';
import { STAFF_OPERATIONS } from '../src/staff';
import * as f from './fixtures';
import { cli, home, mockSite, type Handler } from './mock';

type Saved = Parameters<typeof save>[1];
const signedIn = (extra: Partial<Saved> = {}) => {
	const env = home();
	save(env, { site: 'https://forum.test', token: 'saved', ...extra });
	return env;
};
const moderator = () => signedIn({ staff: ['moderate'] });
const administrator = () => signedIn({ staff: ['admin'] });

type Scopes = Parameters<typeof f.token>[0];
const staffSite = (scopes: Scopes, handlers: Record<string, Handler> = {}) =>
	mockSite({ 'GET /token': () => f.token(scopes, true), ...handlers });

const sent = (site: ReturnType<typeof mockSite>, path: string) => site.seen.findLast((x) => x.path === path);

describe('the staff operations', () => {
	test('match the operations the pinned contract tags staff, with the same scope', () => {
		const paths = contract.paths as unknown as Record<string, Record<string, { tags?: string[]; 'x-scope'?: string }>>;
		const tagged = Object.entries(paths).flatMap(([path, ops]) =>
			Object.entries(ops)
				.filter(([, op]) => op.tags?.includes('staff'))
				.map(([m, op]) => [`${m.toUpperCase()} ${path}`, op['x-scope']] as const),
		);
		expect(Object.fromEntries(tagged)).toEqual(STAFF_OPERATIONS);
	});
});

describe('visibility', () => {
	test('help lists staff commands only for the scopes the saved token carries', async () => {
		const none = await cli(['--help'], mockSite({}), { env: signedIn() });
		expect(none.stdout).not.toContain('\nModeration\n');
		expect(none.stdout).not.toContain('\nAdministration\n');
		const mod = await cli(['--help'], mockSite({}), { env: moderator() });
		expect(mod.stdout).toContain('moderate topic-create');
		expect(mod.stdout).not.toContain('admin board-edit');
		const adm = await cli(['--help'], mockSite({}), { env: administrator() });
		expect(adm.stdout).toContain('admin board-edit');
		expect(adm.stdout).not.toContain('moderate topic-create');
	});

	test('a staff command without its scope fails with MISSING_SCOPE and sends only the token lookup', async () => {
		const site = staffSite(['read', 'post']);
		const r = await cli(['moderate', 'article-lock', '7', '--json'], site, { env: moderator() });
		expect(r.status).toBe(EXIT_STATUS.forbidden);
		expect(r.json()).toMatchObject({ code: 'MISSING_SCOPE' });
		expect(site.seen.map((x) => x.path)).toEqual(['/token']);
	});

	test('with FORUM_CLI_TOKEN the scopes come from GET /api/token, looked up once per process', async () => {
		const denied = staffSite(['read']);
		const r = await cli(['admin', 'access', '--json'], denied, { env: { FORUM_CLI_TOKEN: 'tok' } });
		expect(r.json()).toMatchObject({ code: 'MISSING_SCOPE' });
		const site = staffSite(['admin'], { 'GET /site/access': () => f.access });
		const env = { FORUM_CLI_TOKEN: 'tok' };
		expect((await cli(['admin', 'access', '--json'], site, { env })).json()).toEqual(f.access);
		await cli(['admin', 'access', '--json'], site, { env });
		expect(site.seen.filter((x) => x.path === '/token')).toHaveLength(1);
		expect(site.seen.some((x) => x.path === '/openapi.json')).toBe(false);
	});

	test('the site refusing the scope keeps its stable code', async () => {
		const site = staffSite(['moderate'], {
			'POST /articles/{id}/lock': () => ({ status: 403, body: { error: 'scope' } }),
		});
		const r = await cli(['moderate', 'article-lock', '7', '--json'], site, { env: moderator() });
		expect([r.status, r.json()]).toMatchObject([EXIT_STATUS.forbidden, { code: 'MISSING_SCOPE', status: 403 }]);
	});

	test('a bare group name lists its commands', async () => {
		const r = await cli(['admin'], mockSite({}), { env: administrator() });
		expect(r.status).toBe(EXIT_STATUS.usage);
		expect(r.stderr).toContain('member-add');
	});
});

describe('moderation', () => {
	test('topics, article lock, feature and pin send the documented bodies', async () => {
		const site = staffSite(['moderate'], {
			'POST /topics': () => ({ slug: 'gc' }),
			'GET /topics/{slug}': () => f.topicPage,
			'PATCH /topics/{slug}': () => f.ok,
			'POST /articles/{id}/lock': () => f.ok,
			'POST /articles/{id}/featured': () => ({ featured_at: null }),
			'POST /articles/{id}/boards/{board}/pin': () => f.ok,
		});
		const env = moderator();
		await cli(['moderate', 'topic-create', '--slug', 'gc', '--name', 'GC'], site, { env });
		await cli(['moderate', 'topic-edit', 'gc', '--description', 'Collectors'], site, { env });
		await cli(['moderate', 'article-lock', '7', '--unlock'], site, { env });
		const featured = await cli(['moderate', 'article-feature', '7', '--unfeature'], site, { env });
		await cli(['moderate', 'article-pin', '7', 'tech'], site, { env });
		expect(sent(site, '/articles/7/boards/tech/pin')!.body).toEqual({ pinned: true });
		await cli(['moderate', 'article-pin', '7', 'tech', '--unpin'], site, { env });
		expect(sent(site, '/topics')!.body).toEqual({ slug: 'gc', name: 'GC', description: '' });
		expect(site.seen.find((x) => x.method === 'PATCH')!.body).toEqual({
			name: 'Garbage collection',
			description: 'Collectors',
		});
		expect(sent(site, '/articles/7/lock')!.body).toEqual({ locked: false });
		expect(featured.stdout).toContain('no longer featured');
		expect(sent(site, '/articles/7/boards/tech/pin')!.body).toEqual({ pinned: false });
		await cli(['moderate', 'article-lock', '7'], site, { env });
		expect(sent(site, '/articles/7/lock')!.body).toEqual({ locked: true });
	});

	test('RFC decisions and ticket updates send the version they read', async () => {
		const page = { ...f.ticketPage, agents: [{ id: 5, name: 'lin' }] };
		const site = staffSite(['moderate'], {
			'GET /rfcs/{id}': () => f.rfcPage,
			'PATCH /rfcs/{id}/status': () => f.ok,
			'GET /tickets/{id}': () => page,
			'PATCH /tickets/{id}': () => f.ok,
		});
		const env = moderator();
		const r = await cli(['moderate', 'rfc-status', '5', 'accepted', '--note', 'Agreed', '--json'], site, { env });
		expect(r.json()).toEqual(f.ok);
		expect(sent(site, '/rfcs/5/status')!.body).toEqual({ status: 'accepted', note: 'Agreed', version: 2 });
		await cli(['moderate', 'ticket-update', '3', '--assignee', 'lin'], site, { env });
		expect(sent(site, '/tickets/3')!.body).toEqual({ status: 'open', version: 4, assignee: 5 });
		const nobody = await cli(['moderate', 'ticket-update', '3', '--assignee', 'ada', '--json'], site, { env });
		expect(nobody.status).toBe(EXIT_STATUS.usage);
	});

	test('restoring a revision prints where it went', async () => {
		const site = staffSite(['moderate'], { 'POST /revisions/{id}/restore': () => ({ ok: true, href: '/forum/t/12' }) });
		const r = await cli(['moderate', 'revision-restore', '30'], site, { env: moderator() });
		expect(r.stdout).toContain('https://forum.test/forum/t/12');
	});
});

describe('administration', () => {
	test('board edits keep what is left out; announcements take a Markdown body', async () => {
		const site = staffSite(['admin'], {
			'GET /boards/{board}': () => f.boardPage,
			'PATCH /boards/{board}': () => f.ok,
			'POST /announcements': () => ({ id: 2 }),
			'POST /boards': () => ({ slug: 'agents' }),
		});
		const env = administrator();
		await cli(['admin', 'board-edit', 'tech', '--name', 'Technology'], site, { env });
		expect(sent(site, '/boards/tech')!.body).toEqual({
			name: 'Technology',
			description: 'Runtimes and tools',
			intro: 'Talk shop.',
		});
		await cli(['admin', 'announce', '--title', 'Maintenance'], site, { env, stdin: 'Tonight.' });
		expect(sent(site, '/announcements')!.body).toEqual({ title: 'Maintenance', body: 'Tonight.' });
		await cli(['admin', 'board-create', '--slug', 'agents', '--name', 'Agents', '--kind', 'projects'], site, { env });
		expect(sent(site, '/boards')!.body).toEqual({ slug: 'agents', name: 'Agents', description: '', kind: 2 });
	});

	test('group commands act on the site, or on a board with --board', async () => {
		const site = staffSite(['admin'], {
			'GET /site/access': () => f.access,
			'POST /site/groups/{id}/policies': () => f.ok,
			'DELETE /boards/{board}/groups/{id}/members/{name}': () => f.ok,
			'DELETE /site/groups/{id}/policies/{binding}': () => f.ok,
		});
		const env = administrator();
		const listed = await cli(['admin', 'access'], site, { env });
		expect(listed.stdout).toContain('binding 9');
		await cli(['admin', 'bind', '4', 'board:role:moderator', 'forum:board:tech'], site, { env });
		expect(sent(site, '/site/groups/4/policies')!.body).toEqual({
			policy: 'board:role:moderator',
			resource: 'forum:board:tech',
		});
		await cli(['admin', 'member-remove', '4', 'lin', '--board', 'tech'], site, { env });
		expect(sent(site, '/boards/tech/groups/4/members/lin')!.method).toBe('DELETE');
		await cli(['admin', 'unbind', '4', '9'], site, { env });
		expect(sent(site, '/site/groups/4/policies/9')!.method).toBe('DELETE');
	});
});

describe('signing in with staff scopes', () => {
	test('login --scope saves the staff scopes, and whoami shows the scopes and fixed expiry from GET /api/token', async () => {
		const site = mockSite({
			'POST /cli/login': () => ({
				device_code: 'dev-123',
				user_code: 'BCDF-GHJK',
				verify_url: 'https://forum.test/forum/cli',
				expires_in: 9,
				interval: 3,
			}),
			'POST /cli/token': () => ({ ...f.session(), token: '0x00_staff' }),
			'GET /session': () => f.session(),
			'GET /token': () => f.token(['read', 'moderate'], true),
		});
		const env = home();
		const r = await cli(['login', '--scope', 'read,moderate', '--no-browser', '--json'], site, { env });
		const out = r.json<{ token: { scopes: string[]; fixed_expiry: boolean } }>();
		expect(out.token).toMatchObject({ scopes: ['read', 'moderate'], fixed_expiry: true });
		expect(sent(site, '/cli/login')!.body).toEqual({ scopes: ['read', 'moderate'] });
		const saved = JSON.parse(readFileSync(configPath(env), 'utf8')) as Saved;
		expect(saved.staff).toEqual(['moderate']);
		const who = await cli(['whoami'], site, { env });
		expect(who.stdout).toContain('Token agent: read, moderate');
		expect(who.stdout).toContain('however much it is used');
	});
});
