import { describe, expect, test } from 'bun:test';
import { cli } from './mock';

const site = process.env.FORUM_CLI_SMOKE_SITE;
const token = process.env.FORUM_CLI_SMOKE_TOKEN;
const env = { FORUM_CLI_SITE: site ?? '', ...(token ? { FORUM_CLI_TOKEN: token } : {}) };
const live = { fetch: (request: Request) => fetch(request) };

const reads = [['threads'], ['search', 'forum'], ['boards'], ['topics'], ['articles'], ['rfcs'], ['announcements']];
const signedIn = [['whoami'], ['notifications'], ['drafts'], ['tickets']];

describe.skipIf(!site)('smoke against a live site ($FORUM_CLI_SMOKE_SITE)', () => {
	test.each(reads)('%s', async (...argv) => {
		const r = await cli([...argv, '--json'], live, { env });
		expect(r.stderr).toBe('');
		expect(r.status).toBe(0);
	});

	test.skipIf(!token).each(signedIn)('%s with $FORUM_CLI_SMOKE_TOKEN', async (...argv) => {
		const r = await cli([...argv, '--json'], live, { env });
		expect(r.stdout).not.toContain('"code"');
		expect(r.status).toBe(0);
	});

	test.skipIf(!token)('staff commands follow the staff scopes the site grants the token', async () => {
		const who = await cli(['whoami', '--json'], live, { env });
		const staff = who.json<{ token: { staff: string[] } }>().token.staff;
		const access = await cli(['admin', 'access', '--json'], live, { env });
		expect(access.status).toBe(staff.includes('admin') ? 0 : 4);
	});
});
