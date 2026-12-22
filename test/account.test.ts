import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { configPath, save } from '../src/config';
import { EXIT_STATUS } from '../src/errors';
import { TOKEN_SCOPES } from '../src/forum';
import * as f from './fixtures';
import { cli, home, mockSite } from './mock';

const asTokenHolder = () =>
	mockSite({
		'GET /session': ({ headers }) =>
			headers.get('authorization') === 'Bearer 0x00_new' ? f.session() : { status: 401, body: { error: 'auth' } },
	});

describe('auth token', () => {
	test('checks the token with the site, then saves it for that site only to the user', async () => {
		const r = await cli(['auth', 'token', '0x00_new'], asTokenHolder());
		expect(r.status).toBe(0);
		expect(r.stdout).toContain('as ada');
		const path = configPath(r.env);
		expect(JSON.parse(readFileSync(path, 'utf8'))).toEqual({ site: 'https://forum.test', token: '0x00_new' });
		expect(statSync(path).mode & 0o777).toBe(0o600);
	});

	test('reads the token from standard input', async () => {
		const r = await cli(['auth', 'token', '--json'], asTokenHolder(), { stdin: '0x00_new\n' });
		expect(r.json()).toEqual({ site: 'https://forum.test', name: 'ada' });
	});

	test('a token the site refuses is not saved', async () => {
		const r = await cli(['auth', 'token', '0x00_bad', '--json'], asTokenHolder());
		expect(r.status).toBe(EXIT_STATUS.auth);
		expect(r.json()).toMatchObject({ code: 'AUTH_REQUIRED' });
		expect(existsSync(configPath(r.env))).toBe(false);
	});

	test('warns when FORUM_CLI_TOKEN will override it', async () => {
		const r = await cli(['auth', 'token', '0x00_new'], asTokenHolder(), { env: { FORUM_CLI_TOKEN: 'other' } });
		expect(r.stderr).toContain('FORUM_CLI_TOKEN');
	});

	test('a saved token is sent; FORUM_CLI_TOKEN wins over it', async () => {
		const site = mockSite({ 'GET /session': () => f.session() });
		const env = home();
		save(env, { site: 'https://forum.test', token: 'saved' });
		await cli(['whoami'], site, { env });
		await cli(['whoami'], site, { env: { ...env, FORUM_CLI_TOKEN: 'from-env' } });
		expect(site.seen.map((x) => x.headers.get('authorization'))).toEqual(['Bearer saved', 'Bearer from-env']);
	});
});

describe('account', () => {
	test('whoami prints the member, and fails with AUTH_REQUIRED when signed out', async () => {
		const r = await cli(['whoami'], mockSite({ 'GET /session': () => f.session() }));
		expect(r.stdout).toContain('ada <ada@example.com>');
		const out = await cli(['whoami', '--json'], mockSite({ 'GET /session': () => f.session(null) }));
		expect(out.status).toBe(EXIT_STATUS.auth);
		expect(out.json()).toMatchObject({ code: 'AUTH_REQUIRED', status: 401 });
	});

	test('rename sends the new name', async () => {
		const site = mockSite({ 'PATCH /session': () => f.session() });
		const r = await cli(['rename', 'ada', '--json'], site);
		expect(site.seen[0]!.body).toEqual({ name: 'ada' });
		expect(r.json()).toEqual(f.session());
	});

	test('devices lists them and marks this one', async () => {
		const r = await cli(['devices'], mockSite({ 'GET /security/devices': () => [f.device(1, 1), f.device(2, 0)] }));
		expect(r.stdout).toContain('command line (this one)');
	});

	test('signing out this terminal forgets the saved token', async () => {
		const site = mockSite({
			'GET /security/devices': () => [f.device(1, 1)],
			'DELETE /security/devices/{id}': () => f.ok,
		});
		const env = home();
		save(env, { site: 'https://forum.test', token: 'saved' });
		const r = await cli(['signout-device', '1', '--json'], site, { env });
		expect(r.json()).toEqual({ ok: true, current: true });
		expect(existsSync(configPath(env))).toBe(false);
	});

	test('notifications pass the filter and print absolute links', async () => {
		const site = mockSite({ 'GET /notifications': () => f.notifications });
		const r = await cli(['notifications', '--filter', 'unread'], site);
		expect(site.seen[0]!.query.get('filter')).toBe('unread');
		expect(r.stdout).toContain('lin +1');
		expect(r.stdout).toContain('https://forum.test/forum/t/12#c40');
	});

	test('mark-read marks one or all', async () => {
		const site = mockSite({ 'POST /notifications/read': () => ({ unread: 0 }) });
		await cli(['mark-read', '9'], site);
		await cli(['mark-read'], site);
		expect(site.seen.map((x) => x.body)).toEqual([{ id: 9 }, { id: null }]);
	});

	test('drafts lists unpublished work', async () => {
		const r = await cli(['drafts'], mockSite({ 'GET /drafts': () => f.drafts }));
		expect(r.stdout).toContain('[draft] Notes on arenas');
	});
});

