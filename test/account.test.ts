import { describe, expect, test } from 'bun:test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { configPath, save } from '../src/config';
import { EXIT_STATUS } from '../src/errors';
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