describe('login', () => {
	const started = {
		device_code: 'dev-123',
		user_code: 'BCDF-GHJK',
		verify_url: 'https://forum.test/forum/cli',
		expires_in: 9,
		interval: 3,
	};
	const approvingAfter = (polls: number, scopes?: unknown) => {
		let n = 0;
		return mockSite({
			'POST /cli/login': ({ body }) => {
				expect(body).toEqual(scopes === undefined ? {} : { scopes });
				return started;
			},
			'POST /cli/token': ({ body }) => {
				expect(body).toEqual({ device_code: 'dev-123' });
				return ++n < polls ? { status: 400, body: { error: 'pending' } } : { ...f.session(), token: '0x00_dev' };
			},
		});
	};

	test('shows the code, opens the browser, polls until approved and saves the token', async () => {
		const site = approvingAfter(2);
		const r = await cli(['login', '--json'], site);
		expect(r.status).toBe(0);
		expect(r.stderr).toContain('BCDF-GHJK');
		expect(r.opened).toEqual(['https://forum.test/forum/cli']);
		expect(r.slept).toEqual([3000, 3000]);
		expect(r.json()).toEqual({ site: 'https://forum.test', name: 'ada', scopes: [...TOKEN_SCOPES] });
		expect(JSON.parse(readFileSync(configPath(r.env), 'utf8'))).toEqual({
			site: 'https://forum.test',
			token: '0x00_dev',
		});
		expect(site.seen.every((x) => !x.headers.has('authorization'))).toBe(true);
	});

	test('asks for fewer scopes and can leave the browser closed', async () => {
		const r = await cli(['login', '--scope', 'read,comment', '--no-browser'], approvingAfter(1, ['read', 'comment']));
		expect(r.opened).toEqual([]);
		expect(r.stdout).toContain('with read, comment');
	});

	test('refuses unknown scopes before asking the site', async () => {
		const site = mockSite({});
		const r = await cli(['login', '--scope', 'admin', '--json'], site);
		expect(r.status).toBe(EXIT_STATUS.usage);
		expect(site.seen).toEqual([]);
	});

	test('gives up when the code expires', async () => {
		const r = await cli(['login', '--no-browser', '--json'], approvingAfter(99));
		expect(r.status).toBe(EXIT_STATUS.auth);
		expect(r.json()).toMatchObject({ code: 'LOGIN_EXPIRED' });
		expect(r.slept).toHaveLength(3);
		expect(existsSync(configPath(r.env))).toBe(false);
	});

	test('stops when the sign-in is denied in the browser', async () => {
		const site = mockSite({
			'POST /cli/login': () => started,
			'POST /cli/token': () => ({ status: 403, body: { error: 'denied' } }),
		});
		const r = await cli(['login', '--no-browser', '--json'], site);
		expect(r.status).toBe(EXIT_STATUS.auth);
		expect(r.json()).toEqual({ code: 'LOGIN_DENIED', message: 'The sign-in was denied in the browser.', status: 403 });
		expect(r.slept).toHaveLength(1);
		expect(existsSync(configPath(r.env))).toBe(false);
	});

	test('stops at once when the code is refused', async () => {
		const site = mockSite({
			'POST /cli/login': () => started,
			'POST /cli/token': () => ({ status: 400, body: { error: 'code' } }),
		});
		const r = await cli(['login', '--no-browser', '--json'], site);
		expect(r.json()).toMatchObject({ code: 'INVALID_CODE' });
		expect(r.slept).toHaveLength(1);
	});
});

describe('logout', () => {
	test('revokes the saved token on the site and forgets it', async () => {
		const site = mockSite({ 'POST /auth/logout': () => f.session(null) });
		const env = home();
		save(env, { site: 'https://forum.test', token: 'saved' });
		const r = await cli(['logout', '--json'], site, { env });
		expect(site.seen[0]!.headers.get('authorization')).toBe('Bearer saved');
		expect(r.json()).toEqual({ revoked: true });
		expect(existsSync(configPath(env))).toBe(false);
	});

	test('without a token it only says so', async () => {
		const site = mockSite({});
		const r = await cli(['logout'], site);
		expect(r.stdout).toContain('Not signed in.');
		expect(site.seen).toEqual([]);
	});
});
